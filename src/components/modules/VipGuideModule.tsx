import React, { useState } from 'react';
import { CheckCircle2, Circle, Lock, Sparkles, Unlock } from 'lucide-react';
import { SETUP_CHECKLIST } from '../../config/hubConfig';
import { Translations } from '../../config/i18n';

interface VipGuideModuleProps {
  vipEmail: string | null;
  onUnlock: (email: string) => void;
  checklist: Record<string, boolean>;
  onToggleCheck: (id: string) => void;
  t: Translations;
}

export const VipGuideModule: React.FC<VipGuideModuleProps> = ({
  vipEmail,
  onUnlock,
  checklist,
  onToggleCheck,
  t,
}) => {
  const [email, setEmail] = useState('');
  const completedCount = SETUP_CHECKLIST.filter((c) => checklist[c.id]).length;
  const pct = Math.round((completedCount / SETUP_CHECKLIST.length) * 100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    onUnlock(email);
    setEmail('');
  };

  if (!vipEmail) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-5 flex items-center justify-center bg-canvas rounded-[22px] p-6 min-h-[260px]">
          <img
            src="/guide.png"
            alt="The Handy User Guide"
            className="max-h-60 object-contain hero-product-img"
          />
        </div>

        <div className="md:col-span-7 os-module-dark rounded-[22px] p-6 sm:p-8 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-accent text-[9.5px] font-bold uppercase tracking-widest">
            <Lock className="w-3.5 h-3.5" />
            MODUL 05 // VIP ACCESS
          </div>

          <div>
            <h3 className="font-pixel text-3xl sm:text-4xl font-bold leading-none">
              THE HANDY GUIDE
            </h3>
            <p className="text-[11px] text-white/70 uppercase tracking-wide mt-2.5 leading-relaxed">
              {t.vipPrompt}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="flex-1 h-12 px-4 rounded-full bg-white/10 border border-white/25 focus:border-accent text-white placeholder:text-white/40 text-xs outline-none"
            />
            <button
              type="submit"
              className="h-12 px-6 rounded-full bg-accent hover:bg-accentDeep text-ink text-[10.5px] font-bold uppercase tracking-widest shrink-0 transition-colors"
            >
              {t.unlockButton} →
            </button>
          </form>

          <div className="text-[9px] uppercase tracking-widest text-white/45">
            SAVED LOCALLY IN YOUR BROWSER — INSTANT ACCESS
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="os-module-dark rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent text-ink flex items-center justify-center">
            <Unlock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[9px] font-bold uppercase tracking-widest text-accent">
              {t.unlockedBadge}
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              {vipEmail}
            </div>
          </div>
        </div>
        <div className="text-[10px] font-bold uppercase tracking-widest text-white/60">
          {t.setupProgress}: {completedCount} / {SETUP_CHECKLIST.length} ({pct}%)
        </div>
      </div>

      {/* Setup Checklist */}
      <div className="os-module rounded-2xl p-5 space-y-4">
        <div className="h-2 rounded-full bg-canvas overflow-hidden">
          <div
            className="h-full bg-accent transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {SETUP_CHECKLIST.map((item) => {
            const done = !!checklist[item.id];
            return (
              <button
                key={item.id}
                onClick={() => onToggleCheck(item.id)}
                className={`text-left p-3.5 rounded-2xl border flex items-start gap-3 transition-colors ${
                  done
                    ? 'bg-accent/10 border-accent'
                    : 'bg-canvas/50 border-line hover:border-ink'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-4 h-4 text-accentDeep shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-4 h-4 text-muted shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="text-[10.5px] font-bold uppercase">
                    {item.label}
                  </div>
                  <div className="text-[9.5px] text-muted uppercase mt-0.5">
                    {item.detail}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Pro Tips Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="os-module rounded-2xl p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-accentDeep">
            <Sparkles className="w-3.5 h-3.5" /> TIP 01
          </div>
          <div className="font-pixel text-xl font-bold">WARM SLEEVE FIRST</div>
          <p className="text-[10px] text-muted uppercase leading-relaxed">
            Run the sleeve under warm water for 1–2 min before starting for noticeably better comfort.
          </p>
        </div>
        <div className="os-module rounded-2xl p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-accentDeep">
            <Sparkles className="w-3.5 h-3.5" /> TIP 02
          </div>
          <div className="font-pixel text-xl font-bold">NOISE &amp; IMMERSION</div>
          <p className="text-[10px] text-muted uppercase leading-relaxed">
            Pair with closed-back headphones or VR and keep the strap snug — never over-tightened.
          </p>
        </div>
        <div className="os-module rounded-2xl p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-accentDeep">
            <Sparkles className="w-3.5 h-3.5" /> TIP 03
          </div>
          <div className="font-pixel text-xl font-bold">SLOW BUILD-UP</div>
          <p className="text-[10px] text-muted uppercase leading-relaxed">
            Start with WARMUP mode (25–35% speed) for 5 minutes before jumping into high-tempo scripts.
          </p>
        </div>
      </div>
    </div>
  );
};
