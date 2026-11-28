import { Check, Plus, User } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { CAMPUS_AREAS, UNIVERSITIES } from '../data/seedRides';
import { RidePost, StudentProfile } from '../types/ride';
import { formatPakistaniPhone, isValidPakistaniPhone } from '../utils/phone';
import { BoardingPassCard } from './BoardingPassCard';

interface MyPostsSectionProps {
  myRides: RidePost[];
  profile: StudentProfile;
  onSaveProfile: (profile: StudentProfile) => void;
  onCreatePost: () => void;
  onEditRide: (ride: RidePost) => void;
  onToggleFull: (rideId: string) => void;
  onDeleteRide: (rideId: string) => void;
}

export function MyPostsSection({
  myRides,
  profile,
  onSaveProfile,
  onCreatePost,
  onEditRide,
  onToggleFull,
  onDeleteRide,
}: MyPostsSectionProps) {
  const [name, setName] = useState(profile.name);
  const [departmentSemester, setDepartmentSemester] = useState(profile.departmentSemester);
  const [university, setUniversity] = useState(profile.university);
  const [whatsapp, setWhatsapp] = useState(
    profile.whatsapp ? formatPakistaniPhone(profile.whatsapp) : ''
  );
  const [defaultArea, setDefaultArea] = useState(profile.defaultArea);
  const [phoneError, setPhoneError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setName(profile.name);
    setDepartmentSemester(profile.departmentSemester);
    setUniversity(profile.university);
    setWhatsapp(profile.whatsapp ? formatPakistaniPhone(profile.whatsapp) : '');
    setDefaultArea(profile.defaultArea);
  }, [profile]);

  const handleProfileSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (whatsapp.trim() && !isValidPakistaniPhone(whatsapp)) {
      setPhoneError('Enter a valid Pakistani number (e.g., 0300-1234567).');
      return;
    }
    setPhoneError('');
    onSaveProfile({
      ...profile,
      name: name.trim(),
      departmentSemester: departmentSemester.trim(),
      university: university.trim() || 'FAST-NUCES Lahore',
      whatsapp: whatsapp.trim() ? formatPakistaniPhone(whatsapp) : '',
      defaultArea: defaultArea.trim() || 'Johar Town',
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <section id="my-posts" className="py-12 sm:py-16 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
              Manage Your Commute
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              My Posts &amp; Student Profile
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              Edit your active rides, mark seats full when your car fills up, or save your details for faster posting.
            </p>
          </div>

          <button
            type="button"
            onClick={onCreatePost}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap self-start sm:self-auto transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>New Ride Post</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Local Student Profile Form */}
          <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <User className="w-4 h-4 text-teal-700 dark:text-teal-400" />
              <h3 className="font-display font-semibold text-base text-slate-900 dark:text-white">
                Local Student Profile
              </h3>
            </div>

            <form onSubmit={handleProfileSubmit} className="space-y-3.5">
              <div>
                <label
                  htmlFor="profile-name"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1"
                >
                  Full Name
                </label>
                <input
                  id="profile-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Hassan Raza"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-dept"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1"
                >
                  Department &amp; Semester
                </label>
                <input
                  id="profile-dept"
                  value={departmentSemester}
                  onChange={(e) => setDepartmentSemester(e.target.value)}
                  placeholder="e.g., BS CS · 5th Sem"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-uni"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1"
                >
                  University
                </label>
                <input
                  id="profile-uni"
                  list="profile-uni-list"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
                <datalist id="profile-uni-list">
                  {UNIVERSITIES.map((u) => (
                    <option key={u} value={u} />
                  ))}
                </datalist>
              </div>

              <div>
                <label
                  htmlFor="profile-area"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1"
                >
                  Home Area
                </label>
                <input
                  id="profile-area"
                  list="profile-area-list"
                  value={defaultArea}
                  onChange={(e) => setDefaultArea(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
                <datalist id="profile-area-list">
                  {CAMPUS_AREAS.map((a) => (
                    <option key={a.name} value={a.name} />
                  ))}
                </datalist>
              </div>

              <div>
                <label
                  htmlFor="profile-whatsapp"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1"
                >
                  WhatsApp Number
                </label>
                <input
                  id="profile-whatsapp"
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="0300-1234567"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
                {phoneError && <p className="mt-1 text-xs text-rose-600">{phoneError}</p>}
              </div>

              <button
                type="submit"
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                {savedNotice ? (
                  <>
                    <Check className="w-4 h-4 text-teal-400 dark:text-teal-700" />
                    <span>Profile Saved</span>
                  </>
                ) : (
                  <span>Save Profile Locally</span>
                )}
              </button>
            </form>
          </div>

          {/* User's Own Ride Posts */}
          <div className="lg:col-span-8">
            {myRides.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {myRides.map((ride) => (
                  <BoardingPassCard
                    key={ride.id}
                    ride={ride}
                    isOwnerView
                    onEdit={onEditRide}
                    onToggleFull={onToggleFull}
                    onDelete={onDeleteRide}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 sm:p-10 text-center">
                <p className="font-display font-semibold text-lg text-slate-900 dark:text-white">
                  You haven&apos;t posted a ride yet
                </p>
                <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  Publish your carpool offer or seat request to manage it here, mark seats full anytime, and see instant Smart Matches.
                </p>
                <button
                  type="button"
                  onClick={onCreatePost}
                  className="mt-5 min-h-[44px] px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Post Your First Ride</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
