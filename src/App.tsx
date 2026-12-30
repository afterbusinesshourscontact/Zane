import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Command,
  Lock,
  Pause,
  Play,
  Search,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Unlock,
  Wrench,
  X,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  GEAR_MATRIX,
  ModuleId,
  SCRIPT_RESOURCES,
  SETUP_CHECKLIST,
  TROUBLESHOOT_ITEMS,
} from './config/hubConfig';
import { I18N } from './config/i18n';
import { formatDuration, useHubState } from './hooks/useHubState';
import { CommandPalette } from './components/CommandPalette';
import { NavDock } from './components/NavDock';
import { ScriptsModule } from './components/modules/ScriptsModule';
import { StrokeLabModule } from './components/modules/StrokeLabModule';
import { GearMatrixModule } from './components/modules/GearMatrixModule';
import { TroubleshootModule } from './components/modules/TroubleshootModule';
import { VipGuideModule } from './components/modules/VipGuideModule';

export default function App() {
  const hub = useHubState();
  const t = I18N[hub.lang] || I18N.en;

  const [activeModule, setActiveModule] = useState<ModuleId | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [heroIdx, setHeroIdx] = useState(0);

  // Global Cmd+K / Ctrl+K shortcut & Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape' && activeModule && !searchOpen) {
        setActiveModule(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeModule, searchOpen]);

  // 2.2s Hero Product Pixel-Blur Switcher
  useEffect(() => {
    const id = window.setInterval(() => {
      setHeroIdx((i) => (i + 1) % BRAND_CONFIG.heroImages.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  const openModule = (mod: ModuleId | null) => {
    setActiveModule(mod);
    if (mod) hub.setLastModule(mod);
  };

  const completedChecks = SETUP_CHECKLIST.filter((c) => hub.checklist[c.id]).length;
  const setupPct = Math.round((completedChecks / SETUP_CHECKLIST.length) * 100);

  const moduleMeta: Record<ModuleId, { code: string; title: string; sub: string; icon: React.ReactNode }> = {
    scripts: { code: 'MODUL 01', title: t.m1Title, sub: t.m1Sub, icon: <Sparkles className="w-4 h-4" /> },
    lab: { code: 'MODUL 02', title: t.m2Title, sub: t.m2Sub, icon: <SlidersHorizontal className="w-4 h-4" /> },
    gear: { code: 'MODUL 03', title: t.m3Title, sub: t.m3Sub, icon: <Wrench className="w-4 h-4" /> },
    troubleshoot: { code: 'MODUL 04', title: t.m4Title, sub: t.m4Sub, icon: <Terminal className="w-4 h-4" /> },
    vip: { code: 'MODUL 05', title: t.m5Title, sub: t.m5Sub, icon: <BookOpen className="w-4 h-4" /> },
  };

  return (
    <div className="min-h-screen px-2.5 sm:px-5 pt-3 pb-24 max-w-[1380px] mx-auto flex flex-col gap-3">
      {/* =========================================================
          TOP OS STATUS & COMMAND BAR
          ========================================================= */}
      <header className="flex items-center justify-between gap-2 bg-white/95 backdrop-blur-md border border-line rounded-full px-2 py-1.5 shadow-sm">
        {/* Brand */}
        <button
          onClick={() => setActiveModule(null)}
          className="flex items-center gap-2.5 pr-3 rounded-full hover:bg-canvas transition-colors"
        >
          <span className="w-9 h-9 rounded-full bg-ink text-white flex items-center justify-center font-pixel font-bold text-sm">
            ZR
          </span>
          <div className="text-left leading-none">
            <div className="font-pixel text-base font-bold tracking-tight">
              {BRAND_CONFIG.appName}
            </div>
            <div className="text-[8.5px] font-bold uppercase tracking-[0.16em] text-muted mt-0.5">
              {BRAND_CONFIG.brand} // {BRAND_CONFIG.osVersion}
            </div>
          </div>
        </button>

        {/* Global Search Pill (Cmd+K) */}
        <button
          onClick={() => setSearchOpen(true)}
          className="hidden md:flex flex-1 max-w-md h-9 px-3.5 rounded-full bg-canvas hover:bg-white border border-dashed border-ink/35 hover:border-ink items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-muted transition-colors"
        >
          <span className="flex items-center gap-2 truncate">
            <Search className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{t.searchPlaceholder}</span>
          </span>
          <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-white border border-line text-[8.5px] text-ink shrink-0">
            <Command className="w-2.5 h-2.5" /> K
          </span>
        </button>

        {/* Right Live Status Pills */}
        <div className="flex items-center gap-1.5">
          {/* Session Timer */}
          <button
            onClick={hub.toggleTimer}
            className="h-9 px-3 rounded-full bg-canvas hover:bg-ink hover:text-white flex items-center gap-1.5 text-[10px] font-bold uppercase tabular-nums transition-colors"
            title={t.sessionTimer}
          >
            {hub.timerRunning ? (
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            ) : (
              <Pause className="w-3 h-3" />
            )}
            <span className="hidden sm:inline text-muted group-hover:text-white">
              {t.sessionTimer}
            </span>
            <span className="font-pixel text-sm">{formatDuration(hub.sessionSeconds)}</span>
          </button>

          {/* Bookmarks Count */}
          <button
            onClick={() => openModule('scripts')}
            className="hidden sm:flex h-9 px-3 rounded-full bg-canvas hover:bg-accent items-center gap-1.5 text-[10px] font-bold uppercase tabular-nums transition-colors"
            title={t.bookmarks}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{hub.bookmarks.length}</span>
          </button>

          {/* Setup Progress */}
          <button
            onClick={() => openModule('vip')}
            className="h-9 px-3 rounded-full bg-ink text-white hover:bg-accent hover:text-ink flex items-center gap-1.5 text-[10px] font-bold uppercase tabular-nums transition-colors"
            title={t.setupProgress}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
            <span>{setupPct}%</span>
          </button>
        </div>
      </header>

      {/* =========================================================
          MAIN BENTO GRID WORKSPACE
          ========================================================= */}
      <main className="grid grid-cols-1 md:grid-cols-12 gap-3 flex-1">
        {/* HERO / FEATURED OS DISPLAY WIDGET (span 7) */}
        <motion.section
          layout
          onClick={() => openModule('scripts')}
          className="md:col-span-7 hero-beam os-module rounded-[28px] p-5 sm:p-7 min-h-[270px] sm:min-h-[310px] relative overflow-hidden cursor-pointer flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between text-[9.5px] font-bold uppercase tracking-[0.16em] text-ink/75 z-10">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-ink" />
              {BRAND_CONFIG.brand} // {BRAND_CONFIG.osVersion}
            </span>
            {hub.lastModule && (
              <span className="px-2.5 py-0.5 rounded-full bg-white/80 text-ink">
                {t.lastUsed}: {moduleMeta[hub.lastModule].title}
              </span>
            )}
          </div>

          {/* Center Display: Giant Pixel ZR-1 + 2.2s Pixel-Blur Product Stage */}
          <div className="relative flex items-center justify-between my-3">
            <div className="font-pixel text-[86px] sm:text-[128px] lg:text-[148px] font-bold leading-[0.8] tracking-tighter text-ink select-none z-10">
              ZR
            </div>

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
              <div className="relative w-44 h-44 sm:w-56 sm:h-56 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={BRAND_CONFIG.heroImages[heroIdx].src}
                    src={BRAND_CONFIG.heroImages[heroIdx].src}
                    alt={BRAND_CONFIG.heroImages[heroIdx].alt}
                    initial={{ opacity: 0, filter: 'blur(16px)', scale: 0.9 }}
                    animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                    exit={{ opacity: 0, filter: 'blur(14px)', scale: 1.06 }}
                    transition={{ duration: 0.42, ease: 'easeOut' }}
                    className="max-w-full max-h-full object-contain hero-product-img"
                  />
                </AnimatePresence>
              </div>
            </div>

            <div className="font-pixel text-[86px] sm:text-[128px] lg:text-[148px] font-bold leading-[0.8] tracking-tighter text-[#e65c00]/90 select-none z-10">
              1
            </div>
          </div>

          <div className="flex items-end justify-between gap-4 z-10">
            <div>
              <div className="font-pixel text-2xl sm:text-3xl font-bold leading-none">
                {BRAND_CONFIG.appName}
              </div>
              <div className="text-[9.5px] font-bold uppercase tracking-widest text-ink/70 mt-1">
                MODULAR HARDWARE COMMAND CENTER
              </div>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1.5 px-4 h-9 rounded-full bg-ink text-white group-hover:bg-accent group-hover:text-ink text-[9.5px] font-bold uppercase tracking-widest transition-colors">
              {t.openModule} <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </motion.section>

        {/* [MODUL 02: STROKE & EDGING LAB] PREVIEW CARD (span 5) */}
        <motion.button
          layout
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => openModule('lab')}
          className="md:col-span-5 text-left os-module-dark rounded-[28px] p-5 sm:p-6 min-h-[270px] sm:min-h-[310px] flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between w-full">
            <span className="px-2.5 py-1 rounded-full bg-white/10 text-accent text-[9px] font-bold uppercase tracking-widest">
              02 // {t.m2Title}
            </span>
            <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-accent transition-colors" />
          </div>

          <div className="flex items-center justify-between gap-4 my-3 w-full">
            <div className="space-y-2">
              <div className="font-pixel text-4xl sm:text-5xl font-bold leading-none">
                LAB
              </div>
              <div className="text-[10px] text-white/60 uppercase tracking-wider">
                {t.m2Sub}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['WARMUP', 'CRUISE', 'EDGING'].map((m) => (
                  <span
                    key={m}
                    className="px-2.5 py-0.5 rounded-full border border-white/20 text-[8.5px] font-bold uppercase tracking-wider text-white/80"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* Animated Mini Piston Preview */}
            <div className="relative w-14 h-36 rounded-full border border-white/25 bg-white/5 flex items-center justify-center shrink-0 overflow-hidden">
              <motion.div
                animate={{ y: [-38, 38, -38] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-10 h-8 rounded-full bg-accent border-2 border-white shadow-[0_0_20px_rgba(255,163,26,0.5)]"
              />
            </div>
          </div>

          <div className="w-full pt-3 border-t border-dashed border-white/15 flex items-center justify-between text-[9.5px] font-bold uppercase tracking-widest text-white/60">
            <span className="flex items-center gap-1.5">
              <Play className="w-3 h-3 text-accent" /> 60FPS SIMULATOR
            </span>
            <span className="text-accent group-hover:translate-x-0.5 transition-transform">
              {t.openModule} →
            </span>
          </div>
        </motion.button>

        {/* [MODUL 01: QUICK LAUNCH / SCRIPT HUB] (span 5) */}
        <motion.button
          layout
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => openModule('scripts')}
          className="md:col-span-5 text-left os-module rounded-[26px] p-5 flex flex-col justify-between gap-4 group"
        >
          <div className="flex items-center justify-between w-full">
            <span className="px-2.5 py-1 rounded-full bg-accent text-ink text-[9px] font-bold uppercase tracking-widest">
              01 // {t.m1Title}
            </span>
            <span className="text-[10px] font-bold text-muted tabular-nums">
              {SCRIPT_RESOURCES.length} LINKS
            </span>
          </div>

          <div>
            <h2 className="font-pixel text-3xl font-bold leading-none group-hover:text-accentDeep transition-colors">
              SCRIPT HUB
            </h2>
            <p className="text-[10px] text-muted uppercase mt-1.5">{t.m1Sub}</p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {[t.tagFree, t.tagVr, t.tagBeginner, t.tagEdging].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full bg-canvas text-[8.5px] font-bold uppercase tracking-widest"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="w-full pt-3 border-t border-dashed border-line flex items-center justify-between text-[9.5px] font-bold uppercase tracking-widest">
            <span>{hub.bookmarks.length} {t.bookmarks}</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </motion.button>

        {/* [MODUL 03: GEAR & LUBE MATRIX] (span 4) */}
        <motion.button
          layout
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => openModule('gear')}
          className="md:col-span-4 text-left os-module rounded-[26px] p-5 flex flex-col justify-between gap-4 group"
        >
          <div className="flex items-center justify-between w-full">
            <span className="px-2.5 py-1 rounded-full bg-canvas text-ink text-[9px] font-bold uppercase tracking-widest">
              03 // {t.m3Title}
            </span>
            <span className="text-[10px] font-bold text-muted tabular-nums">
              {GEAR_MATRIX.length} ITEMS
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 w-full">
            <div>
              <h2 className="font-pixel text-3xl font-bold leading-none group-hover:text-accentDeep transition-colors">
                GEAR &amp; LUBE
              </h2>
              <p className="text-[10px] text-muted uppercase mt-1.5">{t.m3Sub}</p>
            </div>
            <img
              src="/lube.png"
              alt="Original Lube"
              className="w-16 h-16 object-contain hero-product-img shrink-0"
            />
          </div>

          <div className="w-full pt-3 border-t border-dashed border-line flex items-center justify-between text-[9.5px] font-bold uppercase tracking-widest">
            <span>SLEEVES / LUBE / MOUNTS</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </motion.button>

        {/* [MODUL 04: TROUBLESHOOT TERMINAL] (span 3) */}
        <motion.button
          layout
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => openModule('troubleshoot')}
          className="md:col-span-3 text-left os-module rounded-[26px] p-5 flex flex-col justify-between gap-4 group bg-[#fafaf8]"
        >
          <div className="flex items-center justify-between w-full">
            <span className="px-2.5 py-1 rounded-full bg-ink text-white text-[9px] font-bold uppercase tracking-widest">
              04 // FIX
            </span>
            <Terminal className="w-4 h-4 text-accentDeep" />
          </div>

          <div>
            <h2 className="font-pixel text-3xl font-bold leading-none group-hover:text-accentDeep transition-colors">
              TERMINAL
            </h2>
            <p className="text-[9.5px] text-muted uppercase mt-1.5">
              {TROUBLESHOOT_ITEMS.length} ERROR PROTOCOLS
            </p>
            <div className="mt-2.5 space-y-1 font-mono text-[9px] uppercase text-ink/70">
              <div>&gt; ERR_WIFI_01</div>
              <div>&gt; SYNC_OFF_03</div>
            </div>
          </div>

          <div className="w-full pt-3 border-t border-dashed border-line flex items-center justify-between text-[9.5px] font-bold uppercase tracking-widest">
            <span>RUN DIAGNOSTICS</span>
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </motion.button>

        {/* [MODUL 05: E-BOOK & VIP UNLOCK] (span 12 horizontal strip) */}
        <motion.button
          layout
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => openModule('vip')}
          className="md:col-span-12 text-left os-module rounded-[26px] px-5 sm:px-7 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
        >
          <div className="flex items-center gap-4">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                hub.vipEmail ? 'bg-accent text-ink' : 'bg-ink text-white'
              }`}
            >
              {hub.vipEmail ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-bold uppercase tracking-widest text-accentDeep">
                  05 // {t.m5Title}
                </span>
                {hub.vipEmail && (
                  <span className="px-2 py-0.5 rounded-full bg-accent text-ink text-[8px] font-bold uppercase tracking-widest">
                    {t.unlockedBadge}
                  </span>
                )}
              </div>
              <div className="font-pixel text-2xl sm:text-3xl font-bold leading-tight">
                {hub.vipEmail ? `GUIDE UNLOCKED — ${setupPct}% SETUP DONE` : 'UNLOCK THE HANDY GUIDE & SETUP CHECKLIST'}
              </div>
            </div>
          </div>

          <span className="shrink-0 inline-flex items-center justify-center gap-2 px-5 h-10 rounded-full bg-ink text-white group-hover:bg-accent group-hover:text-ink text-[10px] font-bold uppercase tracking-widest transition-colors">
            {hub.vipEmail ? 'OPEN GUIDE' : t.unlockButton}
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </motion.button>
      </main>

      {/* =========================================================
          EXPANDABLE FULL MODULE MODAL VIEW (FRAMER MOTION)
          ========================================================= */}
      <AnimatePresence>
        {activeModule && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-[70] bg-ink/40 backdrop-blur-sm flex items-center justify-center p-2 sm:p-5"
            onClick={() => setActiveModule(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ type: 'spring', stiffness: 440, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl max-h-[86vh] bg-white border border-ink rounded-[28px] shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Modal Header */}
              <div className="px-5 py-4 border-b border-line bg-canvas/50 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    onClick={() => setActiveModule(null)}
                    className="h-9 px-3 rounded-full bg-white border border-line hover:bg-ink hover:text-white flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-widest transition-colors shrink-0"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.backToGrid}</span>
                  </button>
                  <div className="min-w-0">
                    <div className="text-[9px] font-bold uppercase tracking-widest text-accentDeep">
                      {moduleMeta[activeModule].code}
                    </div>
                    <h2 className="font-pixel text-2xl sm:text-3xl font-bold leading-none truncate">
                      {moduleMeta[activeModule].title}
                    </h2>
                  </div>
                </div>

                <button
                  onClick={() => setActiveModule(null)}
                  aria-label="Close module"
                  className="w-9 h-9 rounded-full bg-white border border-line hover:bg-ink hover:text-white flex items-center justify-center transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-4 sm:p-6 overflow-y-auto flex-1">
                {activeModule === 'scripts' && (
                  <ScriptsModule
                    bookmarks={hub.bookmarks}
                    onToggleBookmark={hub.toggleBookmark}
                    t={t}
                  />
                )}
                {activeModule === 'lab' && (
                  <StrokeLabModule
                    sessionSeconds={hub.sessionSeconds}
                    timerRunning={hub.timerRunning}
                    onToggleTimer={hub.toggleTimer}
                    onResetTimer={hub.resetTimer}
                    t={t}
                  />
                )}
                {activeModule === 'gear' && (
                  <GearMatrixModule
                    bookmarks={hub.bookmarks}
                    onToggleBookmark={hub.toggleBookmark}
                    t={t}
                  />
                )}
                {activeModule === 'troubleshoot' && <TroubleshootModule />}
                {activeModule === 'vip' && (
                  <VipGuideModule
                    vipEmail={hub.vipEmail}
                    onUnlock={hub.unlockVip}
                    checklist={hub.checklist}
                    onToggleCheck={hub.toggleCheck}
                    t={t}
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================
          GLOBAL COMMAND PALETTE (CMD+K)
          ========================================================= */}
      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectModule={(mod) => openModule(mod)}
        bookmarks={hub.bookmarks}
        t={t}
      />

      {/* =========================================================
          STICKY BOTTOM NAVIGATION DOCK
          ========================================================= */}
      <NavDock
        activeModule={activeModule}
        onSelect={(mod) => openModule(mod)}
        onOpenSearch={() => setSearchOpen(true)}
        lang={hub.lang}
        onLangChange={hub.setLang}
        vipUnlocked={!!hub.vipEmail}
        t={t}
      />
    </div>
  );
}
