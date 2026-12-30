export type CanvasMode = 'mist' | 'grid' | 'dots' | 'grain';

export type FeatureCategory = 'all' | 'cleaning' | 'system' | 'personalization';

export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
  category: Exclude<FeatureCategory, 'all'>;
  spotlight?: boolean;
  iconName:
    | 'scan'
    | 'sparkles'
    | 'shield'
    | 'gauge'
    | 'grid'
    | 'bubbles'
    | 'fileSearch'
    | 'copy'
    | 'messageSquare'
    | 'sliders';
  safetyNotes?: {
    label: string;
    detail: string;
  }[];
}

export interface ScreenshotItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  windowLabel: string;
}

/**
 * Single configuration constant for the Windows .exe installer direct download.
 * Replace this URL with your GitHub Release asset URL when publishing, for example:
 * "https://github.com/<username>/NullDust/releases/download/v0.2.0/NullDust_0.2.0_x64-setup.exe"
 */
const assetPath = (relativePath: string) =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;

export const WINDOWS_INSTALLER_URL =
  'https://github.com/samerxryan/NullDust/releases/download/0.2.0/NullDust_0.2.0_x64-setup.exe';

export const SITE_CONFIG = {
  app: {
    name: 'NullDust',
    tagline: 'Your PC, minus the mess.',
    subtitle:
      'A fast, safe and stylish PC cleaner for Windows and macOS — built with a native Rust cleaning engine, Tauri v2 desktop shell, React 19 and TypeScript.',
    coreMessage:
      "NullDust finds the junk, old downloads, giant files, duplicate copies and wasted space hiding on your computer — then clears them safely so you don't have to hunt for storage again.",
    positioning:
      'Native Rust cleaning engine + sleek React interface inside a lightweight Tauri v2 desktop shell. No Electron bloat, no background nagging.',
    version: '0.2.0',
    heroSpecs: [
      'Version 0.2.0',
      'Tauri v2',
      'Rust',
      'React 19',
      'TypeScript',
      'Windows & macOS',
    ],
    platformsSummary:
      'Windows 10/11 (x64 installer available now) · macOS (XProtect + Gatekeeper support, macOS packaging on roadmap)',
    logoSrc: assetPath('assets/aistudio/Logo_aa43917e.png'),
    githubRepoUrl: 'https://github.com/samerxryan/NullDust',
    licenseNote: 'Currently UNLICENSED · All rights reserved',
  },

  installer: {
    downloadUrl: WINDOWS_INSTALLER_URL,
    ctaLabel: 'Download NullDust setup for Windows',
    shortCtaLabel: 'Download for Windows',
    fileName: 'NullDust_0.2.0_x64-setup.exe',
    version: '0.2.0',
    platform: 'Windows 10 / 11 (x64)',
    size: '3.44 MB',
    sha256: '4ABF6B8FEA21CE4FC84B57BD8ACE6885FF16DFCEB27E71FFD7E1117015DE3323',
    verifyCommand: 'Get-FileHash .\\NullDust_0.2.0_x64-setup.exe -Algorithm SHA256',
    macStatus:
      'macOS engine support (XProtect + Gatekeeper, LaunchAgents, Keychain, Trash) is built in; notarized .dmg packaging is on the roadmap.',
    notes: [
      {
        title: 'Per-user NSIS setup',
        body: 'Installs cleanly to %LOCALAPPDATA%\\NullDust\\NullDust.exe, creates Desktop and Start Menu shortcuts, and registers a standard Windows uninstall entry.',
      },
      {
        title: 'Unsigned early release (SmartScreen)',
        body: 'This v0.2.0 installer is not code-signed yet. Windows SmartScreen may display a prompt on first launch — click More info → Run anyway to continue.',
      },
      {
        title: 'WebView2 runtime',
        body: 'Uses Microsoft Edge WebView2 for a tiny 3.44 MB installer footprint (preinstalled on Windows 11 and virtually all up-to-date Windows 10 machines).',
      },
    ],
  },

  pillars: [
    {
      number: '01',
      title: 'Find it',
      description:
        'Scan browser and developer caches, temporary files, old downloads, large files, duplicate copies, startup apps and hidden disk hogs in seconds.',
    },
    {
      number: '02',
      title: 'Understand it',
      description:
        'Explore an interactive bubble map that reveals what actually fills your drives and home folder, with instant drill-down into folders and files.',
    },
    {
      number: '03',
      title: 'Clean it safely',
      description:
        'Known safe caches that rebuild themselves are cleared in place, while your personal files always move to the Recycle Bin or Trash so they can be restored.',
    },
    {
      number: '04',
      title: 'Stay in control',
      description:
        'Review every item before removal with explicit safety labels, and optionally connect your own AI key to get plain-English explanations of unfamiliar paths.',
    },
  ],

  features: [
    {
      id: 'smart-scan',
      number: '01',
      title: 'Smart Scan',
      description:
        'One-click health dashboard showing reclaimable space, disk usage across drives, system protection status, startup load and installed apps. Review everything before cleaning.',
      category: 'cleaning',
      spotlight: true,
      iconName: 'scan',
    },
    {
      id: 'cleanup',
      number: '02',
      title: 'Cleanup',
      description:
        'Detects browser caches, temporary files, developer caches (npm, pip, Yarn, pnpm, Gradle), Windows Update downloads and Recycle Bin. User files go to system Trash; recent or locked files are skipped automatically.',
      category: 'cleaning',
      spotlight: true,
      iconName: 'sparkles',
      safetyNotes: [
        { label: 'Safe', detail: 'Selected by default — caches apps rebuild automatically' },
        { label: 'Review', detail: 'Worth checking first — package caches & update installers' },
        { label: 'Permanent', detail: 'Flagged clearly — items removed forever (e.g. Recycle Bin)' },
      ],
    },
    {
      id: 'space-map',
      number: '03',
      title: 'Space Map',
      description:
        'Interactive proportional bubble map of your home folder and drives. Bigger bubbles mean more gigabytes — spot reclaimable app data immediately and drill down into nested directories.',
      category: 'cleaning',
      spotlight: true,
      iconName: 'bubbles',
    },
    {
      id: 'duplicates',
      number: '04',
      title: 'Duplicates',
      description:
        'Finds true duplicate files by cryptographic content hash rather than file name or size alone, grouping identical copies side by side so you keep one and clear the rest.',
      category: 'cleaning',
      spotlight: true,
      iconName: 'copy',
    },
    {
      id: 'protection',
      number: '05',
      title: 'Protection',
      description:
        'Reads real OS security posture — Microsoft Defender on Windows, XProtect and Gatekeeper on macOS. Reports real-time protection, firewall state, definition freshness, last scan time and a 0–100 health score.',
      category: 'system',
      spotlight: true,
      iconName: 'shield',
    },
    {
      id: 'speed',
      number: '06',
      title: 'Speed',
      description:
        'Lists startup apps and login items across the Windows Registry, Startup folders and macOS LaunchAgents. Inspect boot impact level, source path and admin requirement, then enable or disable safely.',
      category: 'system',
      spotlight: true,
      iconName: 'gauge',
    },
    {
      id: 'applications',
      number: '07',
      title: 'Applications',
      description:
        'Browsable inventory of installed applications complete with version, publisher, disk footprint, last-used date and native app icons, wired directly to official uninstallers.',
      category: 'system',
      spotlight: false,
      iconName: 'grid',
    },
    {
      id: 'large-files',
      number: '08',
      title: 'Large Files',
      description:
        'Scans your home directory and fixed drives for files above a configurable threshold (100 MB, 250 MB, 500 MB or 1 GB). Filter by videos, archives, disk images, installers, audio, photos or documents.',
      category: 'cleaning',
      spotlight: false,
      iconName: 'fileSearch',
    },
    {
      id: 'assistant',
      number: '09',
      title: 'Assistant (Optional)',
      description:
        'Bring your own Claude or ChatGPT API key to ask storage questions and get tailored cleanup advice. Sends only file names, paths and sizes — never file contents. Keys are encrypted via OS secure storage.',
      category: 'personalization',
      spotlight: false,
      iconName: 'messageSquare',
    },
    {
      id: 'appearance-settings',
      number: '10',
      title: 'Appearance & Settings',
      description:
        'Switch between Light, Dark and System themes, pick from four signature canvas textures (Mist, Grid, Dots, Grain), and configure confirmation rules, large-file thresholds and AI providers.',
      category: 'personalization',
      spotlight: false,
      iconName: 'sliders',
    },
  ] as FeatureItem[],

  screenshots: [
    {
      id: 'smart-scan',
      title: 'Smart Scan',
      windowLabel: 'NullDust — Smart Scan',
      caption:
        "One dashboard for your PC's health — reclaimable space, disk usage, protection, startup and installed apps at a glance.",
      src: assetPath('assets/aistudio/smart-scan_7edba03a.png'),
      alt: 'NullDust Smart Scan dashboard showing 778 MB ready to reclaim, Cleanup, Speed, Protection 100/100, Applications and Space Map preview',
    },
    {
      id: 'cleanup',
      title: 'Cleanup',
      windowLabel: 'NullDust — Cleanup',
      caption:
        'Review before you remove — safe caches are preselected, riskier items are marked for review, and permanent deletions are clearly flagged.',
      src: assetPath('assets/aistudio/cleanup_caf62770.png'),
      alt: 'NullDust Cleanup screen showing Browser caches and Temporary files marked Safe, Developer caches and Windows Update downloads marked Review, and Recycle Bin marked Permanent',
    },
    {
      id: 'space-map',
      title: 'Space Map',
      windowLabel: 'NullDust — Space Map',
      caption:
        'See what fills your disk — an interactive bubble map of folders and drives, with reclaimable space and quick drill-down.',
      src: assetPath('assets/aistudio/space-map_69a7960d.png'),
      alt: 'NullDust Space Map showing 166 GB mapped in Home folder with proportional bubbles for System & apps, App data with 13.3 GB reclaimable badge, .gradle, Desktop and .rustup',
    },
    {
      id: 'settings',
      title: 'Settings',
      windowLabel: 'NullDust — Settings',
      caption:
        'Make it yours — light/dark/system themes, four canvas backgrounds, cleaning preferences and optional AI assistant keys.',
      src: assetPath('assets/aistudio/settings_cc47970e.png'),
      alt: 'NullDust Settings screen displaying Appearance theme selector, Mist/Grid/Dots/Grain canvas options, Cleaning preferences and local Claude/ChatGPT key management',
    },
  ] as ScreenshotItem[],

  techStack: {
    specs: [
      {
        layer: 'Core Engine',
        value: 'Rust 2021 Edition',
        detail: 'Fast multithreaded filesystem traversal, content hashing and OS security queries with minimal memory overhead.',
      },
      {
        layer: 'Desktop Shell',
        value: 'Tauri v2',
        detail: 'Native OS WebView integration producing a 3.44 MB installer — zero bundled Chromium or background daemon bloat.',
      },
      {
        layer: 'Interface',
        value: 'React 19 · TypeScript 5.9 · Vite 8',
        detail: 'Responsive desktop UI with instant state updates, fluid bubble visualization and four tactile canvas backgrounds.',
      },
      {
        layer: 'Packaging & OS',
        value: 'NSIS Installer · Windows & macOS',
        detail: 'Per-user Windows x64 setup available today, with cross-platform macOS security & filesystem support built into the core.',
      },
    ],
    safetyHighlights: [
      {
        title: 'Locked-down Tauri capabilities & strict CSP',
        detail: 'IPC permissions are scoped strictly to the main application window under an enforced Content Security Policy.',
      },
      {
        title: 'Non-destructive cleaning architecture',
        detail: 'In-place deletion is restricted to known rebuildable cache roots; personal files are routed to the OS Recycle Bin / Trash.',
      },
      {
        title: 'Hardware-backed local key storage',
        detail: 'Optional AI provider keys never sit in plaintext config files — they are encrypted via Windows DPAPI or macOS Keychain.',
      },
      {
        title: 'Metadata-only assistant context',
        detail: 'When using the optional assistant, NullDust shares only file names, paths and byte sizes — never raw file contents.',
      },
    ],
    assetNote:
      'Brand artwork and product previews on this site use authentic NullDust application assets (Logo / cyber-rabbit emblem and real v0.2.0 desktop captures).',
  },

  roadmap: [
    {
      phase: 'Next Milestone',
      title: 'Code-signed Windows & macOS releases',
      detail: 'Trusted Authenticode and Apple Developer ID signing for friction-free installation without SmartScreen warnings.',
    },
    {
      phase: 'Release Automation',
      title: 'Automated CI builds for version tags',
      detail: 'Reproducible GitHub Actions release pipelines generating verified binaries and SHA-256 checksums on every tagged push.',
    },
    {
      phase: 'Cleaning Depth',
      title: 'Expanded cleanup categories & reminders',
      detail: 'Additional developer toolchains, app cache signatures and optional lightweight cleanup reminders on your schedule.',
    },
    {
      phase: 'macOS Distribution',
      title: 'Notarized macOS .dmg packaging',
      detail: 'First-class Apple-notarized universal .dmg installer bringing NullDust’s XProtect and LaunchAgents tools to Mac desktops.',
    },
  ],

  developer: {
    name: 'Samer Nassib',
    role: 'Recently Graduated Student · DevOps and Cloud Engineer',
    photoSrc: assetPath('assets/aistudio/Devoloper_photo_cd09c69f.jpg'),
    bio: 'Samer Nassib is a recently graduated student and DevOps and Cloud Engineer with a passion for reliable infrastructure, clean automation, and fast native tooling. He built NullDust to solve an everyday frustration: desktop storage utilities are too often bloated, intrusive, or opaque about what they delete. Combining Rust, Tauri v2, and TypeScript, he designed NullDust to stay lightweight, transparent, and respectful of user control.',
    links: {
      github: 'https://github.com/samerxryan/NullDust',
      linkedin: 'https://www.linkedin.com/in/samer-ryan-ncib-984b9b278/',
      email: 'mailto:samerrayenncib@gmail.com',
    },
  },
};
