import { useEffect, useMemo, useState } from 'react';
import { BoardingPassCard } from './components/BoardingPassCard';
import { CampusRouteMap } from './components/CampusRouteMap';
import { FilterBar } from './components/FilterBar';
import { FuelSplitter } from './components/FuelSplitter';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MobileBottomNav } from './components/MobileBottomNav';
import { MyPostsSection } from './components/MyPostsSection';
import { PostRideModal, RideFormSubmitData } from './components/PostRideModal';
import { ReportModal } from './components/ReportModal';
import { SafetySection } from './components/SafetySection';
import { SmartMatchPanel } from './components/SmartMatchPanel';
import { rideRepository } from './services/rideRepository';
import { RideFilters, RidePost, StudentProfile } from './types/ride';
import { findBestMatches } from './utils/matching';
import { timeToMinutes } from './utils/phone';

const INITIAL_FILTERS: RideFilters = {
  search: '',
  type: 'all',
  direction: 'all',
  day: 'all',
  timeRange: 'all',
  area: 'all',
  womenOnly: false,
};

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => rideRepository.getTheme());
  const [rides, setRides] = useState<RidePost[]>(() => rideRepository.getAllRides());
  const [profile, setProfile] = useState<StudentProfile>(() => rideRepository.getProfile());
  const [filters, setFilters] = useState<RideFilters>(INITIAL_FILTERS);
  const [isLoadingBoard, setIsLoadingBoard] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<string>('ride-board');

  // Modal & workflow states
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [editingRide, setEditingRide] = useState<RidePost | null>(null);
  const [prefilledCost, setPrefilledCost] = useState<number | null>(null);
  const [reportingRide, setReportingRide] = useState<RidePost | null>(null);
  const [smartMatchSource, setSmartMatchSource] = useState<RidePost | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    rideRepository.saveTheme(theme);
  }, [theme]);

  // Brief initial skeleton loading state for smooth perceived hydration
  useEffect(() => {
    const timer = setTimeout(() => setIsLoadingBoard(false), 260);
    return () => clearTimeout(timer);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const availableAreas = useMemo(() => {
    const set = new Set(rides.filter((r) => !r.reported).map((r) => r.area));
    return Array.from(set).sort();
  }, [rides]);

  const filteredRides = useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    return rides.filter((ride) => {
      if (ride.reported) return false;
      if (filters.type !== 'all' && ride.type !== filters.type) return false;
      if (filters.direction !== 'all' && ride.direction !== filters.direction) return false;
      if (filters.area !== 'all' && ride.area.toLowerCase() !== filters.area.toLowerCase()) {
        return false;
      }
      if (filters.day !== 'all' && !ride.days.includes(filters.day)) return false;
      if (filters.womenOnly && !ride.womenOnly) return false;

      if (filters.timeRange !== 'all') {
        const mins = timeToMinutes(ride.departureTime);
        if (filters.timeRange === 'morning' && (mins < 360 || mins >= 600)) return false;
        if (filters.timeRange === 'midday' && (mins < 600 || mins >= 840)) return false;
        if (filters.timeRange === 'afternoon' && (mins < 840 || mins >= 1080)) return false;
        if (filters.timeRange === 'evening' && (mins < 1080 || mins > 1320)) return false;
      }

      if (q) {
        const haystack = `${ride.area} ${ride.origin} ${ride.destination} ${ride.university} ${ride.studentName} ${ride.departmentSemester}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [rides, filters]);

  const myRides = useMemo(
    () => rides.filter((r) => r.ownerId === profile.ownerId && !r.reported),
    [rides, profile.ownerId]
  );

  const smartMatches = useMemo(() => {
    if (!smartMatchSource) return [];
    return findBestMatches(smartMatchSource, rides);
  }, [smartMatchSource, rides]);

  const handleOpenNewPost = (costOverride?: number) => {
    setEditingRide(null);
    setPrefilledCost(typeof costOverride === 'number' ? costOverride : null);
    setIsPostModalOpen(true);
  };

  const handleSubmitRide = (data: RideFormSubmitData, editingId?: string) => {
    // Save student identity details to local profile for future convenience
    const updatedProfile: StudentProfile = {
      ...profile,
      name: data.studentName,
      departmentSemester: data.departmentSemester,
      university: data.university,
      whatsapp: data.whatsapp,
      defaultArea: data.area,
    };
    setProfile(rideRepository.saveProfile(updatedProfile));

    if (editingId) {
      const nextRides = rideRepository.updateRide(editingId, data);
      setRides(nextRides);
      setIsPostModalOpen(false);
      setEditingRide(null);
      showToast('Ride post updated.');
      return;
    }

    const { rides: nextRides, created } = rideRepository.createRide({
      ...data,
      ownerId: profile.ownerId,
    });
    setRides(nextRides);
    setIsPostModalOpen(false);
    setPrefilledCost(null);
    setSmartMatchSource(created);
    showToast(`Published ${created.ticketCode}. Showing best matches.`);
    setTimeout(() => scrollToSection('ride-board'), 100);
  };

  const handleToggleFull = (rideId: string) => {
    const nextRides = rideRepository.toggleSeatsFull(rideId);
    setRides(nextRides);
    showToast('Seat availability updated.');
  };

  const handleDeleteRide = (rideId: string) => {
    const nextRides = rideRepository.deleteRide(rideId);
    setRides(nextRides);
    if (smartMatchSource?.id === rideId) {
      setSmartMatchSource(null);
    }
    showToast('Ride post deleted.');
  };

  const handleReportSubmit = (rideId: string, reason: string, details: string) => {
    const nextRides = rideRepository.reportRide(rideId, reason, details);
    setRides(nextRides);
    showToast('Post reported and hidden from your feed.');
  };

  const handleSelectAreaFromMap = (area: string) => {
    setFilters((prev) => ({ ...prev, area }));
    if (area !== 'all') {
      scrollToSection('ride-board');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#091013] dark:text-slate-100 pb-16 md:pb-0">
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenPostModal={() => handleOpenNewPost()}
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      <main className="flex-1">
        <HeroSection
          rides={rides}
          onPostRide={() => handleOpenNewPost()}
          onFindRide={() => scrollToSection('ride-board')}
        />

        {/* Ride Board Section */}
        <section id="ride-board" className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                  Daily Commute Feed
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  Active Ride Board
                </h2>
              </div>

              {myRides.length > 0 && !smartMatchSource && (
                <button
                  type="button"
                  onClick={() => setSmartMatchSource(myRides[0])}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300 text-xs font-semibold hover:bg-teal-100 dark:hover:bg-teal-900/50 transition-colors self-start sm:self-auto"
                >
                  Show Best Matches for {myRides[0].ticketCode}
                </button>
              )}
            </div>

            {/* Smart Match Results Panel */}
            {smartMatchSource && (
              <SmartMatchPanel
                sourceRide={smartMatchSource}
                matches={smartMatches}
                onDismiss={() => setSmartMatchSource(null)}
                onReport={setReportingRide}
              />
            )}

            <FilterBar
              filters={filters}
              availableAreas={availableAreas}
              totalResults={filteredRides.length}
              onChange={setFilters}
              onReset={() => setFilters(INITIAL_FILTERS)}
            />

            {/* Ride Cards Grid */}
            {isLoadingBoard ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" aria-busy="true">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-72 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 animate-pulse flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="h-3 w-28 bg-slate-200 dark:bg-slate-800 rounded" />
                      <div className="h-5 w-full bg-slate-200 dark:bg-slate-800 rounded" />
                      <div className="h-4 w-2/3 bg-slate-100 dark:bg-slate-800/70 rounded" />
                    </div>
                    <div className="h-10 w-full bg-slate-100 dark:bg-slate-800 rounded-xl" />
                  </div>
                ))}
              </div>
            ) : filteredRides.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredRides.map((ride) => (
                  <BoardingPassCard
                    key={ride.id}
                    ride={ride}
                    onReport={setReportingRide}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-10 text-center">
                <p className="font-display font-semibold text-lg text-slate-900 dark:text-white">
                  No rides match these filters
                </p>
                <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  Try widening your time range or area, or post your own ride so nearby students can reach out to you.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setFilters(INITIAL_FILTERS)}
                    className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    Reset Filters
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenNewPost()}
                    className="min-h-[44px] px-5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold"
                  >
                    Post a Ride
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        <CampusRouteMap
          rides={rides}
          selectedArea={filters.area}
          onSelectArea={handleSelectAreaFromMap}
        />

        <FuelSplitter onUseCostInPost={(cost) => handleOpenNewPost(cost)} />

        <MyPostsSection
          myRides={myRides}
          profile={profile}
          onSaveProfile={(next) => {
            setProfile(rideRepository.saveProfile(next));
            showToast('Student profile saved.');
          }}
          onCreatePost={() => handleOpenNewPost()}
          onEditRide={(ride) => {
            setEditingRide(ride);
            setIsPostModalOpen(true);
          }}
          onToggleFull={handleToggleFull}
          onDeleteRide={handleDeleteRide}
        />

        <SafetySection />
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p className="font-display font-semibold text-sm text-slate-800 dark:text-slate-200">
            RaahSaath
          </p>
          <p>
            Student-to-student campus carpooling · Verify university ID before every trip.
          </p>
        </div>
      </footer>

      <MobileBottomNav activeSection={activeSection} onNavigate={scrollToSection} />

      <PostRideModal
        isOpen={isPostModalOpen}
        editingRide={editingRide}
        profile={profile}
        initialCostPerSeat={prefilledCost}
        onClose={() => {
          setIsPostModalOpen(false);
          setEditingRide(null);
        }}
        onSubmit={handleSubmitRide}
      />

      <ReportModal
        ride={reportingRide}
        onClose={() => setReportingRide(null)}
        onSubmitReport={handleReportSubmit}
      />

      {/* Friendly floating toast feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 px-4 py-3 text-sm font-medium shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
