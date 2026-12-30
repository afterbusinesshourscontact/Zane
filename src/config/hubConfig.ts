/**
 * =========================================================================
 *  THE HANDY HUB — CENTRAL CONFIG & MOCK DATA
 *  Edit your affiliate links, product images, and funscript resources here.
 * =========================================================================
 */

export type ModuleId = 'scripts' | 'lab' | 'gear' | 'troubleshoot' | 'vip';

export type ScriptTag = 'free' | 'vr' | 'beginner' | 'edging';

export interface ScriptResource {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  tags: ScriptTag[];
  badge: string;
  type: 'script' | 'player' | 'vr' | 'affiliate';
}

export interface GearItem {
  id: string;
  category: 'device' | 'sleeve' | 'lube' | 'mount';
  name: string;
  tag: string;
  summary: string;
  specs: string[];
  rating: number; // out of 5
  priceTier: '$' | '$$' | '$$$';
  buyUrl: string;
  image?: string;
  featured?: boolean;
}

export interface TroubleshootItem {
  id: string;
  code: string;
  category: 'wifi' | 'firmware' | 'sync' | 'motor' | 'safety';
  issue: string;
  quickFix: string;
  steps: string[];
}

export interface ChecklistItem {
  id: string;
  label: string;
  detail: string;
}

export interface LabPreset {
  id: 'warmup' | 'cruise' | 'edging';
  label: string;
  range: number; // 20 - 100
  speed: number; // 10 - 100
  description: string;
}

export const BRAND_CONFIG = {
  appName: 'THE HANDY HUB',
  brand: 'ZANEREVIEWS',
  osVersion: 'ZR-OS 2.6',
  heroImages: [
    { src: '/handy.png', alt: 'The Handy Device', label: 'HARDWARE' },
    { src: '/guide.png', alt: 'The Handy User Guide', label: 'GUIDE' },
    { src: '/lube.png', alt: 'Original Water-Based Lubricant', label: 'ESSENTIAL' },
  ],
};

export const SCRIPT_RESOURCES: ScriptResource[] = [
  {
    id: 'handyfeeling',
    title: 'HANDYFEELING.COM',
    subtitle: 'Official web app, connection key & firmware portal',
    url: 'https://handyfeeling.com', // TODO: replace with affiliate link if available
    tags: ['free', 'beginner'],
    badge: 'OFFICIAL',
    type: 'player',
  },
  {
    id: 'scriptplayer',
    title: 'SCRIPTPLAYER (PC)',
    subtitle: 'Free desktop player for local video + .funscript files',
    url: '#your-link-scriptplayer', // TODO: paste your link
    tags: ['free', 'beginner'],
    badge: 'FREE',
    type: 'player',
  },
  {
    id: 'deovr-vr',
    title: 'DEOVR / HERESPHERE',
    subtitle: 'Best VR headset players with direct Handy Wi-Fi sync',
    url: '#your-link-vr-player', // TODO: paste your link
    tags: ['vr', 'beginner'],
    badge: 'VR SYNC',
    type: 'vr',
  },
  {
    id: 'script-library-1',
    title: 'EROSCRIPTS COMMUNITY',
    subtitle: 'Huge free library of community-made .funscripts',
    url: '#your-link-eroscripts', // TODO: paste your link
    tags: ['free', 'edging'],
    badge: 'COMMUNITY',
    type: 'script',
  },
  {
    id: 'vr-script-hub',
    title: 'VR SCRIPT LIBRARIES',
    subtitle: 'Curated synced VR studios & high-tempo packs',
    url: '#your-link-vr-scripts', // TODO: paste your affiliate link
    tags: ['vr', 'edging'],
    badge: 'AFFILIATE',
    type: 'affiliate',
  },
  {
    id: 'beat-sync-mode',
    title: 'RANDOM & BEAT SYNC',
    subtitle: 'No-video rhythm tools for music & edging sessions',
    url: '#your-link-beatsync', // TODO: paste your link
    tags: ['free', 'edging', 'beginner'],
    badge: 'MODE',
    type: 'script',
  },
];

export const LAB_PRESETS: LabPreset[] = [
  {
    id: 'warmup',
    label: 'WARMUP',
    range: 70,
    speed: 28,
    description: 'Slow full-length glide to ease in comfortably.',
  },
  {
    id: 'cruise',
    label: 'CRUISE',
    range: 85,
    speed: 55,
    description: 'Steady rhythm for synced video or longer sessions.',
  },
  {
    id: 'edging',
    label: 'EDGING',
    range: 45,
    speed: 82,
    description: 'Short, fast pulses alternating with cooldown pauses.',
  },
];

export const GEAR_MATRIX: GearItem[] = [
  {
    id: 'the-handy',
    category: 'device',
    name: 'THE HANDY',
    tag: 'MAIN PICK',
    summary: 'Flagship Wi-Fi automated stroker with tight .funscript sync.',
    specs: ['2.4GHz Wi-Fi', 'USB/Power Adapter', 'Replaceable Strap', 'Open API'],
    rating: 5,
    priceTier: '$$$',
    buyUrl: '#your-affiliate-the-handy', // TODO: paste your affiliate link
    image: '/handy.png',
    featured: true,
  },
  {
    id: 'original-lube',
    category: 'lube',
    name: 'ORIGINAL LUBE',
    tag: 'ESSENTIAL',
    summary: 'Water-based formula engineered specifically for TPE sleeves.',
    specs: ['Water-Based', 'Sleeve-Safe', 'Easy Rinse', 'Non-Sticky'],
    rating: 5,
    priceTier: '$',
    buyUrl: '#your-affiliate-lube', // TODO: paste your affiliate link
    image: '/lube.png',
    featured: true,
  },
  {
    id: 'pro-sleeve-gen2',
    category: 'sleeve',
    name: 'PRO SLEEVE TEXTURE',
    tag: 'UPGRADE',
    summary: 'Noticeably richer texture & grip than the standard stock sleeve.',
    specs: ['Soft TPE', 'Easy Flip-Clean', 'High Texture', 'Snug Fit'],
    rating: 4.8,
    priceTier: '$',
    buyUrl: '#your-affiliate-sleeve-pro', // TODO: paste your affiliate link
  },
  {
    id: 'open-end-sleeve',
    category: 'sleeve',
    name: 'OPEN-END SLEEVE',
    tag: 'EASY CLEAN',
    summary: 'Pass-through design for faster rinsing and full stroke freedom.',
    specs: ['Open Ended', 'Fast Dry', 'Light Suction', 'Great for Travel'],
    rating: 4.5,
    priceTier: '$',
    buyUrl: '#your-affiliate-sleeve-open', // TODO: paste your affiliate link
  },
  {
    id: 'desk-clamp-mount',
    category: 'mount',
    name: 'DESK CLAMP ARM',
    tag: 'HANDS-FREE',
    summary: 'Heavy-duty articulated desk arm for zero-fatigue sessions.',
    specs: ['Steel Clamp', '360° Angle', 'Zero Wobble', 'Desk Ready'],
    rating: 4.9,
    priceTier: '$$',
    buyUrl: '#your-affiliate-mount', // TODO: paste your affiliate link
  },
  {
    id: 'hybrid-lube-alt',
    category: 'lube',
    name: 'LONG-GLIDE WATER LUBE',
    tag: 'ALT PICK',
    summary: 'Thicker water-based gel that stays slick for long edging sets.',
    specs: ['Thick Gel', 'Water-Based', 'Odorless', 'Bottle Pump'],
    rating: 4.6,
    priceTier: '$',
    buyUrl: '#your-affiliate-lube-thick', // TODO: paste your affiliate link
  },
];

export const TROUBLESHOOT_ITEMS: TroubleshootItem[] = [
  {
    id: 'wifi-drop',
    code: 'ERR_WIFI_01',
    category: 'wifi',
    issue: "WI-FI DROPS OR WON'T CONNECT",
    quickFix: 'Switch to a 2.4GHz network — 5GHz is not supported.',
    steps: [
      'Disable 5GHz band-steering temporarily or use a dedicated 2.4GHz SSID.',
      'Hold the power button 5s to enter Bluetooth/Wi-Fi setup mode.',
      'Re-run setup on handyfeeling.com and unplug for 10s to reboot.',
    ],
  },
  {
    id: 'fw-update',
    code: 'SYS_FW_02',
    category: 'firmware',
    issue: 'FIRMWARE UPDATE STUCK',
    quickFix: 'Stay within 2 meters of your router & keep power plugged in.',
    steps: [
      'Do not unplug during blinking LED sequence.',
      'Refresh handyfeeling.com and reconnect via Bluetooth first.',
      'If stuck >5 min, power-cycle once and retry on a strong 2.4GHz signal.',
    ],
  },
  {
    id: 'script-sync',
    code: 'SYNC_OFF_03',
    category: 'sync',
    issue: 'FUNSCRIPT IS OUT OF SYNC',
    quickFix: 'Nudge the Offset slider ±100ms to ±250ms in your player.',
    steps: [
      'In ScriptPlayer or DeoVR, open the Handy offset control.',
      'If motion happens late, use negative offset (e.g. -120ms).',
      'Check Wi-Fi latency: close heavy downloads on the same network.',
    ],
  },
  {
    id: 'motor-strain',
    code: 'HW_MTR_04',
    category: 'motor',
    issue: 'MOTOR STRAINING / STUTTERING',
    quickFix: 'Add more water-based lube and loosen the Velcro strap slightly.',
    steps: [
      'Dry friction causes the biggest motor drag — apply lube inside the sleeve.',
      'Ensure the strap is snug, not crushing the sleeve.',
      'Verify you are using the original power adapter (correct voltage/amps).',
    ],
  },
  {
    id: 'safety-care',
    code: 'SAFE_05',
    category: 'safety',
    issue: 'SLEEVE CARE & MATERIAL SAFETY',
    quickFix: 'Water-based lube only. Wash with mild soap & air dry fully.',
    steps: [
      'Never use silicone-based lube on TPE sleeves (it degrades the surface).',
      'Rinse thoroughly after each session and let dry before storing.',
      'Dust lightly with cornstarch if a sleeve ever feels slightly tacky.',
    ],
  },
];

export const SETUP_CHECKLIST: ChecklistItem[] = [
  { id: 'wifi', label: '2.4GHz Wi-Fi Connected', detail: 'Stable signal & paired via app' },
  { id: 'fw', label: 'Firmware Up To Date', detail: 'Checked on handyfeeling.com' },
  { id: 'key', label: 'Connection Key Saved', detail: 'Keep private in your browser' },
  { id: 'lube', label: 'Water-Based Lube Ready', detail: 'Sleeve warmed & lubed inside' },
  { id: 'script', label: 'Player & .Funscript Loaded', detail: 'ScriptPlayer or DeoVR tested' },
];
