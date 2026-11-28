import { DayOfWeek, MatchResult, RidePost } from '../types/ride';
import { timeToMinutes } from './phone';

/**
 * Ranks opposite-type rides (driver <-> passenger) by:
 * 1. Same area / locality
 * 2. Overlapping days of the week
 * 3. Departure time within 30 minutes (or soft-matched within 60 minutes)
 */
export function findBestMatches(target: RidePost, allRides: RidePost[], limit = 4): MatchResult[] {
  const targetMinutes = timeToMinutes(target.departureTime);
  const targetAreaNorm = target.area.trim().toLowerCase();

  const candidates = allRides.filter((candidate) => {
    if (candidate.id === target.id) return false;
    if (candidate.reported) return false;
    // Match opposite type: drivers match with riders and vice versa
    if (candidate.type === target.type) return false;
    // Skip full driver rides
    if (candidate.type === 'offering' && (candidate.isFull || candidate.seatsAvailable <= 0)) {
      return false;
    }
    // Prefer matching commute direction
    if (candidate.direction !== target.direction) return false;
    // Respect women-only requirement if either post requires it
    if (target.womenOnly && !candidate.womenOnly) return false;
    // Respect same-university-only preference if target requests it
    if (
      target.sameUniversityOnly &&
      candidate.university.trim().toLowerCase() !== target.university.trim().toLowerCase()
    ) {
      return false;
    }
    return true;
  });

  const scored: MatchResult[] = candidates
    .map((candidate) => {
      const candidateAreaNorm = candidate.area.trim().toLowerCase();
      const sameArea =
        candidateAreaNorm === targetAreaNorm ||
        candidateAreaNorm.includes(targetAreaNorm) ||
        targetAreaNorm.includes(candidateAreaNorm);

      const overlappingDays: DayOfWeek[] = target.days.filter((d) => candidate.days.includes(d));

      const minutesApart = Math.abs(timeToMinutes(candidate.departureTime) - targetMinutes);

      let score = 0;
      const reasons: string[] = [];

      if (sameArea) {
        score += 45;
        reasons.push(`Same area (${candidate.area})`);
      }

      if (overlappingDays.length > 0) {
        score += Math.min(35, overlappingDays.length * 7);
        reasons.push(
          overlappingDays.length === 1
            ? `1 overlapping day (${overlappingDays[0]})`
            : `${overlappingDays.length} overlapping days (${overlappingDays.slice(0, 3).join(', ')})`
        );
      }

      if (minutesApart <= 30) {
        score += 20;
        reasons.push(minutesApart === 0 ? 'Exact same time' : `${minutesApart} min apart`);
      } else if (minutesApart <= 60) {
        score += 8;
        reasons.push(`${minutesApart} min apart`);
      }

      if (candidate.university.trim().toLowerCase() === target.university.trim().toLowerCase()) {
        score += 5;
      }

      return {
        ride: candidate,
        score,
        sameArea,
        overlappingDays,
        minutesApart,
        reasons,
      };
    })
    .filter((m) => m.sameArea || (m.overlappingDays.length > 0 && m.minutesApart <= 60))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.minutesApart - b.minutesApart;
    });

  return scored.slice(0, limit);
}
