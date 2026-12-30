import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { LAB_PRESETS } from '../../config/hubConfig';
import { Translations } from '../../config/i18n';
import { formatDuration } from '../../hooks/useHubState';

interface StrokeLabModuleProps {
  sessionSeconds: number;
  timerRunning: boolean;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  t: Translations;
}

export const StrokeLabModule: React.FC<StrokeLabModuleProps> = ({
  sessionSeconds,
  timerRunning,
  onToggleTimer,
  onResetTimer,
  t,
}) => {
  const [presetId, setPresetId] = useState<'warmup' | 'cruise' | 'edging'>('cruise');
  const [range, setRange] = useState(85);
  const [speed, setSpeed] = useState(55);
  const [active, setActive] = useState(true);
  const pistonRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef(0);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      if (active) {
        const mult = presetId === 'edging'
          ? 0.55 + Math.max(0, Math.sin(now * 0.0012)) * 1.15
          : 1;
        phaseRef.current += dt * (1.2 + (speed / 100) * 8.2) * mult;
      }

      const norm = Math.sin(phaseRef.current); // -1..1
      const offsetPx = norm * 68 * (range / 100);
      if (pistonRef.current) {
        pistonRef.current.style.transform = `translate3d(0, ${offsetPx}px, 0)`;
      }
      if (barRef.current) {
        const pct = Math.round(((norm + 1) / 2) * range);
        barRef.current.style.height = `${Math.max(8, pct)}%`;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, range, speed, presetId]);

  const applyPreset = (id: 'warmup' | 'cruise' | 'edging') => {
    const p = LAB_PRESETS.find((x) => x.id === id);
    if (!p) return;
    setPresetId(id);
    setRange(p.range);
    setSpeed(p.speed);
  };

  const currentPreset = LAB_PRESETS.find((x) => x.id === presetId)!;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      {/* Controls Column */}
      <div className="lg:col-span-7 space-y-5">
        {/* Preset Modes */}
        <div>
          <div className="text-[9.5px] font-bold uppercase tracking-widest text-muted mb-2">
            MODE PRESETS
          </div>
          <div className="grid grid-cols-3 gap-2">
            {LAB_PRESETS.map((p) => {
              const isSelected = presetId === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => applyPreset(p.id)}
                  className={`px-3 py-3 rounded-2xl border text-[10.5px] font-bold uppercase tracking-widest transition-all ${
                    isSelected
                      ? 'bg-ink text-white border-ink'
                      : 'bg-canvas/70 text-ink border-line hover:border-ink'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
          <p className="mt-2.5 text-[10.5px] text-muted uppercase">
            // {currentPreset.description}
          </p>
        </div>

        {/* Sliders */}
        <div className="os-module rounded-2xl p-5 space-y-5">
          <div>
            <div className="flex justify-between text-[10.5px] font-bold uppercase tracking-widest mb-2.5">
              <span>{t.rangeLabel}</span>
              <span className="font-pixel text-xl text-accentDeep tabular-nums">{range}%</span>
            </div>
            <input
              type="range"
              min={20}
              max={100}
              value={range}
              onChange={(e) => setRange(Number(e.target.value))}
              className="os-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-[10.5px] font-bold uppercase tracking-widest mb-2.5">
              <span>{t.speedLabel}</span>
              <span className="font-pixel text-xl text-accentDeep tabular-nums">{speed}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="os-slider"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-dashed border-line">
            <button
              onClick={() => setActive((a) => !a)}
              className="inline-flex items-center gap-2 px-5 h-10 rounded-full bg-ink hover:bg-accent hover:text-ink text-white text-[10px] font-bold uppercase tracking-widest transition-colors"
            >
              {active ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {active ? 'PAUSE SIM' : 'RESUME SIM'}
            </button>

            <div className="ml-auto flex items-center gap-2 bg-canvas rounded-full px-3 h-10">
              <span className="text-[9.5px] font-bold uppercase tracking-widest text-muted">
                {t.sessionTimer}
              </span>
              <span className="font-pixel text-lg font-bold tabular-nums">
                {formatDuration(sessionSeconds)}
              </span>
              <button
                onClick={onToggleTimer}
                className="w-6 h-6 rounded-full bg-white border border-line flex items-center justify-center hover:bg-ink hover:text-white transition-colors"
                aria-label="Toggle session timer"
              >
                {timerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              </button>
              <button
                onClick={onResetTimer}
                className="w-6 h-6 rounded-full bg-white border border-line flex items-center justify-center hover:bg-ink hover:text-white transition-colors"
                aria-label="Reset session timer"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Live Visual Motion Stage */}
      <div className="lg:col-span-5 os-module-dark rounded-[22px] p-6 flex flex-col items-center justify-between min-h-[290px]">
        <div className="w-full flex items-center justify-between text-[9.5px] font-bold uppercase tracking-widest text-white/60">
          <span className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${active ? 'bg-accent animate-pulse' : 'bg-white/30'}`} />
            {presetId.toUpperCase()} LIVE
          </span>
          <span className="tabular-nums">BPM ~{Math.round(24 + speed * 1.45)}</span>
        </div>

        <div className="flex items-end gap-6 my-4">
          {/* Mechanical Rail */}
          <div className="relative w-20 h-48 rounded-full border-2 border-white/25 bg-white/5 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-y-4 w-px bg-white/15" />
            <div
              ref={pistonRef}
              className="w-14 h-11 rounded-full bg-accent border-2 border-white shadow-[0_0_24px_rgba(255,163,26,0.45)] will-change-transform"
            />
          </div>

          {/* Vertical Level Meter */}
          <div className="w-4 h-48 rounded-full bg-white/10 overflow-hidden flex items-end p-0.5">
            <div
              ref={barRef}
              className="w-full rounded-full bg-accent will-change-[height]"
              style={{ height: '50%' }}
            />
          </div>
        </div>

        <div className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-white/50">
          60FPS STROKE PREVIEW
        </div>
      </div>
    </div>
  );
};
