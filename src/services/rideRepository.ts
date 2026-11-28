import { SEED_RIDES } from '../data/seedRides';
import { RidePost, RideReport, StudentProfile } from '../types/ride';

const RIDES_KEY = 'raahsaath_rides_v1';
const PROFILE_KEY = 'raahsaath_profile_v1';
const REPORTS_KEY = 'raahsaath_reports_v1';
const THEME_KEY = 'raahsaath_theme_v1';

function generateOwnerId(): string {
  return `student-${Math.random().toString(36).slice(2, 10)}`;
}

function nextTicketCode(existing: RidePost[]): string {
  const maxNum = existing.reduce((max, r) => {
    const match = r.ticketCode.match(/RS-(\d+)/);
    return match ? Math.max(max, Number(match[1])) : max;
  }, 112);
  return `RS-${maxNum + 1}`;
}

/**
 * Repository interface structured cleanly so localStorage can be swapped for Firebase Firestore later.
 */
export const rideRepository = {
  getAllRides(): RidePost[] {
    try {
      const raw = localStorage.getItem(RIDES_KEY);
      if (!raw) {
        localStorage.setItem(RIDES_KEY, JSON.stringify(SEED_RIDES));
        return SEED_RIDES;
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_RIDES;
    } catch {
      return SEED_RIDES;
    }
  },

  saveAllRides(rides: RidePost[]): void {
    localStorage.setItem(RIDES_KEY, JSON.stringify(rides));
  },

  createRide(
    input: Omit<RidePost, 'id' | 'ticketCode' | 'createdAt' | 'reported'>
  ): { rides: RidePost[]; created: RidePost } {
    const existing = this.getAllRides();
    const created: RidePost = {
      ...input,
      id: `ride-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      ticketCode: nextTicketCode(existing),
      createdAt: new Date().toISOString(),
      reported: false,
    };
    const next = [created, ...existing];
    this.saveAllRides(next);
    return { rides: next, created };
  },

  updateRide(rideId: string, updates: Partial<RidePost>): RidePost[] {
    const existing = this.getAllRides();
    const next = existing.map((r) => (r.id === rideId ? { ...r, ...updates } : r));
    this.saveAllRides(next);
    return next;
  },

  toggleSeatsFull(rideId: string): RidePost[] {
    const existing = this.getAllRides();
    const next = existing.map((r) => {
      if (r.id !== rideId) return r;
      const nextFull = !r.isFull;
      return {
        ...r,
        isFull: nextFull,
        seatsAvailable: nextFull ? 0 : Math.max(1, r.seatsTotal),
      };
    });
    this.saveAllRides(next);
    return next;
  },

  deleteRide(rideId: string): RidePost[] {
    const existing = this.getAllRides();
    const next = existing.filter((r) => r.id !== rideId);
    this.saveAllRides(next);
    return next;
  },

  reportRide(rideId: string, reason: string, details: string): RidePost[] {
    const existingReports = this.getReports();
    const newReport: RideReport = {
      id: `rep-${Date.now()}`,
      rideId,
      reason,
      details,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(REPORTS_KEY, JSON.stringify([newReport, ...existingReports]));
    return this.updateRide(rideId, { reported: true });
  },

  getReports(): RideReport[] {
    try {
      const raw = localStorage.getItem(REPORTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  getProfile(): StudentProfile {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (raw) {
        return JSON.parse(raw) as StudentProfile;
      }
    } catch {
      // ignore parse failure
    }
    const fresh: StudentProfile = {
      ownerId: generateOwnerId(),
      name: '',
      departmentSemester: '',
      university: 'FAST-NUCES Lahore',
      whatsapp: '',
      defaultArea: 'Johar Town',
    };
    localStorage.setItem(PROFILE_KEY, JSON.stringify(fresh));
    return fresh;
  },

  saveProfile(profile: StudentProfile): StudentProfile {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    return profile;
  },

  getTheme(): 'light' | 'dark' {
    try {
      const stored = localStorage.getItem(THEME_KEY);
      if (stored === 'dark' || stored === 'light') return stored;
    } catch {
      // ignore
    }
    return 'light';
  },

  saveTheme(theme: 'light' | 'dark'): void {
    localStorage.setItem(THEME_KEY, theme);
  },
};
