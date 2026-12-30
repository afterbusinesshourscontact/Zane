import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bookmark, Star } from 'lucide-react';
import { GEAR_MATRIX, GearItem } from '../../config/hubConfig';
import { Translations } from '../../config/i18n';

interface GearMatrixModuleProps {
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  t: Translations;
}

export const GearMatrixModule: React.FC<GearMatrixModuleProps> = ({
  bookmarks,
  onToggleBookmark,
  t,
}) => {
  const [cat, setCat] = useState<'all' | GearItem['category']>('all');

  const items = useMemo(() => {
    if (cat === 'all') return GEAR_MATRIX;
    return GEAR_MATRIX.filter((g) => g.category === cat);
  }, [cat]);

  const cats: { id: 'all' | GearItem['category']; label: string }[] = [
    { id: 'all', label: t.tagAll },
    { id: 'device', label: 'DEVICE' },
    { id: 'sleeve', label: 'SLEEVES' },
    { id: 'lube', label: 'LUBE' },
    { id: 'mount', label: 'MOUNTS' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {cats.map((c) => {
          const active = cat === c.id;
          return (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-colors ${
                active
                  ? 'bg-ink text-white border-ink'
                  : 'bg-canvas/70 text-ink border-line hover:border-ink'
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {items.map((item) => {
          const isSaved = bookmarks.includes(item.id);
          return (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16 }}
              className="os-module rounded-2xl p-4 flex flex-col justify-between gap-4 hover:border-accent"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[8.5px] font-bold uppercase tracking-widest ${
                      item.featured ? 'bg-accent text-ink' : 'bg-canvas text-ink'
                    }`}
                  >
                    {item.tag}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-muted">
                      {item.priceTier}
                    </span>
                    <button
                      onClick={() => onToggleBookmark(item.id)}
                      aria-label="Bookmark"
                      className="text-ink/50 hover:text-accentDeep transition-colors"
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isSaved ? 'fill-accent text-accent' : ''}`}
                      />
                    </button>
                  </div>
                </div>

                {item.image && (
                  <div className="h-28 rounded-xl bg-canvas/70 flex items-center justify-center p-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain hero-product-img"
                    />
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-pixel text-2xl font-bold leading-none">
                      {item.name}
                    </h3>
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-bold tabular-nums">
                      <Star className="w-3 h-3 fill-accent text-accent" />
                      {item.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="text-[10px] text-muted uppercase leading-relaxed mt-1.5">
                    {item.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {item.specs.map((spec) => (
                    <span
                      key={spec}
                      className="px-2 py-0.5 rounded-md bg-canvas text-[8.5px] font-bold uppercase tracking-wider"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={item.buyUrl}
                target={item.buyUrl.startsWith('http') ? '_blank' : undefined}
                rel={item.buyUrl.startsWith('http') ? 'noreferrer' : undefined}
                className="w-full h-10 rounded-full bg-ink hover:bg-accent hover:text-ink text-white text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 transition-colors"
              >
                {t.buyHere}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
