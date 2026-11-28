import { Flag, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { RidePost } from '../types/ride';

interface ReportModalProps {
  ride: RidePost | null;
  onClose: () => void;
  onSubmitReport: (rideId: string, reason: string, details: string) => void;
}

const REPORT_REASONS = [
  'Invalid or unreachable WhatsApp number',
  'Commercial taxi / non-student listing',
  'Misleading route or fare information',
  'Inappropriate behavior or safety concern',
];

export function ReportModal({ ride, onClose, onSubmitReport }: ReportModalProps) {
  const [reason, setReason] = useState(REPORT_REASONS[0]);
  const [details, setDetails] = useState('');

  if (!ride) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitReport(ride.id, reason, details.trim());
    setDetails('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
    >
      <div className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Flag className="w-4 h-4 text-rose-600 dark:text-rose-400" />
            <h2
              id="report-modal-title"
              className="font-display font-bold text-lg text-slate-900 dark:text-white"
            >
              Report {ride.ticketCode}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close report modal"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Reporting post by <span className="font-medium text-slate-700 dark:text-slate-200">{ride.studentName}</span> ({ride.origin} → {ride.destination}). Reported posts are hidden from your board immediately.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Reason
            </label>
            {REPORT_REASONS.map((opt) => (
              <label
                key={opt}
                className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 text-sm text-slate-700 dark:text-slate-200"
              >
                <input
                  type="radio"
                  name="report-reason"
                  checked={reason === opt}
                  onChange={() => setReason(opt)}
                  className="accent-teal-700"
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>

          <div>
            <label
              htmlFor="report-details"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
            >
              Additional details (optional)
            </label>
            <textarea
              id="report-details"
              rows={2}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Share any helpful context..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition-colors"
            >
              Submit Report
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
