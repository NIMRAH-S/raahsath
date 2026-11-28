import { Route, X } from 'lucide-react';
import { MatchResult, RidePost } from '../types/ride';
import { formatTime12h } from '../utils/phone';
import { BoardingPassCard } from './BoardingPassCard';

interface SmartMatchPanelProps {
  sourceRide: RidePost;
  matches: MatchResult[];
  onDismiss: () => void;
  onReport: (ride: RidePost) => void;
}

export function SmartMatchPanel({
  sourceRide,
  matches,
  onDismiss,
  onReport,
}: SmartMatchPanelProps) {
  return (
    <section
      aria-label="Best matches for your ride"
      className="rounded-2xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/60 dark:bg-teal-950/25 p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-800 dark:text-teal-300">
            <Route className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Smart Match Results</span>
          </div>
          <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Best matches for you
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Ranked by same area ({sourceRide.area}), overlapping days, and departure within 30 minutes of{' '}
            <span className="font-mono font-medium tabular-nums">
              {formatTime12h(sourceRide.departureTime)}
            </span>
            .
          </p>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss matches"
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-teal-200 dark:border-teal-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {matches.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {matches.map((match) => (
            <BoardingPassCard
              key={match.ride.id}
              ride={match.ride}
              matchReasons={match.reasons}
              onReport={onReport}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-teal-300 dark:border-teal-800 bg-white/80 dark:bg-slate-900/60 p-6 text-center">
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Your ride ({sourceRide.ticketCode}) is live on the board!
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            No exact opposite-side matches in {sourceRide.area} right now, but students browsing this corridor will see your post at the top.
          </p>
        </div>
      )}
    </section>
  );
}
