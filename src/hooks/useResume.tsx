import React, { createContext, useContext, useReducer, useEffect, useCallback, useRef } from 'react';
import {
  ResumeData,
  ThemeSettings,
  EditorState,
  Experience,
  Education,
  Skill,
  Project,
  Certification,
  Language,
  Award,
  CustomSection,
  SectionConfig,
  TemplateId,
} from '../types/resume';
import { createEmptyResume, defaultTheme } from '../data/defaultResume';
import { saveResume, loadResume, saveTheme, loadTheme, debounce } from '../services/storage';

// Action types
type ResumeAction =
  | { type: 'SET_RESUME'; payload: ResumeData }
  | { type: 'UPDATE_PERSONAL'; payload: Partial<ResumeData['personal']> }
  | { type: 'UPDATE_SUMMARY'; payload: string }
  | { type: 'ADD_EXPERIENCE'; payload: Experience }
  | { type: 'UPDATE_EXPERIENCE'; payload: { id: string; data: Partial<Experience> } }
  | { type: 'DELETE_EXPERIENCE'; payload: string }
  | { type: 'REORDER_EXPERIENCE'; payload: Experience[] }
  | { type: 'ADD_EDUCATION'; payload: Education }
  | { type: 'UPDATE_EDUCATION'; payload: { id: string; data: Partial<Education> } }
  | { type: 'DELETE_EDUCATION'; payload: string }
  | { type: 'ADD_SKILL'; payload: Skill }
  | { type: 'DELETE_SKILL'; payload: string }
  | { type: 'SET_SKILLS'; payload: Skill[] }
  | { type: 'ADD_PROJECT'; payload: Project }
  | { type: 'UPDATE_PROJECT'; payload: { id: string; data: Partial<Project> } }
  | { type: 'DELETE_PROJECT'; payload: string }
  | { type: 'ADD_CERTIFICATION'; payload: Certification }
  | { type: 'UPDATE_CERTIFICATION'; payload: { id: string; data: Partial<Certification> } }
  | { type: 'DELETE_CERTIFICATION'; payload: string }
  | { type: 'ADD_LANGUAGE'; payload: Language }
  | { type: 'UPDATE_LANGUAGE'; payload: { id: string; data: Partial<Language> } }
  | { type: 'DELETE_LANGUAGE'; payload: string }
  | { type: 'ADD_AWARD'; payload: Award }
  | { type: 'UPDATE_AWARD'; payload: { id: string; data: Partial<Award> } }
  | { type: 'DELETE_AWARD'; payload: string }
  | { type: 'ADD_CUSTOM_SECTION'; payload: CustomSection }
  | { type: 'UPDATE_CUSTOM_SECTION'; payload: { id: string; data: Partial<CustomSection> } }
  | { type: 'DELETE_CUSTOM_SECTION'; payload: string }
  | { type: 'UPDATE_SECTION_ORDER'; payload: SectionConfig[] }
  | { type: 'TOGGLE_SECTION'; payload: { id: string; enabled: boolean } };

function resumeReducer(state: ResumeData, action: ResumeAction): ResumeData {
  switch (action.type) {
    case 'SET_RESUME':
      return action.payload;
    case 'UPDATE_PERSONAL':
      return { ...state, personal: { ...state.personal, ...action.payload } };
    case 'UPDATE_SUMMARY':
      return { ...state, summary: action.payload };
    case 'ADD_EXPERIENCE':
      return { ...state, experience: [...state.experience, action.payload] };
    case 'UPDATE_EXPERIENCE':
      return {
        ...state,
        experience: state.experience.map((e) =>
          e.id === action.payload.id ? { ...e, ...action.payload.data } : e
        ),
      };
    case 'DELETE_EXPERIENCE':
      return { ...state, experience: state.experience.filter((e) => e.id !== action.payload) };
    case 'REORDER_EXPERIENCE':
      return { ...state, experience: action.payload };
    case 'ADD_EDUCATION':
      return { ...state, education: [...state.education, action.payload] };
    case 'UPDATE_EDUCATION':
      return {
        ...state,
        education: state.education.map((e) =>
          e.id === action.payload.id ? { ...e, ...action.payload.data } : e
        ),
      };
    case 'DELETE_EDUCATION':
      return { ...state, education: state.education.filter((e) => e.id !== action.payload) };
    case 'ADD_SKILL':
      return { ...state, skills: [...state.skills, action.payload] };
    case 'DELETE_SKILL':
      return { ...state, skills: state.skills.filter((s) => s.id !== action.payload) };
    case 'SET_SKILLS':
      return { ...state, skills: action.payload };
    case 'ADD_PROJECT':
      return { ...state, projects: [...state.projects, action.payload] };
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === action.payload.id ? { ...p, ...action.payload.data } : p
        ),
      };
    case 'DELETE_PROJECT':
      return { ...state, projects: state.projects.filter((p) => p.id !== action.payload) };
    case 'ADD_CERTIFICATION':
      return { ...state, certifications: [...state.certifications, action.payload] };
    case 'UPDATE_CERTIFICATION':
      return {
        ...state,
        certifications: state.certifications.map((c) =>
          c.id === action.payload.id ? { ...c, ...action.payload.data } : c
        ),
      };
    case 'DELETE_CERTIFICATION':
      return { ...state, certifications: state.certifications.filter((c) => c.id !== action.payload) };
    case 'ADD_LANGUAGE':
      return { ...state, languages: [...state.languages, action.payload] };
    case 'UPDATE_LANGUAGE':
      return {
        ...state,
        languages: state.languages.map((l) =>
          l.id === action.payload.id ? { ...l, ...action.payload.data } : l
        ),
      };
    case 'DELETE_LANGUAGE':
      return { ...state, languages: state.languages.filter((l) => l.id !== action.payload) };
    case 'ADD_AWARD':
      return { ...state, awards: [...state.awards, action.payload] };
    case 'UPDATE_AWARD':
      return {
        ...state,
        awards: state.awards.map((a) =>
          a.id === action.payload.id ? { ...a, ...action.payload.data } : a
        ),
      };
    case 'DELETE_AWARD':
      return { ...state, awards: state.awards.filter((a) => a.id !== action.payload) };
    case 'ADD_CUSTOM_SECTION':
      return { ...state, customSections: [...state.customSections, action.payload] };
    case 'UPDATE_CUSTOM_SECTION':
      return {
        ...state,
        customSections: state.customSections.map((s) =>
          s.id === action.payload.id ? { ...s, ...action.payload.data } : s
        ),
      };
    case 'DELETE_CUSTOM_SECTION':
      return { ...state, customSections: state.customSections.filter((s) => s.id !== action.payload) };
    case 'UPDATE_SECTION_ORDER':
      return { ...state, sectionOrder: action.payload };
    case 'TOGGLE_SECTION':
      return {
        ...state,
        sectionOrder: state.sectionOrder.map((s) =>
          s.id === action.payload.id ? { ...s, enabled: action.payload.enabled } : s
        ),
      };
    default:
      return state;
  }
}

interface ResumeContextValue {
  resume: ResumeData;
  theme: ThemeSettings;
  editor: EditorState;
  dispatch: React.Dispatch<ResumeAction>;
  setTheme: (theme: Partial<ThemeSettings>) => void;
  setEditor: (state: Partial<EditorState>) => void;
  startNewResume: (templateId: TemplateId) => Promise<void>;
  switchTemplate: (templateId: TemplateId) => void;
  hasActiveSession: boolean;
  lastSaved: number | null;
  isLoading: boolean;
}

const ResumeContext = createContext<ResumeContextValue | null>(null);

const EDIT_SESSION_KEY = 'resume-builder-active-session';

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [resume, dispatch] = useReducer(resumeReducer, createEmptyResume());
  const [theme, setThemeState] = React.useState<ThemeSettings>(defaultTheme);
  const [editor, setEditorState] = React.useState<EditorState>({
    activeSection: 'personal',
    zoom: 75,
    showPreview: true,
    lastSaved: null,
  });
  const [lastSaved, setLastSaved] = React.useState<number | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasActiveSession, setHasActiveSession] = React.useState(false);

  // Only restore a saved draft while the current browser tab has an active
  // editing session. Opening the site fresh always starts with an empty
  // in-memory resume, so old IndexedDB/localStorage data never leaks into
  // the landing page or a brand-new resume flow.
  useEffect(() => {
    async function load() {
      const activeSession = sessionStorage.getItem(EDIT_SESSION_KEY) === '1';
      setHasActiveSession(activeSession);

      if (!activeSession) {
        setIsLoading(false);
        return;
      }

      try {
        const [savedResume, savedTheme] = await Promise.all([loadResume(), loadTheme()]);
        if (savedResume) dispatch({ type: 'SET_RESUME', payload: savedResume });
        if (savedTheme) {
          const legacyAlignment = savedTheme.textAlignment || 'left';
          const migratedAlignments = savedTheme.sectionAlignments && Object.keys(savedTheme.sectionAlignments).length
            ? savedTheme.sectionAlignments
            : Object.fromEntries(Object.keys(defaultTheme.sectionAlignments).map((id) => [id, legacyAlignment]));
          setThemeState({
            ...defaultTheme,
            ...savedTheme,
            hasChosenTemplate: true,
            sectionAlignments: { ...defaultTheme.sectionAlignments, ...migratedAlignments },
          });
        }
      } catch (e) {
        console.error('Failed to load saved data:', e);
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  // Debounced auto-save
  const debouncedSave = useRef(
    debounce(async (data: ResumeData) => {
      await saveResume(data);
      setLastSaved(Date.now());
    }, 500)
  ).current;

  // Save on resume change
  const isInitialLoad = useRef(true);
  useEffect(() => {
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      return;
    }
    if (!isLoading && hasActiveSession) {
      debouncedSave(resume);
    }
  }, [resume, isLoading, hasActiveSession, debouncedSave]);

  const setTheme = useCallback(
    (partial: Partial<ThemeSettings>) => {
      setThemeState((prev) => {
        const next = {
          ...prev,
          ...partial,
          sectionAlignments: partial.sectionAlignments
            ? { ...prev.sectionAlignments, ...partial.sectionAlignments }
            : prev.sectionAlignments,
        };
        if (sessionStorage.getItem(EDIT_SESSION_KEY) === '1') {
          saveTheme(next);
        }
        return next;
      });
    },
    []
  );

  const startNewResume = useCallback(async (templateId: TemplateId) => {
    const blankResume = createEmptyResume();
    const freshTheme: ThemeSettings = {
      ...defaultTheme,
      templateId,
      hasChosenTemplate: true,
      sectionAlignments: { ...defaultTheme.sectionAlignments },
    };

    sessionStorage.setItem(EDIT_SESSION_KEY, '1');
    setHasActiveSession(true);
    dispatch({ type: 'SET_RESUME', payload: blankResume });
    setThemeState(freshTheme);
    setEditorState({ activeSection: 'personal', zoom: 75, showPreview: true, lastSaved: null });
    setLastSaved(null);

    // Overwrite any old persisted draft immediately so a new resume can
    // never resurrect content from a previous editing session.
    await Promise.all([saveResume(blankResume), saveTheme(freshTheme)]);
  }, []);

  const switchTemplate = useCallback((templateId: TemplateId) => {
    sessionStorage.setItem(EDIT_SESSION_KEY, '1');
    setHasActiveSession(true);
    setThemeState((prev) => {
      const next = { ...prev, templateId, hasChosenTemplate: true };
      saveTheme(next);
      return next;
    });
  }, []);

  const setEditor = useCallback((partial: Partial<EditorState>) => {
    setEditorState((prev) => ({ ...prev, ...partial }));
  }, []);

  return (
    <ResumeContext.Provider
      value={{ resume, theme, editor, dispatch, setTheme, setEditor, startNewResume, switchTemplate, hasActiveSession, lastSaved, isLoading }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error('useResume must be used within ResumeProvider');
  return ctx;
}
