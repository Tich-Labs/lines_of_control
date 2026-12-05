// Demo-only persistence. Stores synthetic records in this browser's localStorage.
// This is NOT a research database: it has no access control, no audit trail and
// no server-side validation. Replace this module with a server-backed repository
// before any real data is handled (see docs/03-Technical-Architecture.md).

const PEOPLE_KEY = 'loc-survey-calibrated-v2-people';
const CASES_KEY = 'loc-survey-calibrated-v2-cases';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or unavailable: keep the in-memory state and continue.
  }
}

export const loadPeople = <T>(fallback: T): T => read(PEOPLE_KEY, fallback);
export const savePeople = <T>(value: T): void => write(PEOPLE_KEY, value);
export const loadCases = <T>(fallback: T): T => read(CASES_KEY, fallback);
export const saveCases = <T>(value: T): void => write(CASES_KEY, value);
