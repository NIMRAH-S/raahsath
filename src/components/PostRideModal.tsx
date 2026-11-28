import { Car, GraduationCap, ShieldCheck, UserCheck, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { CAMPUS_AREAS, DAYS_OF_WEEK, UNIVERSITIES } from '../data/seedRides';
import { DayOfWeek, RideDirection, RidePost, RideType, StudentProfile } from '../types/ride';
import { formatPakistaniPhone, isValidPakistaniPhone } from '../utils/phone';

export interface RideFormSubmitData {
  type: RideType;
  direction: RideDirection;
  area: string;
  origin: string;
  destination: string;
  university: string;
  days: DayOfWeek[];
  departureTime: string;
  returnTime?: string;
  seatsTotal: number;
  seatsAvailable: number;
  isFull: boolean;
  costPerSeat?: number;
  notes?: string;
  studentName: string;
  departmentSemester: string;
  whatsapp: string;
  womenOnly: boolean;
  sameUniversityOnly: boolean;
}

interface PostRideModalProps {
  isOpen: boolean;
  editingRide: RidePost | null;
  profile: StudentProfile;
  initialCostPerSeat?: number | null;
  onClose: () => void;
  onSubmit: (data: RideFormSubmitData, editingId?: string) => void;
}

export function PostRideModal({
  isOpen,
  editingRide,
  profile,
  initialCostPerSeat,
  onClose,
  onSubmit,
}: PostRideModalProps) {
  const [type, setType] = useState<RideType>('offering');
  const [direction, setDirection] = useState<RideDirection>('home-to-uni');
  const [area, setArea] = useState('Johar Town');
  const [landmark, setLandmark] = useState('');
  const [university, setUniversity] = useState('FAST-NUCES Lahore');
  const [days, setDays] = useState<DayOfWeek[]>(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
  const [departureTime, setDepartureTime] = useState('08:00');
  const [returnTime, setReturnTime] = useState('16:30');
  const [seatsAvailable, setSeatsAvailable] = useState(3);
  const [costPerSeat, setCostPerSeat] = useState('300');
  const [notes, setNotes] = useState('');
  const [studentName, setStudentName] = useState('');
  const [departmentSemester, setDepartmentSemester] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [womenOnly, setWomenOnly] = useState(false);
  const [sameUniversityOnly, setSameUniversityOnly] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!isOpen) return;
    setErrors({});

    if (editingRide) {
      setType(editingRide.type);
      setDirection(editingRide.direction);
      setArea(editingRide.area);
      const areaSide =
        editingRide.direction === 'home-to-uni' ? editingRide.origin : editingRide.destination;
      const parenMatch = areaSide.match(/\(([^)]+)\)/);
      setLandmark(parenMatch ? parenMatch[1] : '');
      setUniversity(editingRide.university);
      setDays(editingRide.days);
      setDepartureTime(editingRide.departureTime);
      setReturnTime(editingRide.returnTime || '');
      setSeatsAvailable(Math.max(1, editingRide.seatsTotal));
      setCostPerSeat(editingRide.costPerSeat ? String(editingRide.costPerSeat) : '300');
      setNotes(editingRide.notes || '');
      setStudentName(editingRide.studentName);
      setDepartmentSemester(editingRide.departmentSemester);
      setWhatsapp(formatPakistaniPhone(editingRide.whatsapp));
      setWomenOnly(editingRide.womenOnly);
      setSameUniversityOnly(editingRide.sameUniversityOnly);
    } else {
      setType('offering');
      setDirection('home-to-uni');
      setArea(profile.defaultArea || 'Johar Town');
      setLandmark('');
      setUniversity(profile.university || 'FAST-NUCES Lahore');
      setDays(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
      setDepartureTime('08:00');
      setReturnTime('16:30');
      setSeatsAvailable(3);
      setCostPerSeat(initialCostPerSeat ? String(initialCostPerSeat) : '300');
      setNotes('');
      setStudentName(profile.name || '');
      setDepartmentSemester(profile.departmentSemester || '');
      setWhatsapp(profile.whatsapp ? formatPakistaniPhone(profile.whatsapp) : '');
      setWomenOnly(false);
      setSameUniversityOnly(false);
    }
  }, [isOpen, editingRide, profile, initialCostPerSeat]);

  if (!isOpen) return null;

  const toggleDay = (day: DayOfWeek) => {
    setDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!area.trim()) nextErrors.area = 'Please enter your residential area or locality.';
    if (!university.trim()) nextErrors.university = 'Please enter your university name.';
    if (days.length === 0) nextErrors.days = 'Select at least one commute day.';
    if (!departureTime) nextErrors.departureTime = 'Select a departure time.';

    if (type === 'offering') {
      const parsedCost = Number(costPerSeat);
      if (!costPerSeat || Number.isNaN(parsedCost) || parsedCost < 50 || parsedCost > 5000) {
        nextErrors.costPerSeat = 'Enter a fair PKR amount between 50 and 5000.';
      }
    }

    if (!studentName.trim()) nextErrors.studentName = 'Enter your full name.';
    if (!departmentSemester.trim()) {
      nextErrors.departmentSemester = 'Enter department & semester (e.g., BS CS · 6th Sem).';
    }
    if (!isValidPakistaniPhone(whatsapp)) {
      nextErrors.whatsapp = 'Use a valid Pakistani mobile number (e.g., 0300-1234567 or +923001234567).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const cleanArea = area.trim();
    const cleanUni = university.trim();
    const cleanLandmark = landmark.trim();
    const areaLabel = cleanLandmark ? `${cleanArea} (${cleanLandmark})` : cleanArea;

    const origin = direction === 'home-to-uni' ? areaLabel : cleanUni;
    const destination = direction === 'home-to-uni' ? cleanUni : areaLabel;

    onSubmit(
      {
        type,
        direction,
        area: cleanArea,
        origin,
        destination,
        university: cleanUni,
        days: DAYS_OF_WEEK.filter((d) => days.includes(d)),
        departureTime,
        returnTime: type === 'offering' && returnTime ? returnTime : undefined,
        seatsTotal: type === 'offering' ? seatsAvailable : 1,
        seatsAvailable: type === 'offering' ? seatsAvailable : 1,
        isFull: false,
        costPerSeat: type === 'offering' ? Number(costPerSeat) : undefined,
        notes: notes.trim() || undefined,
        studentName: studentName.trim(),
        departmentSemester: departmentSemester.trim(),
        whatsapp: formatPakistaniPhone(whatsapp),
        womenOnly,
        sameUniversityOnly,
      },
      editingRide?.id
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="post-ride-title"
    >
      <div className="w-full sm:max-w-2xl max-h-[92vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        {/* Mobile grab handle */}
        <div className="sm:hidden w-10 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mt-3 shrink-0" />

        {/* Modal Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2
              id="post-ride-title"
              className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white"
            >
              {editingRide ? `Edit Ride ${editingRide.ticketCode}` : 'Post a Campus Ride'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              We will match you automatically with students on the same corridor.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close ride form"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* Top Ride Type Toggle */}
          <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setType('offering')}
              className={`min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
                type === 'offering'
                  ? 'bg-teal-700 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Car className="w-4 h-4" />
              <span>I&apos;m Driving</span>
            </button>

            <button
              type="button"
              onClick={() => setType('requesting')}
              className={`min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
                type === 'requesting'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>I Need a Ride</span>
            </button>
          </div>

          {/* Direction */}
          <div>
            <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
              Commute Direction
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setDirection('home-to-uni')}
                className={`min-h-[44px] px-4 py-2 rounded-xl border text-sm font-medium transition-colors ${
                  direction === 'home-to-uni'
                    ? 'border-teal-700 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                Home → University
              </button>
              <button
                type="button"
                onClick={() => setDirection('uni-to-home')}
                className={`min-h-[44px] px-4 py-2 rounded-xl border text-sm font-medium transition-colors ${
                  direction === 'uni-to-home'
                    ? 'border-teal-700 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                University → Home
              </button>
            </div>
          </div>

          {/* Area, Landmark & University */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="ride-area"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
              >
                {type === 'offering' ? 'Departure / Home Area *' : 'Pickup / Home Area *'}
              </label>
              <input
                id="ride-area"
                list="area-suggestions"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g., Johar Town"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              <datalist id="area-suggestions">
                {CAMPUS_AREAS.map((a) => (
                  <option key={a.name} value={a.name} />
                ))}
              </datalist>
              {errors.area && <p className="mt-1 text-xs text-rose-600">{errors.area}</p>}
            </div>

            <div>
              <label
                htmlFor="ride-landmark"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Pickup / Drop Landmark (optional)
              </label>
              <input
                id="ride-landmark"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                placeholder="e.g., Emporium Mall Gate"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="ride-university"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
            >
              University / Campus *
            </label>
            <input
              id="ride-university"
              list="uni-suggestions"
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
              placeholder="e.g., FAST-NUCES Lahore"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
            <datalist id="uni-suggestions">
              {UNIVERSITIES.map((u) => (
                <option key={u} value={u} />
              ))}
            </datalist>
            {errors.university && (
              <p className="mt-1 text-xs text-rose-600">{errors.university}</p>
            )}
          </div>

          {/* Days of Week Chips */}
          <div>
            <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
              Commute Days *
            </span>
            <div className="flex flex-wrap gap-2">
              {DAYS_OF_WEEK.map((day) => {
                const selected = days.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleDay(day)}
                    aria-pressed={selected}
                    className={`min-h-[44px] min-w-[48px] px-3 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                      selected
                        ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
            {errors.days && <p className="mt-1.5 text-xs text-rose-600">{errors.days}</p>}
          </div>

          {/* Times + Seats + Cost */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="ride-departure-time"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
              >
                {type === 'offering' ? 'Departure Time *' : 'Preferred Time *'}
              </label>
              <input
                id="ride-departure-time"
                type="time"
                value={departureTime}
                onChange={(e) => setDepartureTime(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              {errors.departureTime && (
                <p className="mt-1 text-xs text-rose-600">{errors.departureTime}</p>
              )}
            </div>

            {type === 'offering' && (
              <div>
                <label
                  htmlFor="ride-return-time"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Return Time (optional)
                </label>
                <input
                  id="ride-return-time"
                  type="time"
                  value={returnTime}
                  onChange={(e) => setReturnTime(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>
            )}
          </div>

          {type === 'offering' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Seats Available *
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setSeatsAvailable(num)}
                      className={`min-h-[44px] rounded-xl border font-mono text-sm font-semibold transition-colors ${
                        seatsAvailable === num
                          ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="ride-cost"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Cost Per Seat (PKR) *
                </label>
                <input
                  id="ride-cost"
                  type="number"
                  min={50}
                  max={5000}
                  value={costPerSeat}
                  onChange={(e) => setCostPerSeat(e.target.value)}
                  placeholder="300"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
                {errors.costPerSeat && (
                  <p className="mt-1 text-xs text-rose-600">{errors.costPerSeat}</p>
                )}
              </div>
            </div>
          )}

          {/* Student Details */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="student-name"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Your Name *
              </label>
              <input
                id="student-name"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g., Ali Hassan"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              {errors.studentName && (
                <p className="mt-1 text-xs text-rose-600">{errors.studentName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="student-dept"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Department &amp; Semester *
              </label>
              <input
                id="student-dept"
                value={departmentSemester}
                onChange={(e) => setDepartmentSemester(e.target.value)}
                placeholder="e.g., BS CS · 6th Sem"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              {errors.departmentSemester && (
                <p className="mt-1 text-xs text-rose-600">{errors.departmentSemester}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="student-whatsapp"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
            >
              WhatsApp Number (Pakistani format) *
            </label>
            <input
              id="student-whatsapp"
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="0300-1234567 or +923001234567"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
            {errors.whatsapp && (
              <p className="mt-1 text-xs text-rose-600">{errors.whatsapp}</p>
            )}
          </div>

          {/* Notes */}
          <div>
            <label
              htmlFor="ride-notes"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
            >
              Notes (optional)
            </label>
            <textarea
              id="ride-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Car model, AC preference, exact gate or landmark..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          {/* Safety Preferences */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setWomenOnly(!womenOnly)}
              aria-pressed={womenOnly}
              className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold inline-flex items-center gap-2 transition-colors ${
                womenOnly
                  ? 'border-teal-700 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Women-only ride</span>
            </button>

            <button
              type="button"
              onClick={() => setSameUniversityOnly(!sameUniversityOnly)}
              aria-pressed={sameUniversityOnly}
              className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold inline-flex items-center gap-2 transition-colors ${
                sameUniversityOnly
                  ? 'border-teal-700 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>Same university only</span>
            </button>
          </div>

          {/* Submit Footer */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-sm font-semibold transition-colors"
            >
              {editingRide ? 'Save Changes' : 'Publish Ride & Find Matches'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
