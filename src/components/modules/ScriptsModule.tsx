import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bookmark, ExternalLink } from 'lucide-react';
import { SCRIPT_RESOURCES, ScriptTag } from '../../config/hubConfig';
import { Translations } from '../../config/i18n';

interface ScriptsModuleProps {
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  t: Translations;
}

export const ScriptsModule: React.FC<ScriptsModuleProps> = ({
  bookmarks,
  onToggleBookmark,
  t,
}) => {
  const [filter, setFilter] = useState<'all' | ScriptTag>('all');

  const tagOptions: { id: 'all' | ScriptTag; label: string }[] = [
    { id: 'all', label: t.tagAll },
    { id: 'free', label: t.tagFree },
    { id: 'vr', label: t.tagVr },
    { id: 'beginner', label: t.tagBeginner },
    { id: 'edging', label: t.tagEdging },
  ];

  const items = useMemo(() => {
    if (filter === 'all') return SCRIPT_RESOURCES;
    return SCRIPT_RESOURCES.filter((r) => r.tags.includes(filter));
  }, [filter]);

  return (
    <div className="space-y-5">
      {/* Filter Pill Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {tagOptions.map((opt) => {
          const active = filter === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => setFilter(opt.id)}
              className={`relative px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-colors ${
                active
                  ? 'bg-ink text-white border-ink'
                  : 'bg-canvas/70 text-ink border-line hover:border-ink'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Resource Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((item) => {
          const isSaved = bookmarks.includes(item.id);
          return (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="group os-module rounded-2xl p-4 flex flex-col justify-between gap-4 hover:border-accent"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[8.5px] font-bold uppercase tracking-widest ${
                        item.type === 'affiliate'
                          ? 'bg-accent text-ink'
                          : 'bg-canvas text-ink'
                      }`}
                    >
                      {item.badge}
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-muted">
                      {item.tags.join(' / ')}
                    </span>
                  </div>
                  <h3 className="font-pixel text-2xl font-bold leading-tight pt-1 group-hover:text-accentDeep transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[10.5px] text-muted uppercase leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                <button
                  onClick={() => onToggleBookmark(item.id)}
                  aria-label="Bookmark"
                  className={`shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                    isSaved
                      ? 'bg-accent border-accent text-ink'
                      : 'bg-canvas/60 border-line text-ink/60 hover:border-ink'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-ink' : ''}`} />
                </button>
              </div>

              <a
                href={item.url}
                target={item.url.startsWith('http') ? '_blank' : undefined}
                rel={item.url.startsWith('http') ? 'noreferrer' : undefined}
                className="flex items-center justify-between pt-3 border-t border-dashed border-line text-[10px] font-bold uppercase tracking-widest hover:text-accentDeep transition-colors"
              >
                <span className="flex items-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5" />
                  {item.type === 'affiliate' ? t.buyHere : 'OPEN LINK'}
                </span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
