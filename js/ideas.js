// ForgeKit Studio Idea Engine: Depth Tiers, Applications & Games Categories, Subcategories, Brand Palettes & Autonomous Synthesizer.

export const PLATFORM_META = {
  web: {
    id: 'web',
    label: 'Web Application',
    short: 'Web',
    badgeClass: 'badge-blue',
    stacksByDepth: {
      'single-html': 'Single self-contained index.html (inline HTML5 + CSS3 + Vanilla JS)',
      'html-css': 'Static HTML5 + modern CSS Grid/Flex + lightweight Vanilla JS module',
      'mid-range': 'Vite + TypeScript + modular state store + IndexedDB / localStorage',
      'industry': 'TypeScript + Vite/React or SvelteKit + typed store + PWA + Vitest/Playwright'
    },
    stackShort: {
      'single-html': 'Single HTML',
      'html-css': 'HTML+CSS+JS',
      'mid-range': 'Vite+TS+IDB',
      'industry': 'TS+PWA+Tests'
    }
  },
  android: {
    id: 'android',
    label: 'Android Application',
    short: 'Android',
    badgeClass: 'badge-green',
    stacksByDepth: {
      'single-html': 'Single WebView wrapper or minimal Kotlin Activity (1-screen prototype)',
      'html-css': 'Minimal Jetpack Compose Activity + static assets & local state',
      'mid-range': 'Kotlin + Jetpack Compose + Material 3 + Room/DataStore',
      'industry': 'Kotlin + Compose M3 + Hilt DI + Coroutines + Room + Unit/UI Tests'
    },
    stackShort: {
      'single-html': 'Min-Kotlin',
      'html-css': 'Compose-Lite',
      'mid-range': 'Kotlin+M3+Room',
      'industry': 'Kotlin+CleanArch'
    }
  },
  linux: {
    id: 'linux',
    label: 'Linux Native App',
    short: 'Linux',
    badgeClass: 'badge-ink',
    stacksByDepth: {
      'single-html': 'Single Python GTK4/Tkinter script or standalone HTML launched via WebKitGTK',
      'html-css': 'Lightweight Python + WebKitGTK / PyGObject 2-file desktop window',
      'mid-range': 'Python PyGObject (GTK4 + Libadwaita) or Tauri v2 + local SQLite',
      'industry': 'Rust Tauri v2 / GTK4 + XDG storage + DBus tray + packaging + tests'
    },
    stackShort: {
      'single-html': '1-File GTK',
      'html-css': 'PyGTK-Lite',
      'mid-range': 'GTK4+SQLite',
      'industry': 'Rust/GTK4+Pkg'
    }
  }
};

export const BUILD_DEPTHS = {
  'single-html': {
    id: 'single-html',
    label: 'Single-Page HTML',
    short: '1-Page HTML',
    desc: 'One self-contained .html file with inline CSS and JS. Zero install, opens instantly.',
    minBase: 5,
    maxBase: 12,
    featureCount: 3,
    phaseCount: 3,
    fileRule: 'STRICT: Output 1 single self-contained index.html file (inline <style> & <script>). No build tools or external frameworks.'
  },
  'html-css': {
    id: 'html-css',
    label: 'HTML + CSS (+ Light JS)',
    short: 'HTML + CSS',
    desc: 'Clean multi-file static build (index.html, styles.css, app.js) — crisp, readable, lightweight.',
    minBase: 12,
    maxBase: 25,
    featureCount: 4,
    phaseCount: 3,
    fileRule: 'Keep structure minimal: separate semantic HTML, clean CSS variables/responsive styles, and concise vanilla JS. No bundler needed.'
  },
  'mid-range': {
    id: 'mid-range',
    label: 'Mid-Range Application',
    short: 'Mid-Range App',
    desc: 'Modular architecture, real client-side state/persistence, multiple views, and solid UX.',
    minBase: 35,
    maxBase: 75,
    featureCount: 6,
    phaseCount: 4,
    fileRule: 'Use clean modular folders separating state/core logic from UI components, persistent local storage, and responsive polished states.'
  },
  'industry': {
    id: 'industry',
    label: 'Industry-Standard Robust',
    short: 'Industry Robust',
    desc: 'Production architecture: strict types, error boundaries, automated tests, accessibility, security & packaging.',
    minBase: 120,
    maxBase: 280,
    featureCount: 6,
    phaseCount: 5,
    fileRule: 'Production grade: strict typing, schema validation, error recovery, unit + smoke tests, WCAG AA contrast/keyboard nav, offline caching & release build scripts.'
  }
};

export const CATEGORIES = {
  applications: {
    label: 'Applications',
    subcategories: [
      { id: 'productivity', label: 'Productivity & Workspace' },
      { id: 'ai-automation', label: 'AI & Automation' },
      { id: 'developer', label: 'Developer & DevOps' },
      { id: 'finance', label: 'Finance & Analytics' },
      { id: 'media-creative', label: 'Media, Audio & Creative' },
      { id: 'health-focus', label: 'Health, Focus & Habits' },
      { id: 'education', label: 'Education & Knowledge' },
      { id: 'utilities', label: 'Utilities & System Tools' }
    ]
  },
  games: {
    label: 'Games',
    subcategories: [
      { id: 'arcade', label: 'Arcade & Action' },
      { id: 'puzzle', label: 'Puzzle & Logic' },
      { id: 'strategy', label: 'Strategy & Simulation' },
      { id: 'rpg', label: 'RPG & Narrative' },
      { id: 'physics', label: 'Physics & Sandbox' },
      { id: 'multiplayer', label: 'Multiplayer & Party' },
      { id: 'idle', label: 'Idle & Tycoon' },
      { id: 'audio-game', label: 'Rhythm & Audio Game' }
    ]
  }
};

export const MOCKUP_STYLES = {
  editorial: { id: 'editorial', label: 'Editorial Light', file: 'option-1-editorial.png', sub: 'Clean warm SaaS / Notion feel' },
  bento: { id: 'bento', label: 'Modern Bento Grid', file: 'option-2-bento.png', sub: 'Asymmetric bold tile layout' },
  swiss: { id: 'swiss', label: 'Swiss High-Contrast', file: 'option-3-swiss.png', sub: 'Sharp typographic studio grid' },
  immersive: { id: 'immersive', label: 'Immersive / Game HUD', file: 'option-4-immersive.png', sub: 'Live canvas, native or game play' }
};

// Distinct, non-SparkScript brand palettes (bg, surface, accent1, accent2, ink)
export const BRAND_PALETTES = [
  { name: 'Terracotta Editorial', bg: '#FAF7F2', surface: '#FFFFFF', acc1: '#C2410C', acc2: '#1E293B', ink: '#18181B' },
  { name: 'Botanical Sage', bg: '#F4F7F4', surface: '#FFFFFF', acc1: '#15803D', acc2: '#B45309', ink: '#142419' },
  { name: 'Cobalt Enterprise', bg: '#F4F6FA', surface: '#FFFFFF', acc1: '#1D4ED8', acc2: '#0F766E', ink: '#0F172A' },
  { name: 'Sunlit Amber', bg: '#FCF9F2', surface: '#FFFFFF', acc1: '#D97706', acc2: '#7C2D12', ink: '#1C1917' },
  { name: 'Berry Studio', bg: '#FBF5F7', surface: '#FFFFFF', acc1: '#BE185D', acc2: '#3730A3', ink: '#1F1320' },
  { name: 'Signal Crimson', bg: '#F7F7F7', surface: '#FFFFFF', acc1: '#DC2626', acc2: '#171717', ink: '#111111' },
  { name: 'Coastal Slate', bg: '#F2F7F8', surface: '#FFFFFF', acc1: '#0E7490', acc2: '#EA580C', ink: '#0E1F26' },
  { name: 'Arcade Sunset', bg: '#1D1833', surface: '#282147', acc1: '#F59E0B', acc2: '#EC4899', ink: '#FFF8EB' },
  { name: 'Woodland Quest', bg: '#15251E', surface: '#1E352A', acc1: '#84CC16', acc2: '#F59E0B', ink: '#F0FDF4' },
  { name: 'Retro Harbor', bg: '#1B2838', surface: '#24354B', acc1: '#FB7185', acc2: '#FACC15', ink: '#F8FAFC' }
];

// Curated Applications & Games — every item uses its own distinct brand palette!
export const CURATED_LIBRARY = [
  // === APPLICATIONS ===
  {
    name: 'LedgerMint',
    mainCategory: 'applications',
    subCategory: 'finance',
    tagline: 'Calm personal cashflow & freelance invoice cockpit with instant tax-bucket projections.',
    pitch: 'LedgerMint replaces tangled spreadsheets with a crisp, offline-first financial workbench. Drop bank CSVs or log invoices in seconds to see real runway, recurring burn, quarterly tax reserves, and clean client-ready PDF/HTML invoices.',
    whyNow: 'Solo builders and freelancers want fast private finance visibility without handing credentials to bloated cloud subscriptions.',
    hook: 'Safe-to-Spend Gauge: subtracts taxes, upcoming bills, and reserve buffers automatically from your current balance.',
    interaction: 'Quick-Log Command Bar + Monthly Cashflow Waterfall',
    aiCore: 'Deterministic category rules + CSV anomaly detector',
    storage: 'Local IndexedDB / SQLite + JSON backup',
    styleName: 'Botanical Sage',
    palette: ['#F4F7F4', '#FFFFFF', '#15803D', '#B45309', '#142419'],
    visualKind: 'finance',
    features: [
      { title: 'Safe-to-Spend Meter', desc: 'Shows real disposable balance after taxes and scheduled bills.' },
      { title: '1-Click Invoice Builder', desc: 'Generates crisp printable invoices with line items and status tracking.' },
      { title: 'CSV Smart Import', desc: 'Parses bank exports locally and auto-tags recurring subscriptions.' },
      { title: 'Runway Scenario Slider', desc: 'Slide monthly savings or income up/down to project months of runway.' },
      { title: 'Subscription Radar', desc: 'Flags duplicate charges and forgotten monthly renewals.' },
      { title: 'Encrypted Export Vault', desc: 'Exports tax-ready CSV summaries and full encrypted JSON backups.' }
    ],
    modules: ['Transaction Store', 'CSV Parser', 'Tax Calculator', 'Invoice Renderer', 'Runway Engine', 'Backup Vault'],
    screens: ['Overview', 'Invoices', 'Cashflow', 'Subscriptions', 'Settings'],
    metrics: [
      { label: 'Safe to Spend', value: '$4,280', delta: 'After tax reserve' },
      { label: 'Runway', value: '8.4 mo', delta: '+1.2 mo' },
      { label: 'Open Invoices', value: '3', delta: '$2,950 due' },
      { label: 'Subs Tracked', value: '9', delta: '$142/mo' }
    ]
  },
  {
    name: 'NotePress',
    mainCategory: 'applications',
    subCategory: 'productivity',
    tagline: 'Editorial Markdown workspace that turns rough daily notes into polished shareable docs.',
    pitch: 'Write distraction-free in crisp editorial typography. NotePress links related notes silently via bidirectional backlinks, outlines long documents automatically, and exports clean web pages or print-ready briefs in a single click.',
    whyNow: 'Knowledge workers crave calm speed and clean publishing output instead of sluggish nested SaaS databases.',
    hook: 'Instant Editorial Mode: toggle from raw scratchpad to publication-grade magazine layout with one keypress.',
    interaction: 'Split Editor + Quick Backlink Palette',
    aiCore: 'Local full-text indexer + keyword auto-linker',
    storage: 'Local Markdown files / IndexedDB snapshots',
    styleName: 'Terracotta Editorial',
    palette: ['#FAF7F2', '#FFFFFF', '#C2410C', '#1E293B', '#18181B'],
    visualKind: 'editorial',
    features: [
      { title: 'Calm Split Editor', desc: 'Fast Markdown editing with live editorial typography preview.' },
      { title: 'Automatic Backlinks', desc: 'Surfaces connected notes and mentions as you type.' },
      { title: 'Daily Scratchpad', desc: 'Zero-setup today sheet for quick links, tasks, and decisions.' },
      { title: '1-Click Publish HTML', desc: 'Exports any document as a styled standalone HTML handout.' },
      { title: 'Focus Reading Mode', desc: 'Collapses navigation chrome for deep writing and editing.' },
      { title: 'Instant Full-Text Search', desc: 'Keyboard-driven Cmd+K switcher searching titles and body.' }
    ],
    modules: ['Markdown Parser', 'Backlink Graph', 'Search Index', 'Template Engine', 'HTML Exporter', 'Local Store'],
    screens: ['Today', 'Documents', 'Backlinks', 'Templates', 'Publish'],
    metrics: [
      { label: 'Documents', value: '142', delta: '100% local' },
      { label: 'Backlinks', value: '318', delta: 'Auto-mapped' },
      { label: 'Words Today', value: '1,240', delta: 'Goal 1,000' },
      { label: 'Search Time', value: '6ms', delta: 'Instant' }
    ]
  },
  {
    name: 'ReleaseGrid',
    mainCategory: 'applications',
    subCategory: 'developer',
    tagline: 'Visual release-readiness & API contract board for solo developers and lean product teams.',
    pitch: 'Track endpoints, environment diffs, changelog drafts, and pre-launch checklists from one clean architectural console. Catch missing env keys, failing checks, and stale docs before pushing to production.',
    whyNow: 'Shipping fast with AI coders means release discipline and visual verification matter more than ever.',
    hook: 'Go-Live Gate Score: live weighted readiness dial synthesized from tests, env vars, and changelog status.',
    interaction: 'Matrix Checklist + Diff Drawer + Release Preview',
    aiCore: 'Deterministic checklist scorer + changelog formatter',
    storage: 'Local JSON repo spec + Git-friendly export',
    styleName: 'Cobalt Enterprise',
    palette: ['#F4F6FA', '#FFFFFF', '#1D4ED8', '#0F766E', '#0F172A'],
    visualKind: 'workspace',
    features: [
      { title: 'Release Gate Matrix', desc: 'Visual checks across tests, security, performance, and docs.' },
      { title: 'Env Key Diff Audit', desc: 'Compares local, staging, and prod keys without exposing secrets.' },
      { title: 'API Contract Tracker', desc: 'Documents routes, schemas, and breaking-change badges.' },
      { title: 'Changelog Composer', desc: 'Generates crisp user-facing release notes from tagged items.' },
      { title: 'Rollback Runbook', desc: 'Stores copy-ready rollback commands per release version.' },
      { title: 'JSON / Markdown Export', desc: 'Commits cleanly straight into your repo docs folder.' }
    ],
    modules: ['Gate Engine', 'Env Diff', 'Contract Store', 'Changelog Gen', 'Runbook Vault', 'Export CLI'],
    screens: ['Readiness', 'Environments', 'API Map', 'Changelog', 'Runbooks'],
    metrics: [
      { label: 'Gate Score', value: '94%', delta: 'Ready to ship' },
      { label: 'Checks Passed', value: '18/19', delta: '1 warning' },
      { label: 'Endpoints', value: '24', delta: 'All documented' },
      { label: 'Version', value: 'v2.4.0', delta: 'Draft ready' }
    ]
  },
  {
    name: 'BriefPilot',
    mainCategory: 'applications',
    subCategory: 'ai-automation',
    tagline: 'Structured prompt-to-deliverable studio that chains small low-token workflow steps.',
    pitch: 'Stop rewriting giant rambling prompts. BriefPilot breaks research, drafting, critique, and formatting into reusable micro-cards with strict token caps and side-by-side output comparison.',
    whyNow: 'Teams want deterministic, repeatable AI workflows with predictable token budgets.',
    hook: 'Token Budget Meter per Step: visually caps every pipeline stage so prompts never bloat.',
    interaction: 'Step Pipeline Cards + Output Diff Pane',
    aiCore: 'Pipeline runner + template compiler + optional API',
    storage: 'Local workflow JSON library',
    styleName: 'Signal Crimson',
    palette: ['#F7F7F7', '#FFFFFF', '#DC2626', '#171717', '#111111'],
    visualKind: 'workspace',
    features: [
      { title: 'Pipeline Step Cards', desc: 'Chain Extract → Draft → Trim → Format cards cleanly.' },
      { title: 'Per-Step Token Caps', desc: 'Live token count indicators keep AI costs tiny.' },
      { title: 'Reusable Variables', desc: 'Fill {{audience}}, {{tone}}, and {{limit}} once per run.' },
      { title: 'Side-by-Side Diff', desc: 'Compare two prompt versions against the same test input.' },
      { title: 'Template Library', desc: 'Packaged recipes for specs, emails, PR summaries, and bugs.' },
      { title: 'Portable Export', desc: 'Save pipelines as readable JSON or Markdown playbooks.' }
    ],
    modules: ['Template Engine', 'Token Counter', 'Step Runner', 'Diff Viewer', 'Preset Store', 'Exporter'],
    screens: ['Pipelines', 'Run Studio', 'Compare', 'Presets', 'Settings'],
    metrics: [
      { label: 'Avg Tokens', value: '410', delta: '-66% cut' },
      { label: 'Pipelines', value: '14', delta: 'Reusable' },
      { label: 'Run Speed', value: '1.8s', delta: 'Cached' },
      { label: 'Templates', value: '22', delta: 'Ready' }
    ]
  },
  {
    name: 'RitualDay',
    mainCategory: 'applications',
    subCategory: 'health-focus',
    tagline: 'Gentle daily habit rhythm planner with visual streak rings and burnout-safe rest days.',
    pitch: 'Build lasting habits without harsh guilt resets. RitualDay maps morning, afternoon, and evening routines onto a calm visual arc with flexible pause days, mood check-ins, and weekly trend clarity.',
    whyNow: 'People are abandoning punitive streak counters in favor of humane, visually calm wellness trackers.',
    hook: 'Grace-Day Shields: planned recovery days keep momentum intact while accurately logging rest.',
    interaction: 'Tap-to-Complete Rings + Focus Timer + Mood Ribbon',
    aiCore: 'Streak consistency scorer + gentle pacing tips',
    storage: 'Local IndexedDB / Room / SQLite',
    styleName: 'Sunlit Amber',
    palette: ['#FCF9F2', '#FFFFFF', '#D97706', '#7C2D12', '#1C1917'],
    visualKind: 'editorial',
    features: [
      { title: 'Routine Time Arcs', desc: 'Splits habits cleanly into Morning, Deep Work, and Evening.' },
      { title: 'Grace-Day Shield', desc: 'Marks sick or travel days without breaking long-term momentum.' },
      { title: 'Embedded Breath Timer', desc: 'Optional 60-second reset ring between focus sprints.' },
      { title: 'Weekly Mood Ribbon', desc: 'Correlates sleep and habit completion with energy levels.' },
      { title: 'Widget-Ready Summary', desc: 'Glanceable daily card tailored for Android & desktop tray.' },
      { title: 'CSV History Export', desc: 'Keep full ownership of your yearly habit log.' }
    ],
    modules: ['Habit Store', 'Streak Engine', 'Timer Controller', 'Mood Tracker', 'Trend Chart', 'Export Service'],
    screens: ['Today', 'Routines', 'Trends', 'Focus', 'Journal'],
    metrics: [
      { label: 'Daily Arc', value: '5/6', delta: '83% done' },
      { label: 'Consistency', value: '89%', delta: '30-day avg' },
      { label: 'Grace Days', value: '2 left', delta: 'This month' },
      { label: 'Best Rhythm', value: 'Morning', delta: '96% hit' }
    ]
  },
  {
    name: 'CardCraft Study',
    mainCategory: 'applications',
    subCategory: 'education',
    tagline: 'Spaced-repetition study deck builder with visual concept maps and active recall quizzes.',
    pitch: 'Turn textbook notes, code snippets, or vocabulary lists into crisp adaptive flashcard decks. CardCraft schedules reviews using proven SM-2 intervals and shows mastery gaps visually across every topic.',
    whyNow: 'Learners want fast distraction-free study apps that combine flashcards with visual topic overviews.',
    hook: 'Weak-Spot Heatmap: highlights the exact 3 subtopics slowing down exam readiness.',
    interaction: 'Flip Cards + Keyboard Grading + Mastery Map',
    aiCore: 'SM-2 spaced-repetition scheduler + note parser',
    storage: 'Local deck JSON / SQLite',
    styleName: 'Coastal Slate',
    palette: ['#F2F7F8', '#FFFFFF', '#0E7490', '#EA580C', '#0E1F26'],
    visualKind: 'finance',
    features: [
      { title: 'Smart SM-2 Scheduler', desc: 'Shows each card right before you are likely to forget it.' },
      { title: 'Cloze & Code Cards', desc: 'Supports fill-in-the-blank, Q&A, and syntax-styled cards.' },
      { title: 'Topic Mastery Grid', desc: 'Color-codes strong vs shaky chapters at a glance.' },
      { title: 'Quick Paste Import', desc: 'Convert tab-separated or Markdown bullet lists into decks.' },
      { title: 'Timed Quiz Mode', desc: 'Run 10-question mock sprints with instant explanations.' },
      { title: 'Streak & Exam Countdown', desc: 'Paces daily reviews automatically toward your target date.' }
    ],
    modules: ['Deck Store', 'SM-2 Engine', 'Quiz Runner', 'Import Parser', 'Heatmap View', 'Stats Tracker'],
    screens: ['Decks', 'Review', 'Quiz', 'Mastery', 'Import'],
    metrics: [
      { label: 'Due Today', value: '24', delta: '~7 min' },
      { label: 'Mastered', value: '78%', delta: '+6% wk' },
      { label: 'Retention', value: '92%', delta: 'SM-2 active' },
      { label: 'Exam In', value: '18 days', delta: 'On track' }
    ]
  },

  // === GAMES ===
  {
    name: 'Skyline Drift',
    mainCategory: 'games',
    subCategory: 'arcade',
    tagline: 'High-tempo sunset rooftop runner with dash-chain combos, near-miss boosts, and crisp procedural beats.',
    pitch: 'Leap across sunlit neon-lit rooftops, vault through glass billboards, thread narrow laser gates, and chain daring near-miss dashes to keep your multiplier climbing in this endlessly replayable reflex arcade game.',
    whyNow: 'Pick-up-and-play 90-second skill runs feel awesome across browser, Android touch, and Linux desktop keyboard.',
    hook: 'Time-Dilated Near-Miss: grazing a hazard slows time for 0.18s and doubles your combo meter with punchy screen shake.',
    interaction: 'Tap/Space Jump + Swipe/Shift Dash + Combo Timing',
    aiCore: 'Procedural chunk director + dynamic difficulty curve',
    storage: 'Local high-score leaderboard + ghost replay JSON',
    styleName: 'Arcade Sunset',
    palette: ['#1D1833', '#282147', '#F59E0B', '#EC4899', '#FFF8EB'],
    visualKind: 'game',
    features: [
      { title: 'Fluid Jump & Dash Loop', desc: 'Tight coyote time, jump buffering, and snappy air-dash cancel.' },
      { title: 'Near-Miss Bullet Time', desc: 'Graze obstacles for golden sparks, hitstop, and 2× combo fuel.' },
      { title: 'Procedural Rooftop Biomes', desc: 'Transitions from Sunset Docks to Storm Towers seamlessly.' },
      { title: 'Web Audio Synth SFX', desc: 'Crisp procedural jump, coin, shatter, and combo chimes.' },
      { title: 'Ghost Best-Run Replay', desc: 'Race against a translucent silhouette of your personal best.' },
      { title: 'Instant Restart (R)', desc: 'Zero-latency retry keeps players hooked in one more run.' }
    ],
    modules: ['Game Loop', 'Physics Body', 'Chunk Spawner', 'Particle FX', 'Audio Synth', 'Score Vault'],
    screens: ['Title Overlay', 'Live Arena', 'Pause', 'Run Summary', 'Skins'],
    metrics: [
      { label: 'Best Score', value: '48,920', delta: 'Rank S' },
      { label: 'Max Combo', value: 'x14', delta: 'Near-miss' },
      { label: 'Target FPS', value: '60 FPS', delta: 'Fixed step' },
      { label: 'Avg Run', value: '90 sec', delta: 'Instant retry' }
    ]
  },
  {
    name: 'HexLock',
    mainCategory: 'games',
    subCategory: 'puzzle',
    tagline: 'Tactile minimalist hex-tile logic puzzle where rotating mirrors route warm sunbeams into sleeping beacons.',
    pitch: 'Rotate crisp ceramic hex tiles to split, blend, and bend light beams around blockers until every beacon glows simultaneously. Designed with hand-crafted starter levels plus a deterministic daily puzzle generator.',
    whyNow: 'Elegant, zero-stress logic puzzles thrive across mobile commuters and browser break-time players.',
    hook: 'Color-Prism Blending: intersect amber and blue beams to forge emerald light needed for twin-core beacons.',
    interaction: 'Single Tap/Click Rotate + Undo + Hint Glow',
    aiCore: 'Deterministic solver & daily seed level generator',
    storage: 'Local level progress + daily streak log',
    styleName: 'Terracotta Editorial',
    palette: ['#FAF7F2', '#FFFFFF', '#C2410C', '#0E7490', '#18181B'],
    visualKind: 'game',
    features: [
      { title: 'Light-Beam Raytracer', desc: 'Instant real-time beam propagation across hex mirrors and splitters.' },
      { title: 'Color-Mixing Prisms', desc: 'Combine beam colors to unlock advanced multi-core beacons.' },
      { title: 'Hand-Tuned + Daily Levels', desc: '20 curated starter stages plus seeded endless daily puzzles.' },
      { title: 'Zero-Penalty Undo & Reset', desc: 'Relaxed thoughtful flow with optional par-move gold stars.' },
      { title: 'Gentle Audio Harmonics', desc: 'Each beacon lights up with a warm ascending marimba chord.' },
      { title: 'Colorblind Symbol Mode', desc: 'Shape icons paired with colors for universal clarity.' }
    ],
    modules: ['Hex Grid', 'Beam Solver', 'Level Bank', 'Daily Seeder', 'Tween FX', 'Progress Save'],
    screens: ['Level Select', 'Puzzle Board', 'Daily Mode', 'Victory Card', 'Settings'],
    metrics: [
      { label: 'Solved', value: '14/20', delta: '9 gold stars' },
      { label: 'Par Moves', value: '6', delta: 'Current: 4' },
      { label: 'Daily Streak', value: '7 days', delta: 'Active' },
      { label: 'Input Latency', value: '<4ms', delta: 'Snappy' }
    ]
  },
  {
    name: 'TimberReach',
    mainCategory: 'games',
    subCategory: 'strategy',
    tagline: 'Cozy-tactical hex kingdom builder balancing woodland harvests, defense towers, and seasonal storms.',
    pitch: 'Expand a lantern-lit forest settlement tile by tile. Place lumber mills, watchtowers, farms, and bridges before each autumn storm arrives — every tile adjacency boosts yields or fortifies choke points.',
    whyNow: 'Snackable bite-sized strategy games with charming palettes crush bloated 60-hour epics for quick replayability.',
    hook: 'Seasonal Storm Waves: survive 4 escalating seasons per map with smart placement synergies and zero filler micromanagement.',
    interaction: 'Tile Placement Grid + Synergy Preview + Turn Speed',
    aiCore: 'Adjacency economy engine + wave director AI',
    storage: 'Local save slots + map seeds',
    styleName: 'Woodland Quest',
    palette: ['#15251E', '#1E352A', '#84CC16', '#F59E0B', '#F0FDF4'],
    visualKind: 'game',
    features: [
      { title: 'Tile Synergy Bonuses', desc: 'Preview gold/food/defense boosts before dropping each building.' },
      { title: 'Dynamic 4-Season Cycle', desc: 'Spring growth, summer trade, autumn prep, winter storm defense.' },
      { title: 'Smart Wave Pathing', desc: 'Clear enemy trail indicators keep tactical choices readable.' },
      { title: 'Research Perk Cards', desc: 'Pick 1 of 3 kingdom upgrades after each survived season.' },
      { title: 'Procedural Map Seeds', desc: 'Replay fresh rivers, valleys, and mountain passes endlessly.' },
      { title: 'Auto-Save Every Turn', desc: 'Jump out anytime on phone or desktop with zero lost progress.' }
    ],
    modules: ['Tile Map', 'Economy Sim', 'Wave AI', 'Synergy Rules', 'Upgrade Deck', 'Save Manager'],
    screens: ['Title', 'Kingdom Map', 'Build Dock', 'Season Card', 'Summary'],
    metrics: [
      { label: 'Season', value: 'Autumn 3', delta: 'Storm in 4t' },
      { label: 'Population', value: '124', delta: '+18/season' },
      { label: 'Gold Income', value: '+42', delta: 'Synergy x1.4' },
      { label: 'Defenses', value: '6 towers', delta: 'Strong' }
    ]
  },
  {
    name: 'HarborCoin Tycoon',
    mainCategory: 'games',
    subCategory: 'idle',
    tagline: 'Charming miniature island port manager with bustling boats, cargo routes, and satisfying upgrade cascades.',
    pitch: 'Start with a single wooden pier and one leaky tugboat. Automate fishing fleets, upgrade cranes, open spice routes, and watch your sunlit harbor bustle continuously — even generating offline voyages when you return.',
    whyNow: 'Tactile cozy tycoons with visible tiny animations deliver instant joy with minimal rules overhead.',
    hook: 'Live Miniature Diorama: every upgrade visually adds animated cranes, ferries, lighthouses, and gulls to your island.',
    interaction: 'Tap Boats + Upgrade Drawer + Route Multiplier',
    aiCore: 'Balanced exponential economy + offline earnings tick',
    storage: 'Auto-saved localStorage / Room / SQLite',
    styleName: 'Retro Harbor',
    palette: ['#1B2838', '#24354B', '#FB7185', '#FACC15', '#F8FAFC'],
    visualKind: 'game',
    features: [
      { title: 'Animated Living Harbor', desc: 'Boats bob, dock, unload floating coin pops, and sail off smoothly.' },
      { title: 'Satisfying Upgrade Tree', desc: 'Piers, cargo cranes, lighthouses, and express trade routes.' },
      { title: 'Offline Voyage Catch-Up', desc: 'Computes capped idle earnings automatically on return.' },
      { title: 'Fleet Rush Events', desc: 'Bonus golden cargo ships trigger short tap-frenzy rewards.' },
      { title: 'Prestige Lighthouse Reset', desc: 'Rebuild faster with permanent coastal multiplier tokens.' },
      { title: 'Crisp Mute-Safe SFX', desc: 'Gentle water chimes and coin pops toggled with one button.' }
    ],
    modules: ['Economy Loop', 'Boat Renderer', 'Upgrade Tree', 'Offline Calc', 'Event Ticker', 'Persistence'],
    screens: ['Harbor Live', 'Upgrades', 'Trade Routes', 'Prestige', 'Stats'],
    metrics: [
      { label: 'Coins/sec', value: '1,480', delta: 'x2.1 route' },
      { label: 'Active Ships', value: '8', delta: '2 golden' },
      { label: 'Port Level', value: 'Lv. 12', delta: 'Next: Crane' },
      { label: 'Offline Cap', value: '8 hrs', delta: 'Auto-save' }
    ]
  },
  {
    name: 'BounceLab Sandbox',
    mainCategory: 'games',
    subCategory: 'physics',
    tagline: 'Playful 2D contraption sandbox where you draw ramps, springs, portals, and gravity wells to guide marbles home.',
    pitch: 'Sketch lines straight onto the canvas, drop bouncy springs, snap twin portals, and release a shower of colorful marbles. Solve quirky target challenges or build hypnotic Rube Goldberg chain reactions.',
    whyNow: 'Physics toys spark instant curiosity and viral screen-recording moments in under 10 seconds.',
    hook: 'Instant Play/Edit Toggle: press Space to drop marbles, tweak one ramp mid-flight, and watch the whole chain react live.',
    interaction: 'Draw Lines + Drag Gadgets + Physics Sliders',
    aiCore: 'Lightweight deterministic 2D rigid-body/circle solver',
    storage: 'Shareable JSON contraption codes',
    styleName: 'Sunlit Amber',
    palette: ['#FCF9F2', '#FFFFFF', '#D97706', '#1D4ED8', '#1C1917'],
    visualKind: 'game',
    features: [
      { title: 'Sketch-to-Collider', desc: 'Draw solid, ice, or rubber trampoline ramps directly with pointer.' },
      { title: 'Portals & Gravity Wells', desc: 'Bend marble arcs around corners and sling them upward.' },
      { title: 'Challenge + Freeplay Modes', desc: '10 mini-goal levels plus unlimited messy sandbox canvas.' },
      { title: 'Slow-Mo & Gravity Dial', desc: 'Flip gravity sideways or inspect collisions at 0.25× speed.' },
      { title: 'Musical Collision Notes', desc: 'Marbles chime softly on pentatonic scale when hitting ramps.' },
      { title: 'Shareable Blueprints', desc: 'Export/import contraptions via compact JSON text.' }
    ],
    modules: ['Physics Step', 'Line Collider', 'Gadget Tools', 'Goal Checker', 'Chime Audio', 'Level IO'],
    screens: ['Sandbox', 'Tool Dock', 'Challenges', 'Settings', 'Share'],
    metrics: [
      { label: 'Marbles Live', value: '36', delta: '60 FPS' },
      { label: 'Gadgets', value: '7 types', delta: 'Portals+' },
      { label: 'Challenges', value: '10', delta: 'Shareable' },
      { label: 'Gravity', value: '1.0 G', delta: 'Tunable' }
    ]
  },
  {
    name: 'BeatForge Pulse',
    mainCategory: 'games',
    subCategory: 'audio-game',
    tagline: 'Minimalist rhythm-dodge lane game synced to real procedural synth grooves you can remix live.',
    pitch: 'Tap lanes in sync with crisp pulsing chords and dodge incoming bass walls. Every hit unlocks a richer melodic layer — miss too many notes and the track strips back to bare kick drums until you lock back in.',
    whyNow: 'Dynamic reactive audio gives huge emotional payoff in tiny lightweight builds with zero MP3 bloat.',
    hook: 'Adaptive Layered Soundtrack: your combo streak literally adds synth pads, hi-hats, and lead arpeggios live.',
    interaction: '4-Lane Tap/Keys (D F J K) + Beat Timing Ring',
    aiCore: 'Lookahead Web Audio scheduler + procedural beat chart',
    storage: 'Local high scores & unlocked track seeds',
    styleName: 'Berry Studio',
    palette: ['#FBF5F7', '#FFFFFF', '#BE185D', '#3730A3', '#1F1320'],
    visualKind: 'game',
    features: [
      { title: 'Tight Audio Scheduler', desc: 'Sample-accurate Web Audio timing with configurable offset.' },
      { title: 'Reactive Music Layers', desc: 'Hits layer chords & percussion seamlessly in real time.' },
      { title: 'Clear Hit Judgments', desc: 'Perfect, Great, Good, Miss with crisp color bursts.' },
      { title: '3 Built-In Synth Tracks', desc: 'Chill 96 BPM, Arcade 124 BPM, and Turbo 145 BPM.' },
      { title: 'Touch + Keyboard Ready', desc: 'Works effortlessly with D/F/J/K or full-width phone lanes.' },
      { title: 'Accuracy Breakdown', desc: 'Post-song timing histogram showing early vs late drift.' }
    ],
    modules: ['Audio Clock', 'Track Synth', 'Note Spawner', 'Hit Judge', 'FX Layer', 'Score Store'],
    screens: ['Song Select', 'Rhythm Stage', 'Calibration', 'Results', 'Records'],
    metrics: [
      { label: 'Accuracy', value: '96.4%', delta: 'Grade A+' },
      { label: 'Tempo', value: '124 BPM', delta: 'Locked' },
      { label: 'Streak', value: '82 notes', delta: '4 layers' },
      { label: 'Audio Size', value: '0 KB', delta: 'Procedural' }
    ]
  }
];

const APP_PREFIXES = ['Clear', 'Field', 'Beacon', 'Harbor', 'Craft', 'North', 'Atlas', 'Mint', 'Frame', 'Metric', 'Docket', 'Civic'];
const APP_SUFFIXES = ['Desk', 'Studio', 'Kit', 'Ledger', 'Board', 'Flow', 'Notes', 'Works', 'Pilot', 'Grid', 'Track', 'Space'];
const GAME_PREFIXES = ['Amber', 'Cinder', 'Pebble', 'Cloud', 'Moss', 'Comet', 'Bramble', 'Iron', 'Maple', 'Lantern', 'Pocket', 'Drift'];
const GAME_SUFFIXES = ['Quest', 'Dash', 'Isles', 'Blocks', 'Shift', 'Keep', 'Run', 'Forge', 'Garden', 'Arena', 'Flip', 'Echo'];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function titleCase(str) {
  return (str || '').replace(/\b\w/g, (c) => c.toUpperCase()).trim();
}

export function remixPalette(currentName = '') {
  const choices = BRAND_PALETTES.filter((p) => p.name !== currentName);
  const pal = pick(choices);
  return { styleName: pal.name, palette: [pal.bg, pal.surface, pal.acc1, pal.acc2, pal.ink] };
}

export function estimateBuildTime(depthId, platformCount, mainCategory) {
  const tier = BUILD_DEPTHS[depthId] || BUILD_DEPTHS['mid-range'];
  const pfMult = platformCount === 1 ? 1 : platformCount === 2 ? 1.55 : 2.1;
  const catMult = mainCategory === 'games' ? 1.2 : 1.0;

  const minMins = Math.round((tier.minBase * pfMult * catMult) / 5) * 5 || tier.minBase;
  const maxMins = Math.round((tier.maxBase * pfMult * catMult) / 5) * 5 || tier.maxBase;

  function fmt(m) {
    if (m < 60) return `${m}m`;
    const hrs = (m / 60).toFixed(m % 60 === 0 ? 0 : 1);
    return `${hrs}h`;
  }

  const label = minMins < 60 && maxMins <= 90
    ? `~${minMins}–${maxMins} min`
    : `~${fmt(minMins)}–${fmt(maxMins)}`;

  return { minMins, maxMins, label };
}

export function getSubCategoryLabel(mainCat, subCatId) {
  const list = CATEGORIES[mainCat]?.subcategories || [];
  return list.find((s) => s.id === subCatId)?.label || 'General';
}

// === SEED INTENT CLASSIFIER (Offline AI understanding for custom seeds) ===
const SEED_KEYWORDS = {
  games: {
    arcade: ['shooter', 'space', 'arcade', 'runner', 'dodge', 'platformer', 'jump', 'fighter', 'combat', 'zombie', 'laser', 'boss', 'brick', 'breakout', 'snake', 'pong', 'flappy', 'asteroid', 'bullet', 'action', 'roguelike', 'racing', 'drift', 'kart', 'car'],
    puzzle: ['puzzle', 'match', 'tetris', 'sudoku', 'chess', 'checkers', 'crossword', 'wordle', 'maze', 'tile', 'logic', 'brain', 'riddle', 'minesweeper', 'connect', 'merge', 'hex', 'sokoban', 'block', 'cipher', 'memory', 'flip'],
    strategy: ['strategy', 'tower defense', 'defense', 'rts', 'turn-based', 'tactical', 'kingdom', 'empire', 'colony', 'civ', 'city builder', 'deckbuilder', 'cards', 'war', 'fleet', 'territory', 'hex', 'settlement', 'commander'],
    rpg: ['rpg', 'dungeon', 'adventure', 'story', 'quest', 'fantasy', 'dragon', 'hero', 'knight', 'wizard', 'narrative', 'visual novel', 'text adventure', 'mystery', 'detective', 'loot', 'crafting', 'survival', 'island'],
    physics: ['physics', 'sandbox', 'marble', 'bounce', 'ragdoll', 'gravity', 'portal', 'ramp', 'catapult', 'slingshot', 'bridge', 'contraption', 'fluid', 'particle', 'golf', 'pinball', 'bowling', 'pool'],
    multiplayer: ['multiplayer', 'party', 'coop', 'co-op', 'trivia', 'quiz game', 'versus', 'pvp', 'two player', '2 player', 'board game', 'mafia', 'drawing game', 'charades', 'bingo', 'ludo', 'tournament'],
    idle: ['tycoon', 'idle', 'clicker', 'incremental', 'bakery', 'cafe', 'coffee shop', 'restaurant', 'farm', 'farming', 'shop', 'store', 'harbor', 'port', 'zoo', 'aquarium', 'mining', 'factory', 'manager', 'business game', 'cozy', 'sim'],
    'audio-game': ['rhythm', 'beat', 'music game', 'tempo', 'dance', 'piano tile', 'melody', 'drum', 'dj game', 'synth game', 'guitar', 'song']
  },
  applications: {
    finance: ['invoice', 'budget', 'expense', 'finance', 'money', 'tax', 'accounting', 'ledger', 'payroll', 'billing', 'receipt', 'stock', 'crypto', 'portfolio', 'savings', 'loan', 'emi', 'salary', 'bank', 'cashflow', 'currency', 'split bill'],
    'health-focus': ['habit', 'focus', 'pomodoro', 'meditation', 'breath', 'workout', 'gym', 'fitness', 'yoga', 'water', 'sleep', 'calorie', 'meal', 'diet', 'nutrition', 'mood', 'wellness', 'stretch', 'fasting', 'journal', 'routine', 'step'],
    productivity: ['todo', 'task', 'note', 'notes', 'calendar', 'planner', 'schedule', 'kanban', 'board', 'project', 'reminder', 'bookmark', 'reading list', 'resume', 'cv', 'email', 'meeting', 'checklist', 'goal', 'wiki', 'docs', 'crm', 'walking', 'pet', 'grocery', 'shopping', 'recipe', 'travel', 'itinerary', 'trip', 'wedding', 'event'],
    developer: ['api', 'regex', 'json', 'yaml', 'sql', 'git', 'github', 'docker', 'kubernetes', 'linux', 'cli', 'terminal', 'shell', 'code', 'diff', 'log', 'debug', 'webhook', 'cron', 'markdown', 'color picker', 'css', 'svg', 'http', 'jwt', 'base64', 'hash', 'devops', 'deploy'],
    'ai-automation': ['ai', 'agent', 'prompt', 'llm', 'chatbot', 'summarize', 'summarizer', 'translator', 'translate', 'ocr', 'voice', 'transcribe', 'transcript', 'pdf', 'extract', 'classifier', 'automation', 'workflow', 'scraper', 'assistant', 'copilot', 'bot', 'script'],
    'media-creative': ['photo', 'image', 'video', 'audio', 'music', 'synth', 'podcast', 'draw', 'paint', 'sketch', 'whiteboard', 'design', 'palette', 'font', 'meme', 'collage', 'gif', 'thumbnail', 'poster', 'animation', 'pixel art', 'sprite', 'camera', 'recorder', 'editor', 'mixer'],
    education: ['study', 'flashcard', 'quiz', 'learn', 'language', 'math', 'physics tutor', 'exam', 'course', 'vocab', 'vocabulary', 'typing', 'spelling', 'geography', 'history', 'science', 'cheat sheet', 'grade', 'gpa', 'school', 'homework', 'kid', 'kids'],
    utilities: ['calculator', 'converter', 'unit', 'timer', 'stopwatch', 'alarm', 'clock', 'world clock', 'weather', 'password', 'qr', 'barcode', 'clipboard', 'compressor', 'zip', 'file', 'renamer', 'monitor', 'battery', 'network', 'speed test', 'calculator', 'random', 'dice']
  }
};

const STOP_WORDS = new Set(['a', 'an', 'the', 'for', 'with', 'and', 'or', 'to', 'of', 'in', 'on', 'by', 'my', 'new', 'build', 'make', 'create', 'app', 'application', 'web', 'android', 'linux', 'simple', 'cool', 'cozy', 'modern', 'smart', 'mini', 'little', 'super', 'ultra', 'best', 'good', 'free', 'custom', 'that', 'this', 'using', 'based']);

function scoreSeedKeywords(text, keywords) {
  let score = 0;
  for (const kw of keywords) {
    if (kw.includes(' ')) {
      if (text.includes(kw)) score += 3.2;
    } else {
      const re = new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(s|es|ing|er)?\\b`, 'i');
      if (re.test(text)) score += 2;
      else if (text.includes(kw) && kw.length >= 4) score += 0.9;
    }
  }
  return score;
}

export function analyzeSeed(seed, forcedMain = 'autonomous', forcedSub = '') {
  const clean = (seed || '').trim();
  if (!clean) return null;
  const lower = clean.toLowerCase();

  const gameWordBias = /\b(game|play|playable|arcade|tycoon|shooter|rpg|puzzle|platformer|simulator|sim|multiplayer|boss|level|score|highscore|co-op|sandbox|roguelike|clicker|idle|racing|chess|sudoku|trivia|dungeon|zombie|space)\b/i.test(lower) ? 2.5 : 0;
  const appWordBias = /\b(tracker|generator|manager|planner|dashboard|editor|builder|converter|calculator|organizer|scheduler|invoice|budget|habit|note|notes|timer|reader|analyzer|monitor|tool|utility|viewer|recorder|board|crm|wallet|scanner)\b/i.test(lower) ? 2.5 : 0;

  let bestGameSub = 'arcade', bestGameScore = 0;
  for (const [sub, kws] of Object.entries(SEED_KEYWORDS.games)) {
    const sc = scoreSeedKeywords(lower, kws);
    if (sc > bestGameScore) { bestGameScore = sc; bestGameSub = sub; }
  }

  let bestAppSub = 'productivity', bestAppScore = 0;
  for (const [sub, kws] of Object.entries(SEED_KEYWORDS.applications)) {
    const sc = scoreSeedKeywords(lower, kws);
    if (sc > bestAppScore) { bestAppScore = sc; bestAppSub = sub; }
  }

  let mainCategory = forcedMain;
  if (mainCategory === 'autonomous') {
    const totalGame = bestGameScore + gameWordBias;
    const totalApp = bestAppScore + appWordBias;
    mainCategory = totalGame > totalApp ? 'games' : 'applications';
  }

  const subCategory = forcedSub
    ? forcedSub
    : mainCategory === 'games'
      ? bestGameSub
      : bestAppSub;

  const isGame = mainCategory === 'games';
  const confidence = (isGame ? bestGameScore + gameWordBias : bestAppScore + appWordBias) > 0 ? 'high' : 'custom';

  return {
    seed: clean,
    mainCategory,
    subCategory,
    subLabel: getSubCategoryLabel(mainCategory, subCategory),
    confidence
  };
}

function buildBrandNameFromSeed(cleanSeed, isGame) {
  const words = cleanSeed
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  const meaningful = words.filter((w) => !STOP_WORDS.has(w.toLowerCase()));
  const chosen = (meaningful.length >= 2 ? meaningful : words).slice(0, 2);
  if (chosen.length >= 2) {
    return chosen.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('');
  }
  const single = chosen[0] ? chosen[0].charAt(0).toUpperCase() + chosen[0].slice(1).toLowerCase() : (isGame ? 'Spark' : 'Clear');
  return `${single}${pick(isGame ? GAME_SUFFIXES : APP_SUFFIXES)}`;
}

function getSubcatBlueprint(mainCategory, subCategory, topic) {
  const cap = titleCase(topic);
  const table = {
    games: {
      arcade: {
        hook: `Reflex Combo Loop: tight controls and escalating waves tailored to ${topic} reward daring chains and near-misses.`,
        interaction: 'Move/Aim (WASD/Arrows or Touch) + Action/Fire (Space/Tap) + Dash',
        modules: ['Game Loop', 'Player Controller', 'Wave Spawner', 'Collision & HitFX', 'Audio Synth', 'Score Vault'],
        screens: ['Title Screen', 'Live Arena', 'Pause', 'Game Over', 'High Scores'],
        features: [
          { title: `${cap} Core Loop`, desc: `Immediate, high-responsiveness gameplay built directly around ${topic}.` },
          { title: 'Escalating Waves & Hazards', desc: `Progressive enemy/obstacle patterns that ramp challenge smoothly for ${topic}.` },
          { title: 'Power-Ups & Combo Multipliers', desc: 'Collectible boosts, rapid chains, and hitstop feedback on big moments.' },
          { title: 'Procedural SFX & Particles', desc: 'Crisp Web Audio chimes/impacts (with mute toggle) and burst particles.' },
          { title: 'Instant Retry & Best Score', desc: 'Zero-latency restart (R) plus localStorage leaderboard tracking.' },
          { title: 'Touch + Keyboard Controls', desc: 'Playable effortlessly across desktop keys and mobile touch controls.' }
        ],
        metrics: [
          { label: 'Target FPS', value: '60 FPS', delta: 'Fixed step' },
          { label: 'High Score', value: '24,800', delta: 'Saved local' },
          { label: 'Wave Peak', value: 'Wave 12', delta: 'Escalating' },
          { label: 'Retry Time', value: '0.1s', delta: 'Instant' }
        ]
      },
      idle: {
        hook: `Living Progress Loop: every upgrade in ${topic} visibly expands the world, income rate, and automated workers.`,
        interaction: 'Tap/Click Produce + Upgrade Shop + Milestone Prestige',
        modules: ['Economy Engine', 'Upgrade Tree', 'Automation Loop', 'Offline Calculator', 'Event Spawner', 'Save Store'],
        screens: ['Live Shop / World', 'Upgrades', 'Staff / Auto', 'Achievements', 'Stats'],
        features: [
          { title: `${cap} Production Loop`, desc: `Satisfying tactile tapping/serving loop themed tightly to ${topic}.` },
          { title: 'Tiered Upgrade Shop', desc: 'Unlock stations, recipes, multipliers, and automation helpers with clear ROI.' },
          { title: 'Customer / Order Rush Events', desc: 'Bonus timed rushes and VIP requests spark exciting active play spikes.' },
          { title: 'Offline Progress Catch-Up', desc: 'Calculates capped idle earnings accurately whenever the player returns.' },
          { title: 'Prestige / Expansion Reset', desc: 'Restart at higher multiplier tier with permanent unlocks and visual upgrades.' },
          { title: 'Auto-Save & Stats Ledger', desc: 'Persists balance, unlocks, and lifetime earnings cleanly in local storage.' }
        ],
        metrics: [
          { label: 'Earnings/sec', value: '420/s', delta: 'Auto active' },
          { label: 'Upgrades', value: '12/24', delta: 'Next ready' },
          { label: 'Offline Cap', value: '8 hrs', delta: 'Auto-saved' },
          { label: 'Multiplier', value: 'x2.4', delta: 'Expansion' }
        ]
      },
      puzzle: {
        hook: `Aha-Moment Mechanics: handcrafted and seeded puzzles for ${topic} with zero-penalty undo and par-move stars.`,
        interaction: 'Click/Tap Tile Action + Undo + Hint Highlight',
        modules: ['Puzzle Grid', 'Move Validator', 'Level Generator', 'Undo Stack', 'Star Scorer', 'Progress Store'],
        screens: ['Level Select', 'Puzzle Board', 'Daily Seed', 'Solved Card', 'Settings'],
        features: [
          { title: `${cap} Core Puzzle Rule`, desc: `Clear, learn-by-playing board logic centered directly on ${topic}.` },
          { title: 'Curated + Daily Puzzles', desc: 'Progressive starter stages plus deterministic seeded daily challenges.' },
          { title: 'Instant Undo & Reset', desc: 'Relaxed zero-frustration iteration with par-move star ratings.' },
          { title: 'Smart Hint Pulse', desc: 'Highlights one valid next step gently without spoiling the whole solution.' },
          { title: 'Crisp Move Animations', desc: 'Smooth spring snaps, match bursts, and optional subtle chime SFX.' },
          { title: 'Progress & Streak Save', desc: 'Saves solved stars, best move counts, and daily streak locally.' }
        ],
        metrics: [
          { label: 'Levels', value: '20+', delta: 'Plus daily' },
          { label: 'Par Moves', value: '6', delta: 'Star rating' },
          { label: 'Daily Streak', value: '5 days', delta: 'Local save' },
          { label: 'Input Feel', value: '<4ms', delta: 'Snappy' }
        ]
      },
      strategy: {
        hook: `Smart Tradeoffs: every placement or turn choice in ${topic} creates visible synergy bonuses or defense risks.`,
        interaction: 'Grid Select/Place + Synergy Preview + Turn/Wave Trigger',
        modules: ['Map / Grid Sim', 'Resource Economy', 'AI / Wave Director', 'Synergy Rules', 'Perk Cards', 'Save Slots'],
        screens: ['World Map', 'Build / Action Bar', 'Wave Preview', 'Perks', 'Summary'],
        features: [
          { title: `${cap} Tactical Board`, desc: `Readable grid/map layout and unit/building placement built around ${topic}.` },
          { title: 'Synergy & Adjacency Preview', desc: 'Shows yield or defense bonuses clearly before committing a move.' },
          { title: 'Escalating Waves / AI Turns', desc: 'Telegraphed enemy paths or rival moves reward smart planning.' },
          { title: 'Upgrade / Perk Selection', desc: 'Pick 1 of 3 tactical boosts between rounds for strong replay value.' },
          { title: 'Seeded Replay Maps', desc: 'Generate fresh balanced layouts from shareable seed codes.' },
          { title: 'Turn Auto-Save', desc: 'Pick up mid-campaign cleanly after reload.' }
        ],
        metrics: [
          { label: 'Round / Wave', value: 'Turn 6', delta: 'Escalating' },
          { label: 'Resources', value: '3 types', delta: 'Balanced' },
          { label: 'Synergy', value: 'x1.5', delta: 'Active bonus' },
          { label: 'Map Seeds', value: 'Endless', delta: 'Replayable' }
        ]
      },
      rpg: {
        hook: `Choice-Driven Progression: explore, gear up, and shape outcomes inside a bite-sized ${topic} world.`,
        interaction: 'Explore/Choice Cards + Inventory + Turn/Action Combat',
        modules: ['Scene Engine', 'Character Stats', 'Inventory & Loot', 'Quest Tracker', 'Dialogue / Events', 'Save Slots'],
        screens: ['Camp / Hub', 'World / Quests', 'Character', 'Inventory', 'Journal'],
        features: [
          { title: `${cap} World & Quests`, desc: `Compact, richly themed quest chain and locations crafted for ${topic}.` },
          { title: 'Level-Up & Gear System', desc: 'XP, stat choices, loot drops, and meaningful equipment swaps.' },
          { title: 'Tactical Encounters', desc: 'Snappy turn-based or active skirmishes with clear risk-reward skills.' },
          { title: 'Branching Decisions', desc: 'Meaningful choices alter rewards, allies, or story endings.' },
          { title: 'Quest Log & Mini-Map', desc: 'Always know the next objective with zero aimless wandering.' },
          { title: 'Multiple Local Saves', desc: 'Auto-save checkpoints plus manual slot export/import.' }
        ],
        metrics: [
          { label: 'Hero Level', value: 'Lv. 5', delta: '+2 skill pts' },
          { label: 'Quests', value: '8 main', delta: 'Branching' },
          { label: 'Gear Slots', value: '4 slots', delta: 'Loot drops' },
          { label: 'Saves', value: 'Local', delta: 'Auto-checkpt' }
        ]
      },
      physics: {
        hook: `Playful Chain Reactions: tweak props live in ${topic} and watch deterministic physics react in real time.`,
        interaction: 'Draw / Place Gadgets + Play/Pause Sim + Gravity Dial',
        modules: ['Physics Solver', 'Collider Tools', 'Object Palette', 'Goal Evaluator', 'Audio Chimes', 'Blueprint IO'],
        screens: ['Sandbox Canvas', 'Gadget Dock', 'Challenges', 'Controls', 'Share'],
        features: [
          { title: `${cap} Physics Engine`, desc: `Smooth 2D rigid-body/circle simulation tailored to ${topic}.` },
          { title: 'Interactive Build Tools', desc: 'Drop, rotate, or sketch ramps, springs, bumpers, and forces.' },
          { title: 'Instant Play / Edit Toggle', desc: 'Switch seamlessly between designing and running simulations.' },
          { title: 'Challenges + Freeplay', desc: 'Goal-based puzzles alongside an unlimited experimental sandbox.' },
          { title: 'Time-Scale & Gravity Controls', desc: 'Slow-mo inspection (0.25×) and live physics parameter sliders.' },
          { title: 'Shareable Scene JSON', desc: 'Save and reload favorite contraptions cleanly.' }
        ],
        metrics: [
          { label: 'Sim Rate', value: '60 Hz', delta: 'Stable step' },
          { label: 'Objects', value: '40+', delta: 'Smooth' },
          { label: 'Modes', value: '2 modes', delta: 'Goal+Free' },
          { label: 'Saves', value: 'JSON', delta: 'Portable' }
        ]
      },
      multiplayer: {
        hook: `Instant Couch/Room Fun: zero-signup ${topic} rounds designed for fast laughs and rematch loops.`,
        interaction: 'Turn Pass / Quick Buzz + Live Scoreboard + Round Timer',
        modules: ['Room / Turn State', 'Prompt / Rule Deck', 'Round Timer', 'Scoreboard', 'Sound Cues', 'History Log'],
        screens: ['Lobby / Setup', 'Active Round', 'Reveal', 'Leaderboard', 'Rules'],
        features: [
          { title: `${cap} Round Flow`, desc: `Fast 60–90 second party rounds built specifically for ${topic}.` },
          { title: 'Pass-and-Play / Bot Support', desc: 'Play locally with friends or against smart AI opponents immediately.' },
          { title: 'Live Scoreboard & Streaks', desc: 'Clear animated rankings, tie-breakers, and celebratory round recaps.' },
          { title: 'Custom Player Roster', desc: 'Add player names, avatars/colors, and difficulty presets fast.' },
          { title: 'Round Timer & Buzz SFX', desc: 'Crisp countdown cues heighten tension without clutter.' },
          { title: 'Instant Rematch Mode', desc: 'One button kicks off fresh questions/boards with kept players.' }
        ],
        metrics: [
          { label: 'Players', value: '1–8', delta: 'Pass & bots' },
          { label: 'Round Time', value: '60s', delta: 'Fast paced' },
          { label: 'Deck Size', value: '50+', delta: 'Replayable' },
          { label: 'Setup', value: '5 sec', delta: 'No login' }
        ]
      },
      'audio-game': {
        hook: `Synced Audio-Visual Flow: hitting notes in ${topic} dynamically builds up the live musical track.`,
        interaction: 'Lane Tap / Keys (D F J K) + Beat Timing Ring',
        modules: ['Audio Clock', 'Synth Tracks', 'Note Chart', 'Timing Judge', 'Visual Pulse', 'Records Store'],
        screens: ['Track Select', 'Play Stage', 'Calibration', 'Results', 'Records'],
        features: [
          { title: `${cap} Beat Sync Engine`, desc: `Sample-accurate Web Audio timing loop themed to ${topic}.` },
          { title: 'Layered Dynamic Music', desc: 'Combos activate extra synth/percussion layers live.' },
          { title: 'Hit Accuracy Grading', desc: 'Perfect / Great / Good / Miss popups with early/late feedback.' },
          { title: 'Multiple Tempo Presets', desc: 'Chill, Standard, and Turbo speed charts right out of the box.' },
          { title: 'Audio Offset Calibration', desc: 'Quick slider ensures tight sync across speakers and headphones.' },
          { title: 'Local Best Ranks', desc: 'Saves S/A/B grades, accuracy %, and max streaks.' }
        ],
        metrics: [
          { label: 'BPM Range', value: '96–145', delta: '3 charts' },
          { label: 'Latency', value: 'Calibrated', delta: 'Lookahead' },
          { label: 'Audio Size', value: '0 KB', delta: 'Procedural' },
          { label: 'Grades', value: 'S / A / B', delta: 'Saved local' }
        ]
      }
    },
    applications: {
      finance: {
        hook: `Instant Number Clarity: see exact totals, reserves, and trends for ${topic} in one glance.`,
        interaction: 'Fast Entry Form + Live Calculation Table + Export PDF/CSV',
        modules: ['Entry Store', 'Calc Engine', 'Filter & Search', 'Chart Summary', 'Export Service', 'Backup Vault'],
        screens: ['Summary', 'Entries', 'Reports', 'Templates', 'Settings'],
        features: [
          { title: `${cap} Entry & Line Items`, desc: `Fast structured creation, editing, and automatic totals tailored to ${topic}.` },
          { title: 'Live Totals & Breakdown', desc: 'Real-time subtotals, taxes/categories, balances, and trend charts.' },
          { title: 'Search, Filter & Status Tags', desc: 'Filter by date, status (paid/pending/draft), or category instantly.' },
          { title: 'CSV / Printable Export', desc: 'Generate clean client-ready printable view (PDF via print) or CSV download.' },
          { title: 'Recurring / Template Presets', desc: 'Save reusable templates to create repeat items in one click.' },
          { title: 'Private Local Persistence', desc: 'Saves everything locally with JSON backup/restore.' }
        ],
        metrics: [
          { label: 'Calculation', value: 'Real-time', delta: 'Zero errors' },
          { label: 'Privacy', value: '100% Local', delta: 'No cloud req' },
          { label: 'Exports', value: 'PDF / CSV', delta: 'Print-ready' },
          { label: 'Templates', value: 'Saved', delta: '1-click reuse' }
        ]
      },
      'health-focus': {
        hook: `Zero-Guilt Consistency: gentle pacing and visual momentum rings designed for ${topic}.`,
        interaction: '1-Tap Check-In + Timer/Goal Ring + Weekly Trend View',
        modules: ['Tracker Store', 'Streak Engine', 'Timer Controller', 'Trend Charts', 'Reminders UI', 'Export Vault'],
        screens: ['Today', 'Progress', 'Timer', 'History', 'Settings'],
        features: [
          { title: `${cap} Daily Check-In`, desc: `Effortless one-tap logging and goal tracking crafted for ${topic}.` },
          { title: 'Visual Streak & Grace Days', desc: 'Tracks momentum clearly with optional rest/pause days so streaks feel humane.' },
          { title: 'Focus / Session Timer', desc: 'Built-in countdown ring with gentle chime and session logging.' },
          { title: 'Weekly & Monthly Insights', desc: 'Clean charts reveal best days, averages, and consistency trends.' },
          { title: 'Custom Goals & Targets', desc: 'Adjust daily targets, units, and quick presets anytime.' },
          { title: 'Offline History & CSV Export', desc: 'Full local ownership of logs with portable CSV/JSON export.' }
        ],
        metrics: [
          { label: 'Daily Goal', value: 'Visual Ring', delta: '1-tap log' },
          { label: 'Consistency', value: '30d Trend', delta: 'Humane streaks' },
          { label: 'Check-In', value: '<2 sec', delta: 'Frictionless' },
          { label: 'Storage', value: 'Local DB', delta: 'Private' }
        ]
      },
      productivity: {
        hook: `One-Screen Flow: capture, prioritize, and complete ${topic} work without cluttered menus.`,
        interaction: 'Quick-Add Bar + Status Board/List + Cmd+K Search',
        modules: ['Item Store', 'Filter Engine', 'Layout Views', 'Quick Capture', 'Search Index', 'Exporter'],
        screens: ['Today / Active', 'All Items', 'Board / Plan', 'Archive', 'Settings'],
        features: [
          { title: `${cap} Quick Capture`, desc: `Frictionless keyboard-first add/edit flow tailored directly to ${topic}.` },
          { title: 'Flexible Status & Priority Views', desc: 'Switch smoothly between focused list view and visual status columns.' },
          { title: 'Smart Filters & Live Search', desc: 'Filter by tag, due date, or priority in milliseconds.' },
          { title: 'Templates & Quick Actions', desc: 'Duplicate common checklists/records and bulk-complete items.' },
          { title: 'Instant Local Persistence', desc: 'Changes auto-save offline immediately with undo toast support.' },
          { title: 'Clean Export / Print Brief', desc: 'Download structured JSON, Markdown, or printable HTML view.' }
        ],
        metrics: [
          { label: 'Capture', value: '<2 sec', delta: 'Keyboard UX' },
          { label: 'Search', value: 'Instant', delta: 'Client-side' },
          { label: 'Sync Mode', value: 'Local-first', delta: 'Backup ready' },
          { label: 'Exports', value: 'MD / JSON', delta: 'Portable' }
        ]
      },
      developer: {
        hook: `Zero-Guesswork Output: paste raw input for ${topic} and inspect validated, copy-ready output live.`,
        interaction: 'Split Input/Output Pane + Live Validation + 1-Click Copy',
        modules: ['Parser / Core', 'Validator', 'Formatter', 'Preset Store', 'Diff / Preview', 'History Log'],
        screens: ['Workbench', 'Presets', 'History', 'Docs / Cheat', 'Settings'],
        features: [
          { title: `${cap} Live Processor`, desc: `Deterministic, real-time transform/inspection engine built for ${topic}.` },
          { title: 'Clear Error & Edge Highlighting', desc: 'Pinpoints exact line/token issues with plain-English fixes.' },
          { title: 'Side-by-Side Diff & Preview', desc: 'Compare input vs transformed output with crisp monospace formatting.' },
          { title: 'Saved Snippets & Presets', desc: 'Keep favorite configs, test payloads, and quick templates locally.' },
          { title: 'Keyboard-Driven Copy/Export', desc: 'One-click copy raw output, minified output, or snippet file.' },
          { title: '100% Client-Side Privacy', desc: 'Never uploads sensitive code, keys, or logs to remote servers.' }
        ],
        metrics: [
          { label: 'Latency', value: '<10ms', delta: 'In-browser' },
          { label: 'Security', value: 'Zero Upload', delta: 'Offline safe' },
          { label: 'Presets', value: 'Local Vault', delta: 'Reusable' },
          { label: 'Output', value: '1-Click Copy', delta: 'Validated' }
        ]
      },
      'ai-automation': {
        hook: `Token-Lean Pipeline: compress, structure, and automate ${topic} locally before calling any LLM.`,
        interaction: 'Input Drop/Paste + Step Pipeline + Structured Output Card',
        modules: ['Input Cleaner', 'Rule / AI Engine', 'Prompt Templates', 'Token Meter', 'Output Editor', 'History Vault'],
        screens: ['Studio', 'Workflows', 'Compare', 'History', 'API Settings'],
        features: [
          { title: `${cap} Smart Pipeline`, desc: `Clean multi-step flow turning raw input into structured ${topic} results.` },
          { title: 'Offline Fallback + BYO API', desc: 'Works deterministically offline with optional Gemini/OpenAI/Ollama hook.' },
          { title: 'Live Token Usage Meter', desc: 'Shows estimated input/output tokens so runs stay inexpensive.' },
          { title: 'Editable Output Templates', desc: 'Switch between concise bullets, JSON schema, table, or Markdown brief.' },
          { title: 'Before / After Comparison', desc: 'Verify accuracy side-by-side before copying or exporting.' },
          { title: 'Saved Runs & Export', desc: 'Browse past results locally and export clean Markdown/JSON.' }
        ],
        metrics: [
          { label: 'Token Cost', value: 'Minimized', delta: 'Pre-pruned' },
          { label: 'Mode', value: 'Offline+BYO', delta: 'Flexible' },
          { label: 'Outputs', value: 'Structured', delta: 'Copy-ready' },
          { label: 'History', value: 'Local Vault', delta: 'Private' }
        ]
      },
      'media-creative': {
        hook: `Real-Time Creative Canvas: tweak parameters for ${topic} and watch instant live preview & export.`,
        interaction: 'Interactive Canvas + Control Inspector + Export Button',
        modules: ['Canvas / Audio Core', 'Tool Controls', 'Preset Engine', 'Undo/Redo Stack', 'Renderer', 'Export Pipeline'],
        screens: ['Create Canvas', 'Controls', 'Presets', 'Gallery', 'Export'],
        features: [
          { title: `${cap} Live Studio`, desc: `Immediate interactive canvas/editor purpose-built for ${topic}.` },
          { title: 'Rich Tweakable Controls', desc: 'Sliders, color swatches, brushes/presets with real-time feedback.' },
          { title: 'Undo / Redo & Snapshots', desc: 'Experiment freely with multi-step history and variation saving.' },
          { title: 'Curated Starter Presets', desc: 'Kickstart quality results in one click and remix from there.' },
          { title: 'Crisp High-Res Export', desc: 'Download finished PNG/SVG/WAV/JSON straight from the browser.' },
          { title: 'Mobile + Desktop Ergonomics', desc: 'Responsive touch controls and handy keyboard shortcuts.' }
        ],
        metrics: [
          { label: 'Preview', value: '60 FPS', delta: 'Live canvas' },
          { label: 'Undo Steps', value: '50+', delta: 'Non-destructive' },
          { label: 'Export', value: 'High-DPI', delta: '1-click save' },
          { label: 'Presets', value: 'Included', delta: 'Remixable' }
        ]
      },
      education: {
        hook: `Active Recall Loop: turn ${topic} concepts into bite-sized interactive practice with mastery heatmaps.`,
        interaction: 'Interactive Card/Question + Hint/Explain + Mastery Tracker',
        modules: ['Lesson / Deck Store', 'Scheduler / Quiz', 'Progress Scorer', 'Topic Map', 'Import Parser', 'Stats Log'],
        screens: ['Topics', 'Practice', 'Quiz Mode', 'Mastery', 'Create/Import'],
        features: [
          { title: `${cap} Practice Engine`, desc: `Interactive drills, flashcards, or guided exercises for ${topic}.` },
          { title: 'Adaptive Review Scheduling', desc: 'Prioritizes weaker items automatically so learning sticks faster.' },
          { title: 'Instant Feedback & Hints', desc: 'Clear step-by-step explanations on every correct or missed attempt.' },
          { title: 'Custom Content Creator', desc: 'Add new cards/problems quickly or bulk-paste structured notes.' },
          { title: 'Mastery Heatmap & Streak', desc: 'Shows strong vs shaky topics at a glance with daily goals.' },
          { title: 'Offline Progress Persistence', desc: 'Study anywhere and export/backup decks as JSON.' }
        ],
        metrics: [
          { label: 'Session', value: '5–10 min', delta: 'Bite-sized' },
          { label: 'Mastery', value: 'Visual Map', delta: 'Tracks gaps' },
          { label: 'Feedback', value: 'Instant', delta: 'With hints' },
          { label: 'Decks', value: 'Local JSON', delta: 'Importable' }
        ]
      },
      utilities: {
        hook: `Open-and-Done Speed: accomplish ${topic} in under 3 seconds with zero ads, popups, or clutter.`,
        interaction: 'Instant Input + Auto-Compute + 1-Click Copy/Save',
        modules: ['Core Utility', 'Input Validator', 'Preset Rules', 'History Ring', 'Share/Copy Helper', 'Settings'],
        screens: ['Main Tool', 'Presets', 'History', 'Options', 'Help'],
        features: [
          { title: `${cap} Instant Action`, desc: `Zero-friction core workflow delivering accurate ${topic} results immediately.` },
          { title: 'Smart Presets & Favorites', desc: 'Pin frequent conversions, templates, or configurations to the top.' },
          { title: 'Recent History Log', desc: 'Revisit, duplicate, or compare recent calculations/runs effortlessly.' },
          { title: 'Input Validation & Clear UX', desc: 'Prevents typos gracefully with helpful inline hints and reset button.' },
          { title: 'One-Click Copy & Export', desc: 'Instant clipboard copy with visual toast confirmation.' },
          { title: 'Fast Offline PWA Feel', desc: 'Tiny footprint, instant startup, works with zero internet.' }
        ],
        metrics: [
          { label: 'Start Time', value: '<50ms', delta: 'Zero bloat' },
          { label: 'Task Time', value: '<3 sec', delta: 'Instant' },
          { label: 'Offline', value: '100%', delta: 'No ads' },
          { label: 'Output', value: 'Copy/Save', delta: '1-click' }
        ]
      }
    }
  };
  return table[mainCategory]?.[subCategory] || table.applications.productivity;
}

function findBestCuratedMatch(seed, forcedMain, forcedSub) {
  const lower = seed.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const item of CURATED_LIBRARY) {
    if (forcedMain !== 'autonomous' && item.mainCategory !== forcedMain) continue;
    if (forcedSub && item.subCategory !== forcedSub) continue;
    const blob = `${item.name} ${item.subCategory} ${item.tagline} ${item.features.map((f) => f.title).join(' ')}`.toLowerCase();
    const tokens = lower.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
    if (tokens.length === 0) continue;
    let hits = 0;
    for (const t of tokens) {
      if (blob.includes(t)) hits++;
    }
    const ratio = hits / tokens.length;
    if (hits >= 2 && ratio >= 0.7 && hits > bestScore) {
      bestScore = hits;
      best = item;
    }
  }
  return best;
}

function synthesizeConcept({ mainCategory, subCategory, depth, seed }) {
  const cleanSeed = (seed || '').trim();
  const analyzed = cleanSeed ? analyzeSeed(cleanSeed, mainCategory, subCategory) : null;

  const resolvedMain = analyzed
    ? analyzed.mainCategory
    : (mainCategory === 'autonomous' ? (Math.random() < 0.42 ? 'games' : 'applications') : mainCategory);

  const subs = CATEGORIES[resolvedMain].subcategories;
  const resolvedSub = analyzed
    ? analyzed.subCategory
    : (subCategory || pick(subs).id);
  const subLabel = getSubCategoryLabel(resolvedMain, resolvedSub);

  const isGame = resolvedMain === 'games';
  const palPool = isGame ? BRAND_PALETTES.slice(5) : BRAND_PALETTES.slice(0, 7);
  const pal = pick(palPool);

  const name = cleanSeed
    ? buildBrandNameFromSeed(cleanSeed, isGame)
    : `${pick(isGame ? GAME_PREFIXES : APP_PREFIXES)}${pick(isGame ? GAME_SUFFIXES : APP_SUFFIXES)}`;

  const topic = cleanSeed || subLabel.toLowerCase();
  const bp = getSubcatBlueprint(resolvedMain, resolvedSub, topic);

  return {
    id: `idea-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    mainCategory: resolvedMain,
    subCategory: resolvedSub,
    depth,
    seed: cleanSeed,
    tagline: cleanSeed
      ? `${name}: a polished ${subLabel.toLowerCase()} ${isGame ? 'game' : 'app'} built specifically for "${cleanSeed}".`
      : `A crisp, focused ${subLabel.toLowerCase()} ${isGame ? 'game' : 'tool'} built for speed, clarity, and minimal token cost.`,
    pitch: cleanSeed
      ? `${name} is built strictly around your custom seed: "${cleanSeed}". Rather than a generic template, every screen, workflow, and feature centers on delivering an intuitive, cohesive ${subLabel.toLowerCase()} ${isGame ? 'experience with snappy controls, feedback, and replayability' : 'workspace with instant local persistence and zero clutter'}.`
      : `${name} streamlines ${topic} into a crisp, zero-clutter ${isGame ? 'playable loop' : 'workspace'} with realistic feedback, clear visual hierarchy, and fast offline-first storage.`,
    whyNow: cleanSeed
      ? `Focused, purpose-built ${subLabel.toLowerCase()} ${isGame ? 'games' : 'apps'} for "${cleanSeed}" feel far sharper than bloated all-in-one suites.`
      : `Users strongly prefer fast, private, well-crafted ${subLabel.toLowerCase()} experiences over slow subscription-heavy dashboards.`,
    hook: bp.hook,
    interaction: bp.interaction,
    aiCore: isGame
      ? `Deterministic ${subLabel.toLowerCase()} loop tailored to "${topic}"`
      : `Deterministic local engine tailored to "${topic}" + optional swappable AI adapter`,
    storage: depth === 'single-html'
      ? 'localStorage JSON persistence'
      : (isGame ? 'Local high-score & progress save (localStorage/Room/SQLite)' : 'IndexedDB / local DB + JSON export'),
    styleName: pal.name,
    palette: [pal.bg, pal.surface, pal.acc1, pal.acc2, pal.ink],
    visualKind: isGame ? 'game' : (resolvedSub === 'finance' || resolvedSub === 'education' ? 'finance' : resolvedSub === 'developer' || resolvedSub === 'ai-automation' ? 'workspace' : 'editorial'),
    features: bp.features,
    modules: bp.modules,
    screens: bp.screens,
    metrics: bp.metrics,
    generatedAt: new Date().toISOString()
  };
}

export function pickIdea({ mainCategory = 'autonomous', subCategory = '', depth = 'mid-range', seed = '' }, recentNames = new Set()) {
  const cleanSeed = (seed || '').trim();
  if (cleanSeed) {
    // Only reuse a curated item if it strongly matches the user's exact seed keywords
    const matched = findBestCuratedMatch(cleanSeed, mainCategory, subCategory);
    if (matched) {
      return {
        ...JSON.parse(JSON.stringify(matched)),
        id: `idea-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        depth,
        seed: cleanSeed,
        tagline: `${matched.name} (adapted for "${cleanSeed}") — ${matched.tagline}`,
        generatedAt: new Date().toISOString()
      };
    }
    return synthesizeConcept({ mainCategory, subCategory, depth, seed: cleanSeed });
  }

  let pool = CURATED_LIBRARY.filter((item) => {
    const mainOk = mainCategory === 'autonomous' || item.mainCategory === mainCategory;
    const subOk = !subCategory || item.subCategory === subCategory;
    return mainOk && subOk && !recentNames.has(item.name);
  });

  if (pool.length === 0) {
    return synthesizeConcept({ mainCategory, subCategory, depth, seed: '' });
  }

  const chosen = pick(pool);
  return {
    ...JSON.parse(JSON.stringify(chosen)),
    id: `idea-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    depth,
    seed: '',
    generatedAt: new Date().toISOString()
  };
}

export async function generateLiveAiIdea(config, { platforms, mainCategory, subCategory, depth, seed }) {
  const cleanSeed = (seed || '').trim();
  const analyzed = cleanSeed ? analyzeSeed(cleanSeed, mainCategory, subCategory) : null;
  const effectiveMain = analyzed ? analyzed.mainCategory : mainCategory;
  const effectiveSub = analyzed ? analyzed.subCategory : (subCategory || '');

  const pfList = platforms.map((p) => PLATFORM_META[p].label).join(', ');
  const depthInfo = BUILD_DEPTHS[depth] || BUILD_DEPTHS['mid-range'];
  const subLabel = effectiveSub ? getSubCategoryLabel(effectiveMain, effectiveSub) : 'any';

  const seedDirective = cleanSeed
    ? `CRITICAL MANDATORY REQUIREMENT: The user explicitly requested this exact custom idea: "${cleanSeed}". You MUST design the ENTIRE application/game, its name, tagline, pitch, features, modules, screens, and metrics STRICTLY around "${cleanSeed}". Do NOT invent an unrelated concept!`
    : 'Invent 1 completely original, practical, creative concept freely.';

  const prompt = `${seedDirective}
Type: ${effectiveMain === 'games' ? 'GAME' : effectiveMain === 'applications' ? 'APPLICATION' : 'APP OR GAME'}.
Platforms: ${pfList}.
Build depth: ${depthInfo.label} (${depthInfo.desc}).
Category: ${effectiveMain} / Subcategory: ${subLabel}.
Pick an industry-quality brand color palette (NO dark neon cyan/violet cliché; prefer tasteful light editorial, botanical, cobalt, amber, crimson, or warm game palettes).
Return STRICT JSON ONLY (no markdown fences):
{
  "name": "ShortBrandName",
  "mainCategory": "${effectiveMain === 'games' ? 'games' : effectiveMain === 'applications' ? 'applications' : 'applications|games'}",
  "subCategory": "${effectiveSub || 'productivity'}",
  "tagline": "One-sentence pitch directly about the concept",
  "pitch": "2 crisp sentences",
  "whyNow": "1 sentence",
  "hook": "1 sentence unique hook",
  "interaction": "Short pattern",
  "aiCore": "Concise engine/logic",
  "storage": "Concise storage",
  "styleName": "2-word palette name",
  "palette": ["#FAF7F2","#FFFFFF","#C2410C","#1E293B","#18181B"],
  "visualKind": "editorial|finance|workspace|game",
  "features": [{"title":"Short","desc":"1 crisp sentence"}],
  "modules": ["6 short names"],
  "screens": ["5 short names"],
  "metrics": [{"label":"Short","value":"Val","delta":"Short"}]
}`;

  let raw = '';
  if (config.provider === 'gemini') {
    const model = config.model || 'gemini-2.5-flash';
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(config.apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json', temperature: 0.9 }
      })
    });
    if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
    const data = await res.json();
    raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  } else if (config.provider === 'openai') {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.apiKey}` },
      body: JSON.stringify({
        model: config.model || 'gpt-4o-mini',
        temperature: 0.9,
        response_format: { type: 'json_object' },
        messages: [{ role: 'user', content: prompt }]
      })
    });
    if (!res.ok) throw new Error(`OpenAI HTTP ${res.status}`);
    const data = await res.json();
    raw = data?.choices?.[0]?.message?.content || '';
  } else if (config.provider === 'ollama') {
    const endpoint = (config.model || 'http://localhost:11434').replace(/\/$/, '');
    const res = await fetch(`${endpoint}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'llama3.2', prompt, stream: false, format: 'json' })
    });
    if (!res.ok) throw new Error(`Ollama HTTP ${res.status}`);
    const data = await res.json();
    raw = data?.response || '';
  }

  const parsed = JSON.parse(raw.replace(/^```json\s*/i, '').replace(/```$/, '').trim());
  const pal = Array.isArray(parsed.palette) && parsed.palette.length >= 5
    ? parsed.palette.slice(0, 5)
    : ['#FAF7F2', '#FFFFFF', '#1D4ED8', '#059669', '#0F172A'];

  return {
    id: `live-${Date.now()}`,
    name: parsed.name || 'FieldNote',
    mainCategory: parsed.mainCategory === 'games' ? 'games' : 'applications',
    subCategory: parsed.subCategory || subCategory || 'productivity',
    depth,
    seed: seed || '',
    tagline: parsed.tagline || 'AI-generated product blueprint.',
    pitch: parsed.pitch || parsed.tagline,
    whyNow: parsed.whyNow || 'Focused UX wins over bloated suites.',
    hook: parsed.hook || 'Instant clarity and low-token build.',
    interaction: parsed.interaction || 'Responsive workspace',
    aiCore: parsed.aiCore || 'Lightweight deterministic engine',
    storage: parsed.storage || 'Local storage',
    styleName: parsed.styleName || 'Custom Brand',
    palette: pal,
    visualKind: parsed.visualKind || (parsed.mainCategory === 'games' ? 'game' : 'workspace'),
    features: Array.isArray(parsed.features) ? parsed.features.slice(0, 6) : [],
    modules: Array.isArray(parsed.modules) ? parsed.modules.slice(0, 6) : ['Core', 'State', 'UI', 'Data', 'FX', 'Export'],
    screens: Array.isArray(parsed.screens) ? parsed.screens.slice(0, 5) : ['Home', 'Main', 'Stats', 'History', 'Settings'],
    metrics: Array.isArray(parsed.metrics) ? parsed.metrics.slice(0, 4) : [],
    generatedAt: new Date().toISOString(),
    liveGenerated: true
  };
}
