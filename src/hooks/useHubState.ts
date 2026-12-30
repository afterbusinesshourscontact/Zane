import { useEffect, useState } from 'react';
import { ModuleId } from '../config/hubConfig';
import { LangCode } from '../config/i18n';

const STORAGE_KEY = 'zr_handy_hub_state_v1';

interface PersistedState {
  bookmarks: string[];
  checklist: Record<string, boolean>;
  lastModule: ModuleId | null;
  vipEmail: string | null;
  lang: LangCode;
}

const DEFAULT_STATE: PersistedState = {
  bookmarks: ['handyfeeling', 'the-handy'],
  checklist: {},
  lastModule: null,
  vipEmail: null,
  lang: 'en',
};

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useHubState() {
  const [state, setState] = useState<PersistedState>(loadState);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(true);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSessionSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const toggleBookmark = (id: string) => {
    setState((prev) => {
      const exists = prev.bookmarks.includes(id);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((b) => b !== id)
          : [...prev.bookmarks, id],
      };
    });
  };

  const toggleCheck = (id: string) => {
    setState((prev) => ({
      ...prev,
      checklist: {
        ...prev.checklist,
        [id]: !prev.checklist[id],
      },
    }));
  };

  const setLastModule = (mod: ModuleId) => {
    setState((prev) => ({ ...prev, lastModule: mod }));
  };

  const unlockVip = (email: string) => {
    setState((prev) => ({ ...prev, vipEmail: email.trim() }));
  };

  const setLang = (lang: LangCode) => {
    setState((prev) => ({ ...prev, lang }));
  };

  const resetTimer = () => setSessionSeconds(0);
  const toggleTimer = () => setTimerRunning((r) => !r);

  return {
    bookmarks: state.bookmarks,
    checklist: state.checklist,
    lastModule: state.lastModule,
    vipEmail: state.vipEmail,
    lang: state.lang,
    sessionSeconds,
    timerRunning,
    toggleBookmark,
    toggleCheck,
    setLastModule,
    unlockVip,
    setLang,
    resetTimer,
    toggleTimer,
  };
}

export function formatDuration(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
