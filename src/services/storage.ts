import { openDB, IDBPDatabase } from 'idb';
import { ResumeData, ThemeSettings, EditorState } from '../types/resume';

const DB_NAME = 'ResumeBuilderDB';
const DB_VERSION = 1;

const STORES = {
  RESUME: 'resume',
  SETTINGS: 'settings',
} as const;

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDB(): Promise<IDBPDatabase> {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORES.RESUME)) {
          db.createObjectStore(STORES.RESUME);
        }
        if (!db.objectStoreNames.contains(STORES.SETTINGS)) {
          db.createObjectStore(STORES.SETTINGS);
        }
      },
    });
  }
  return dbPromise;
}

// Resume data
export async function saveResume(data: ResumeData): Promise<void> {
  try {
    const db = await getDB();
    await db.put(STORES.RESUME, data, 'current');
  } catch {
    // Fallback to localStorage
    localStorage.setItem('resume-data', JSON.stringify(data));
  }
}

export async function loadResume(): Promise<ResumeData | null> {
  try {
    const db = await getDB();
    const data = await db.get(STORES.RESUME, 'current');
    if (data) return data as ResumeData;
  } catch {
    // Fallback
    const stored = localStorage.getItem('resume-data');
    if (stored) return JSON.parse(stored) as ResumeData;
  }
  return null;
}

// Theme settings
export async function saveTheme(theme: ThemeSettings): Promise<void> {
  try {
    const db = await getDB();
    await db.put(STORES.SETTINGS, theme, 'theme');
  } catch {
    localStorage.setItem('theme-settings', JSON.stringify(theme));
  }
}

export async function loadTheme(): Promise<ThemeSettings | null> {
  try {
    const db = await getDB();
    const data = await db.get(STORES.SETTINGS, 'theme');
    if (data) return data as ThemeSettings;
  } catch {
    const stored = localStorage.getItem('theme-settings');
    if (stored) return JSON.parse(stored) as ThemeSettings;
  }
  return null;
}

// Editor state
export async function saveEditorState(state: EditorState): Promise<void> {
  try {
    const db = await getDB();
    await db.put(STORES.SETTINGS, state, 'editor');
  } catch {
    localStorage.setItem('editor-state', JSON.stringify(state));
  }
}

export async function loadEditorState(): Promise<EditorState | null> {
  try {
    const db = await getDB();
    const data = await db.get(STORES.SETTINGS, 'editor');
    if (data) return data as EditorState;
  } catch {
    const stored = localStorage.getItem('editor-state');
    if (stored) return JSON.parse(stored) as EditorState;
  }
  return null;
}

// Debounce utility
export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
