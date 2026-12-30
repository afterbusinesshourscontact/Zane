import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bookmark,
  Command,
  Search,
  Sparkles,
  Terminal,
  SlidersHorizontal,
  Wrench,
  BookOpen,
  X,
} from 'lucide-react';
import {
  GEAR_MATRIX,
  ModuleId,
  SCRIPT_RESOURCES,
  TROUBLESHOOT_ITEMS,
} from '../config/hubConfig';
import { Translations } from '../config/i18n';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectModule: (mod: ModuleId) => void;
  bookmarks: string[];
  t: Translations;
}

interface SearchResult {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  module: ModuleId;
  url?: string;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onSelectModule,
  bookmarks,
  t,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const allResults = useMemo<SearchResult[]>(() => {
    const modules: SearchResult[] = [
      { id: 'mod-scripts', group: 'MODULE', title: `01 // ${t.m1Title}`, subtitle: t.m1Sub, module: 'scripts' },
      { id: 'mod-lab', group: 'MODULE', title: `02 // ${t.m2Title}`, subtitle: t.m2Sub, module: 'lab' },
      { id: 'mod-gear', group: 'MODULE', title: `03 // ${t.m3Title}`, subtitle: t.m3Sub, module: 'gear' },
      { id: 'mod-fix', group: 'MODULE', title: `04 // ${t.m4Title}`, subtitle: t.m4Sub, module: 'troubleshoot' },
      { id: 'mod-vip', group: 'MODULE', title: `05 // ${t.m5Title}`, subtitle: t.m5Sub, module: 'vip' },
    ];
    const scripts: SearchResult[] = SCRIPT_RESOURCES.map((s) => ({
      id: `sc-${s.id}`,
      group: 'SCRIPT HUB',
      title: s.title,
      subtitle: s.subtitle,
      module: 'scripts',
      url: s.url,
    }));
    const gear: SearchResult[] = GEAR_MATRIX.map((g) => ({
      id: `gr-${g.id}`,
      group: 'GEAR',
      title: g.name,
      subtitle: g.summary,
      module: 'gear',
      url: g.buyUrl,
    }));
    const fixes: SearchResult[] = TROUBLESHOOT_ITEMS.map((f) => ({
      id: `fx-${f.id}`,
      group: 'TERMINAL',
      title: `${f.code} — ${f.issue}`,
      subtitle: f.quickFix,
      module: 'troubleshoot',
    }));
    return [...modules, ...scripts, ...gear, ...fixes];
  }, [t]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allResults.slice(0, 12);
    return allResults.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.subtitle.toLowerCase().includes(q) ||
        r.group.toLowerCase().includes(q)
    );
  }, [query, allResults]);

  const getIcon = (mod: ModuleId) => {
    switch (mod) {
      case 'scripts': return <Sparkles className="w-4 h-4" />;
      case 'lab': return <SlidersHorizontal className="w-4 h-4" />;
      case 'gear': return <Wrench className="w-4 h-4" />;
      case 'troubleshoot': return <Terminal className="w-4 h-4" />;
      case 'vip': return <BookOpen className="w-4 h-4" />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-[100] bg-ink/45 backdrop-blur-sm flex items-start justify-center pt-[10vh] px-3"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ type: 'spring', stiffness: 460, damping: 32 }}
            className="w-full max-w-2xl bg-white border border-ink rounded-[24px] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-line bg-canvas/50">
              <Search className="w-4 h-4 text-ink/60 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="flex-1 bg-transparent text-xs uppercase tracking-wider font-bold outline-none placeholder:text-muted/70"
              />
              <button
                onClick={onClose}
                className="w-7 h-7 rounded-full bg-white border border-line hover:bg-ink hover:text-white flex items-center justify-center transition-colors"
                aria-label="Close"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-[11px] uppercase tracking-widest text-muted">
                  NO MATCHING COMMANDS
                </div>
              ) : (
                filtered.map((item) => {
                  const rawId = item.id.replace(/^(sc|gr|fx|mod)-/, '');
                  const isSaved = bookmarks.includes(rawId);
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onSelectModule(item.module);
                        onClose();
                      }}
                      className="w-full text-left flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl hover:bg-canvas transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-canvas group-hover:bg-accent text-ink flex items-center justify-center shrink-0 transition-colors">
                          {getIcon(item.module)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-bold uppercase truncate">
                              {item.title}
                            </span>
                            {isSaved && (
                              <Bookmark className="w-3 h-3 fill-accent text-accent shrink-0" />
                            )}
                          </div>
                          <div className="text-[9.5px] text-muted uppercase truncate">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-canvas text-[8.5px] font-bold uppercase tracking-widest text-muted">
                          {item.group}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover:text-ink" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2 border-t border-line bg-canvas/40 flex items-center justify-between text-[9px] font-bold uppercase tracking-widest text-muted">
              <span className="flex items-center gap-1.5">
                <Command className="w-3 h-3" /> K TOGGLE
              </span>
              <span>ESC TO CLOSE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
