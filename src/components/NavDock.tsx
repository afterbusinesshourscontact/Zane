import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutGrid,
  Sparkles,
  SlidersHorizontal,
  Wrench,
  Terminal,
  BookOpen,
  Search,
} from 'lucide-react';
import { ModuleId } from '../config/hubConfig';
import { LANG_LABELS, LangCode, Translations } from '../config/i18n';

interface NavDockProps {
  activeModule: ModuleId | null;
  onSelect: (mod: ModuleId | null) => void;
  onOpenSearch: () => void;
  lang: LangCode;
  onLangChange: (lang: LangCode) => void;
  vipUnlocked: boolean;
  t: Translations;
}

export const NavDock: React.FC<NavDockProps> = ({
  activeModule,
  onSelect,
  onOpenSearch,
  lang,
  onLangChange,
  vipUnlocked,
  t,
}) => {
  const items: { id: ModuleId | null; label: string; icon: React.ReactNode }[] = [
    { id: null, label: t.dockHome, icon: <LayoutGrid className="w-4 h-4" /> },
    { id: 'scripts', label: t.dockScripts, icon: <Sparkles className="w-4 h-4" /> },
    { id: 'lab', label: t.dockLab, icon: <SlidersHorizontal className="w-4 h-4" /> },
    { id: 'gear', label: t.dockGear, icon: <Wrench className="w-4 h-4" /> },
    { id: 'troubleshoot', label: t.dockFix, icon: <Terminal className="w-4 h-4" /> },
    { id: 'vip', label: t.dockVip, icon: <BookOpen className="w-4 h-4" /> },
  ];

  return (
    <div className="fixed bottom-3 inset-x-0 z-50 flex justify-center px-2 pointer-events-none">
      <motion.nav
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        className="pointer-events-auto flex items-center gap-1 bg-white/95 backdrop-blur-md border border-ink/20 shadow-[0_14px_38px_rgba(0,0,0,0.16)] rounded-full p-1.5 max-w-full overflow-x-auto"
      >
        {items.map((item) => {
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id ?? 'home'}
              onClick={() => onSelect(item.id)}
              className={`relative shrink-0 flex items-center gap-1.5 px-3 sm:px-3.5 h-9 rounded-full text-[10px] font-bold uppercase tracking-wider transition-colors ${
                isActive ? 'text-white' : 'text-ink hover:bg-canvas'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="dock-active-pill"
                  transition={{ type: 'spring', stiffness: 500, damping: 34 }}
                  className="absolute inset-0 bg-ink rounded-full -z-10"
                />
              )}
              {item.icon}
              <span className="hidden sm:inline">{item.label}</span>
              {item.id === 'vip' && vipUnlocked && (
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              )}
            </button>
          );
        })}

        <span className="w-px h-5 bg-line mx-0.5 shrink-0" />

        <button
          onClick={onOpenSearch}
          aria-label="Search"
          className="shrink-0 w-9 h-9 rounded-full bg-accent hover:bg-accentDeep text-ink flex items-center justify-center transition-colors"
        >
          <Search className="w-4 h-4" />
        </button>

        <select
          value={lang}
          onChange={(e) => onLangChange(e.target.value as LangCode)}
          aria-label="Language"
          className="shrink-0 h-9 px-2.5 rounded-full bg-canvas hover:bg-ink hover:text-white text-[10px] font-bold uppercase cursor-pointer outline-none transition-colors"
        >
          {(Object.keys(LANG_LABELS) as LangCode[]).map((code) => (
            <option key={code} value={code}>
              {LANG_LABELS[code]}
            </option>
          ))}
        </select>
      </motion.nav>
    </div>
  );
};
