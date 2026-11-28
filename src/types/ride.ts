export type RideType = 'offering' | 'requesting';

export type RideDirection = 'home-to-uni' | 'uni-to-home';

export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export type TimeRangeFilter = 'all' | 'morning' | 'midday' | 'afternoon' | 'evening';

export interface RidePost {
  id: string;
  ticketCode: string;
  type: RideType;
  direction: RideDirection;
  /** Locality / residential area (e.g., Johar Town, DHA Phase 5) */
  area: string;
  /** Origin label displayed on route line */
  origin: string;
  /** Destination label displayed on route line */
  destination: string;
  /** University name (e.g., FAST-NUCES, LUMS, COMSATS) */
  university: string;
  days: DayOfWeek[];
  /** 24h format HH:MM (e.g., "08:00") */
  departureTime: string;
  /** Optional return time 24h HH:MM for drivers */
  returnTime?: string;
  /** Total seats offered by driver (1-4) */
  seatsTotal: number;
  /** Remaining open seats (0 means full) */
  seatsAvailable: number;
  /** True when driver explicitly marks seats full */
  isFull: boolean;
  /** Cost per seat in PKR (for offering rides) */
  costPerSeat?: number;
  /** Optional car model or pickup landmark note */
  notes?: string;
  /** Student poster details */
  studentName: string;
  departmentSemester: string;
  whatsapp: string;
  /** Safety flags */
  womenOnly: boolean;
  sameUniversityOnly: boolean;
  /** Local ownership & moderation */
  ownerId: string;
  createdAt: string;
  reported?: boolean;
}

export interface StudentProfile {
  ownerId: string;
  name: string;
  departmentSemester: string;
  university: string;
  whatsapp: string;
  defaultArea: string;
}

export interface RideFilters {
  search: string;
  type: 'all' | RideType;
  direction: 'all' | RideDirection;
  day: 'all' | DayOfWeek;
  timeRange: TimeRangeFilter;
  area: string;
  womenOnly: boolean;
}

export interface MatchResult {
  ride: RidePost;
  score: number;
  sameArea: boolean;
  overlappingDays: DayOfWeek[];
  minutesApart: number;
  reasons: string[];
}

export interface RideReport {
  id: string;
  rideId: string;
  reason: string;
  details: string;
  createdAt: string;
}

export interface CampusAreaNode {
  name: string;
  shortLabel: string;
  distanceKm: number;
  x: number;
  y: number;
}
