import { RotateCcw, Search, ShieldCheck } from 'lucide-react';
import { DAYS_OF_WEEK } from '../data/seedRides';
import { DayOfWeek, RideFilters, TimeRangeFilter } from '../types/ride';

interface FilterBarProps {
  filters: RideFilters;
  availableAreas: string[];
  totalResults: number;
  onChange: (next: RideFilters) => void;
  onReset: () => void;
}

export function FilterBar({
  filters,
  availableAreas,
  totalResults,
  onChange,
  onReset,
}: FilterBarProps) {
  const hasActiveFilters =
    filters.search !== '' ||
    filters.type !== 'all' ||
    filters.direction !== 'all' ||
    filters.day !== 'all' ||
    filters.timeRange !== 'all' ||
    filters.area !== 'all' ||
    filters.womenOnly;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      {/* Row 1: Search + Segmented Ride Type + Direction */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="lg:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            placeholder="Search area, university, or student name..."
            aria-label="Search rides"
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
        </div>

        {/* Ride Type segmented control */}
        <div
          className="lg:col-span-4 grid grid-cols-3 p-1 rounded-xl bg-slate-100 dark:bg-slate-800"
          role="group"
          aria-label="Filter by ride type"
        >
          {(
            [
              { value: 'all', label: 'All Rides' },
              { value: 'offering', label: 'Offering' },
              { value: 'requesting', label: 'Requesting' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ ...filters, type: opt.value })}
              className={`min-h-[36px] px-2 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
                filters.type === opt.value
                  ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Direction segmented control */}
        <div
          className="lg:col-span-3 grid grid-cols-3 p-1 rounded-xl bg-slate-100 dark:bg-slate-800"
          role="group"
          aria-label="Filter by direction"
        >
          {(
            [
              { value: 'all', label: 'Both' },
              { value: 'home-to-uni', label: 'To Uni' },
              { value: 'uni-to-home', label: 'To Home' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ ...filters, direction: opt.value })}
              className={`min-h-[36px] px-2 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
                filters.direction === opt.value
                  ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Row 2: Area, Day, Time Range, Women-Only toggle */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
        <div className="lg:col-span-3">
          <select
            aria-label="Filter by area"
            value={filters.area}
            onChange={(e) => onChange({ ...filters, area: e.target.value })}
            className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
          >
            <option value="all">All Areas</option>
            {availableAreas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-3">
          <select
            aria-label="Filter by day of week"
            value={filters.day}
            onChange={(e) => onChange({ ...filters, day: e.target.value as 'all' | DayOfWeek })}
            className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
          >
            <option value="all">Any Day (Mon–Sun)</option>
            {DAYS_OF_WEEK.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-3">
          <select
            aria-label="Filter by time range"
            value={filters.timeRange}
            onChange={(e) =>
              onChange({ ...filters, timeRange: e.target.value as TimeRangeFilter })
            }
            className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
          >
            <option value="all">Any Time</option>
            <option value="morning">Morning (6:00 – 10:00 AM)</option>
            <option value="midday">Midday (10:00 AM – 2:00 PM)</option>
            <option value="afternoon">Afternoon (2:00 – 6:00 PM)</option>
            <option value="evening">Evening (6:00 – 10:00 PM)</option>
          </select>
        </div>

        <div className="lg:col-span-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onChange({ ...filters, womenOnly: !filters.womenOnly })}
            aria-pressed={filters.womenOnly}
            className={`flex-1 min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${
              filters.womenOnly
                ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Women-only rides</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              aria-label="Reset filters"
              title="Reset all filters"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Results count text */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1">
        <span className="tabular-nums">
          Showing {totalResults} {totalResults === 1 ? 'ride post' : 'ride posts'}
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="text-teal-700 dark:text-teal-400 font-medium hover:underline"
          >
            Clear all filters
          </button>
        )}
      </div>
    </div>
  );
}
