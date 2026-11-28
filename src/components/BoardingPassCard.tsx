import {
  Armchair,
  Check,
  Copy,
  Edit3,
  Flag,
  GraduationCap,
  Lock,
  MessageCircle,
  ShieldCheck,
  Trash2,
  Unlock,
} from 'lucide-react';
import { useState } from 'react';
import { DAYS_OF_WEEK } from '../data/seedRides';
import { RidePost } from '../types/ride';
import { buildWhatsAppUrl, formatPakistaniPhone, formatTime12h } from '../utils/phone';

interface BoardingPassCardProps {
  ride: RidePost;
  matchReasons?: string[];
  isOwnerView?: boolean;
  onReport?: (ride: RidePost) => void;
  onEdit?: (ride: RidePost) => void;
  onToggleFull?: (rideId: string) => void;
  onDelete?: (rideId: string) => void;
}

export function BoardingPassCard({
  ride,
  matchReasons,
  isOwnerView = false,
  onReport,
  onEdit,
  onToggleFull,
  onDelete,
}: BoardingPassCardProps) {
  const [copied, setCopied] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const isOffering = ride.type === 'offering';
  const filledSeats = isOffering ? Math.max(0, ride.seatsTotal - ride.seatsAvailable) : 0;

  const handleCopy = async () => {
    const formatted = formatPakistaniPhone(ride.whatsapp);
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback copy via textarea if clipboard permission restricted
      const el = document.createElement('textarea');
      el.value = formatted;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <article
      className={`ticket-card relative flex flex-col rounded-2xl border bg-white dark:bg-slate-900 overflow-hidden ${
        ride.isFull
          ? 'border-slate-200/80 dark:border-slate-800 opacity-85'
          : 'border-slate-200 dark:border-slate-800 hover:border-teal-600/50 dark:hover:border-teal-500/50'
      }`}
    >
      {/* Top boarding pass band */}
      <div className="px-5 pt-4 pb-3 flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800/80">
        <div className="flex items-center gap-2 text-xs font-medium truncate">
          <span
            className={
              isOffering
                ? 'text-teal-700 dark:text-teal-400 font-semibold'
                : 'text-amber-700 dark:text-amber-400 font-semibold'
            }
          >
            {isOffering ? 'Driver Offer' : 'Seat Request'}
          </span>
          <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
            ·
          </span>
          <span className="text-slate-600 dark:text-slate-300">
            {ride.direction === 'home-to-uni' ? 'Home → Uni' : 'Uni → Home'}
          </span>
        </div>

        <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums shrink-0">
          {ride.ticketCode}
        </span>
      </div>

      {/* Main ticket body */}
      <div className="p-5 flex-1 flex flex-col gap-4">
        {/* Smart Match explanation line (shown only in Smart Match results) */}
        {matchReasons && matchReasons.length > 0 && (
          <div className="text-xs font-medium text-teal-800 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 border border-teal-200/70 dark:border-teal-800/60 rounded-lg px-3 py-2">
            Match: {matchReasons.join(' · ')}
          </div>
        )}

        {/* Route line: A ● ───────── ● B */}
        <div>
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500">From</p>
              <p className="font-display font-semibold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                {ride.origin}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 px-1" aria-hidden="true">
              <span
                className={`w-2 h-2 rounded-full ${
                  isOffering ? 'bg-teal-600 dark:bg-teal-400' : 'bg-amber-500 dark:bg-amber-400'
                }`}
              />
              <span className="w-8 sm:w-10 border-t border-dashed border-slate-300 dark:border-slate-600" />
              <span
                className={`w-2 h-2 rounded-full border-2 ${
                  isOffering
                    ? 'border-teal-600 dark:border-teal-400'
                    : 'border-amber-500 dark:border-amber-400'
                }`}
              />
            </div>

            <div className="min-w-0 flex-1 text-right">
              <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500">To</p>
              <p className="font-display font-semibold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                {ride.destination}
              </p>
            </div>
          </div>

          {/* Timing row */}
          <div className="mt-2.5 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
            <div className="font-mono tabular-nums">
              <span className="text-slate-400 dark:text-slate-500 mr-1.5">Departs</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {formatTime12h(ride.departureTime)}
              </span>
            </div>
            {ride.returnTime && (
              <div className="font-mono tabular-nums">
                <span className="text-slate-400 dark:text-slate-500 mr-1.5">Return</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {formatTime12h(ride.returnTime)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* 7-Dot Weekly Schedule Strip (M T W T F S S) */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="text-xs text-slate-500 dark:text-slate-400">Schedule</span>
          <div className="flex items-center gap-1.5" aria-label={`Days: ${ride.days.join(', ')}`}>
            {DAYS_OF_WEEK.map((day) => {
              const active = ride.days.includes(day);
              return (
                <div
                  key={day}
                  title={day}
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-mono font-medium transition-colors ${
                    active
                      ? isOffering
                        ? 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                        : 'bg-amber-500 text-slate-950 dark:bg-amber-400 dark:text-slate-950'
                      : 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
                  }`}
                >
                  {day.slice(0, 1)}
                </div>
              );
            })}
          </div>
        </div>

        {/* Seat Indicator */}
        {isOffering ? (
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {Array.from({ length: ride.seatsTotal }).map((_, idx) => {
                const isTaken = idx < filledSeats || ride.isFull;
                return (
                  <Armchair
                    key={idx}
                    className={`w-4 h-4 transition-transform ${
                      isTaken
                        ? 'text-slate-300 dark:text-slate-700'
                        : 'text-teal-700 dark:text-teal-400'
                    }`}
                  />
                );
              })}
            </div>
            <span
              className={`text-xs font-medium tabular-nums ${
                ride.isFull || ride.seatsAvailable === 0
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-700 dark:text-slate-200'
              }`}
            >
              {ride.isFull || ride.seatsAvailable === 0
                ? 'Seats Full'
                : `${ride.seatsAvailable} of ${ride.seatsTotal} seats open`}
            </span>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-slate-500 dark:text-slate-400">Seat needed</span>
            <span className="font-medium text-amber-700 dark:text-amber-400">
              1 passenger seat
            </span>
          </div>
        )}

        {/* Student info + clean unboxed safety markers */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 space-y-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
              {ride.studentName}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {ride.departmentSemester}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 shrink-0" />
              <span>{ride.university}</span>
            </span>

            {ride.womenOnly && (
              <span className="inline-flex items-center gap-1 text-teal-800 dark:text-teal-300 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Women-only ride</span>
              </span>
            )}

            {ride.sameUniversityOnly && (
              <span className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-300">
                <span>· Same university only</span>
              </span>
            )}
          </div>

          {ride.notes && (
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 pt-0.5">
              {ride.notes}
            </p>
          )}
        </div>
      </div>

      {/* Perforated ticket tear line with side notches */}
      <div className="relative flex items-center px-4">
        <span
          className="absolute -left-2.5 w-5 h-5 rounded-full bg-slate-50 dark:bg-[#091013] border-r border-slate-200 dark:border-slate-800"
          aria-hidden="true"
        />
        <div className="w-full border-t border-dashed border-slate-200 dark:border-slate-700" />
        <span
          className="absolute -right-2.5 w-5 h-5 rounded-full bg-slate-50 dark:bg-[#091013] border-l border-slate-200 dark:border-slate-800"
          aria-hidden="true"
        />
      </div>

      {/* Ticket stub footer */}
      <div className="px-5 py-3.5 bg-slate-50/70 dark:bg-slate-950/50 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] text-slate-400 dark:text-slate-500">
              {isOffering ? 'Contribution' : 'Budget'}
            </p>
            <p className="font-mono text-sm sm:text-base font-semibold text-slate-900 dark:text-white tabular-nums">
              {isOffering && ride.costPerSeat ? `PKR ${ride.costPerSeat} / seat` : 'Fuel Split'}
            </p>
          </div>

          {!isOwnerView ? (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleCopy}
                aria-label={`Copy ${ride.studentName}'s WhatsApp number`}
                title="Copy WhatsApp number"
                className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <a
                href={buildWhatsAppUrl(ride)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              {isOffering && onToggleFull && (
                <button
                  type="button"
                  onClick={() => onToggleFull(ride.id)}
                  className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  {ride.isFull ? (
                    <>
                      <Unlock className="w-3.5 h-3.5 text-teal-600" />
                      <span>Reopen</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5 text-amber-600" />
                      <span>Seats Full</span>
                    </>
                  )}
                </button>
              )}

              {onEdit && (
                <button
                  type="button"
                  onClick={() => onEdit(ride)}
                  aria-label="Edit post"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              )}

              {onDelete && (
                <button
                  type="button"
                  onClick={() => {
                    if (confirmDelete) {
                      onDelete(ride.id);
                    } else {
                      setConfirmDelete(true);
                    }
                  }}
                  onBlur={() => setConfirmDelete(false)}
                  aria-label={confirmDelete ? 'Confirm delete post' : 'Delete post'}
                  className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1 transition-colors ${
                    confirmDelete
                      ? 'bg-rose-600 text-white hover:bg-rose-700'
                      : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40'
                  }`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  {confirmDelete && <span>Confirm</span>}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Bottom utility line: masked number + Report post */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500">
          <span className="font-mono tabular-nums">{formatPakistaniPhone(ride.whatsapp)}</span>
          {!isOwnerView && onReport && (
            <button
              type="button"
              onClick={() => onReport(ride)}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors py-1"
            >
              <Flag className="w-3 h-3" />
              <span>Report post</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
