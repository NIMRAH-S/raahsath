import { ArrowRight, Car, Search } from 'lucide-react';
import { useState } from 'react';
import { RidePost } from '../types/ride';

interface HeroSectionProps {
  rides: RidePost[];
  onPostRide: () => void;
  onFindRide: () => void;
}

export function HeroSection({ rides, onPostRide, onFindRide }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  const activeRides = rides.filter((r) => !r.reported);
  const offeringRides = activeRides.filter((r) => r.type === 'offering' && !r.isFull);
  const uniqueAreas = new Set(activeRides.map((r) => r.area)).size;
  const womenOnlyCount = activeRides.filter((r) => r.womenOnly).length;

  const avgCost =
    offeringRides.length > 0
      ? Math.round(
          offeringRides.reduce((sum, r) => sum + (r.costPerSeat || 0), 0) / offeringRides.length
        )
      : 300;

  return (
    <section id="top" className="pt-8 pb-10 sm:pt-12 sm:pb-14 border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left editorial copy column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-teal-700 dark:text-teal-400 tracking-wide mb-3">
              Student Carpool Network · Daily Campus Commute
            </p>

            <h1
              className="font-display font-bold tracking-tight text-slate-900 dark:text-white text-balance leading-[1.12]"
              style={{ fontSize: 'clamp(2.15rem, 4vw, 3.35rem)' }}
            >
              Share the ride. Split the cost. Skip the stress.
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Connect directly with verified university students traveling your exact neighborhood corridor. Post empty seats or request a daily pickup in under a minute.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onPostRide}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white font-semibold text-sm sm:text-base inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
              >
                <span>Post a Ride</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onFindRide}
                className="min-h-[48px] px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold text-sm sm:text-base inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                <Search className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>Find a Ride</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              <span>FAST-NUCES</span>
              <span aria-hidden="true">·</span>
              <span>LUMS</span>
              <span aria-hidden="true">·</span>
              <span>UCP</span>
              <span aria-hidden="true">·</span>
              <span>COMSATS</span>
              <span aria-hidden="true">·</span>
              <span>Punjab University</span>
            </div>
          </div>

          {/* Right 16:9 visual showcase */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-200 dark:bg-slate-900 min-h-[240px] sm:min-h-[320px] lg:h-full">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_campus_carpool_1795876456032.jpg"
                  alt="University students walking toward a shared carpool outside campus gate at golden hour"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover lg:h-full"
                />
              ) : (
                <div className="w-full h-full min-h-[260px] bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 flex flex-col items-center justify-center p-8 text-center">
                  <Car className="w-12 h-12 text-amber-400 mb-3" />
                  <p className="font-display text-lg font-semibold text-white">
                    Daily Campus Carpool Corridors
                  </p>
                  <p className="text-sm text-teal-100/80 mt-1">
                    Morning &amp; afternoon student rides across city sectors
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 sm:p-6">
                <p className="text-xs font-mono text-amber-300 tracking-wide tabular-nums">
                  MORNING &amp; EVENING CAMPUS CORRIDORS
                </p>
                <p className="text-sm sm:text-base font-medium text-white mt-0.5">
                  Direct WhatsApp coordination with zero platform fees
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <div className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-4 sm:p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Active Posts</p>
            <p className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
              {activeRides.length}
            </p>
            <p className="mt-1 text-xs text-teal-700 dark:text-teal-400">
              {offeringRides.length} cars with open seats
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-4 sm:p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">City Areas</p>
            <p className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
              {uniqueAreas}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Mapped residential zones
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-4 sm:p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Avg. Cost / Seat</p>
            <p className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
              PKR {avgCost}
            </p>
            <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">
              Up to 65% cheaper than solo cabs
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-4 sm:p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Women-Only Rides</p>
            <p className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
              {womenOnlyCount}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Filtered safety preference
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
