import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, ChevronDown, ShieldCheck, Terminal } from 'lucide-react';
import { TROUBLESHOOT_ITEMS } from '../../config/hubConfig';

export const TroubleshootModule: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(TROUBLESHOOT_ITEMS[0].id);

  return (
    <div className="space-y-3">
      {/* Terminal Status Banner */}
      <div className="os-module-dark rounded-2xl px-4 py-3 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
        <span className="flex items-center gap-2 text-accent">
          <Terminal className="w-4 h-4" />
          DIAGNOSTICS // READY
        </span>
        <span className="text-white/60">{TROUBLESHOOT_ITEMS.length} PROTOCOLS LOADED</span>
      </div>

      {/* Expandable Issue Rows */}
      <div className="space-y-2.5">
        {TROUBLESHOOT_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`os-module rounded-2xl overflow-hidden transition-colors ${
                isOpen ? 'border-ink' : ''
              }`}
            >
              <button
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-canvas/40 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      item.category === 'safety'
                        ? 'bg-accent/20 text-ink'
                        : 'bg-canvas text-ink'
                    }`}
                  >
                    {item.category === 'safety' ? (
                      <ShieldCheck className="w-4 h-4" />
                    ) : (
                      <AlertTriangle className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] font-bold uppercase tracking-widest text-accentDeep">
                      {item.code}
                    </div>
                    <div className="text-[11px] font-bold uppercase truncate">
                      {item.issue}
                    </div>
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-muted transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-ink' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 pt-1 border-t border-dashed border-line space-y-2.5 bg-canvas/35">
                      <div className="text-[10.5px] font-bold uppercase text-ink">
                        FIX: {item.quickFix}
                      </div>
                      <ul className="space-y-1.5">
                        {item.steps.map((step, i) => (
                          <li
                            key={i}
                            className="text-[10px] text-muted uppercase leading-relaxed flex items-start gap-2"
                          >
                            <span className="text-accentDeep font-bold shrink-0">
                              0{i + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
