export type Gender = 'boy' | 'girl';

interface SaveData {
  gender: Gender | null;
  seen: string[];
  introLetterRead: boolean;
}

const KEY = 'museum25d:v1';

export function loadState(): SaveData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { gender: null, seen: [], introLetterRead: false };
    const data = JSON.parse(raw) as Partial<SaveData>;
    return {
      gender: data.gender === 'boy' || data.gender === 'girl' ? data.gender : null,
      seen: Array.isArray(data.seen) ? data.seen.filter((s) => typeof s === 'string') : [],
      introLetterRead: data.introLetterRead === true,
    };
  } catch {
    return { gender: null, seen: [], introLetterRead: false };
  }
}

export function saveState(
  gender: Gender | null,
  seen: string[],
  introLetterRead: boolean
): void {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({ gender, seen, introLetterRead } satisfies SaveData)
    );
  } catch {
    // storage unavailable (private mode) - play without persistence
  }
}

export function clearState(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
