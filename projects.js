/*
  Project list for bockwurstwilly.github.io
  -----------------------------------------
  To add a project: copy one block, change the values, done.

  category  – one of the ids in CATEGORIES below
  repo      – GitHub repo name under BockwurstWilly
  releaseRepo – optional public releases repo, keeping repo as the card ID
  download  – optional direct link and label for the main download
  version   – version displayed until the latest release is known
  asset     – regex for the release file the Download button should point to
              (null = no download button, e.g. source-only projects)
  image     – screenshot in /img (16:10 looks best); leave out for a title panel
  links     – extra links shown next to the Download button
*/

const GITHUB_USER = "BockwurstWilly";
const DOOM_RELEASES = "doom-runner-releases";
const DOOM_REPO = `https://github.com/${GITHUB_USER}/${DOOM_RELEASES}`;

const CATEGORIES = [
  { id: "patches", title: "Patches & launchers", blurb: "Make the original game run well on Windows 10/11." },
  { id: "mods",    title: "Mods",                blurb: "New things to play inside existing games." },
  { id: "ports",   title: "Ports",               blurb: "Old games rebuilt to run natively on today’s PCs." },
  { id: "tools",   title: "Tools",               blurb: "Small helpers for the hardware you play with." },
];

const PROJECTS = [
  {
    category: "patches",
    repo: "ZanZarah-HD-Patch",
    kind: "HD patch & launcher",
    title: "ZanZarah: The Hidden Portal",
    text: "An unofficial HD patch for the fairy adventure of 2002, with a launcher in the look of the game. Full resolution up to 4K, true widescreen, sharp menus, a smooth picture at the monitor’s refresh rate, 3D sound for headphones and WASD. No more crash at the intro, no old startup dialog. Uninstalling restores the game folder byte for byte.",
    facts: [
      ["Game",   "ZanZarah: The Hidden Portal (Steam, version 1.010)"],
      ["System", "Windows 10/11"],
    ],
    image: "img/zanzarah-hd.jpg",
    imageAlt: "The ZanZarah HD launcher: two fairies in a duel, below them graphics details, sound output and menu size",
    asset: /\.exe$/i,
    links: [
      ["Project page", "https://bockwurstwilly.github.io/zanzarah-hd/"],
      ["View on GitHub", "https://github.com/BockwurstWilly/ZanZarah-HD-Patch"],
    ],
    note: "The launcher speaks German and English, the project page too. For Linux (Proton) there is a ZIP to unpack, not tested there yet.",
  },
  {
    category: "patches",
    repo: "Requiem-HD-Patch",
    kind: "HD patch & launcher",
    title: "Requiem: Avenging Angel",
    text: "An unofficial HD patch with its own launcher for the GOG release of the 1999 shooter. Brings back the videos and the CD music, renders through dgVoodoo2 at the monitor’s resolution with steady 60 fps, restores EAX sound, fixes mouse look for modern mice and shows subtitles for all speech. The German patch v1.1 by ganimed is included. Uninstalling restores the game folder byte for byte.",
    facts: [
      ["Game",   "Requiem: Avenging Angel (GOG), English or with the included German patch"],
      ["System", "Windows 10/11"],
    ],
    image: "img/requiem-r3.jpg",
    imageAlt: "Requiem HD 2.4 Beta 1 R3 launcher showing graphics settings",
    asset: /^RequiemHD_Patch_.*\.zip$/i,
    preview: { label: "2.4 Beta 1 R3", url: "https://github.com/BockwurstWilly/Requiem-HD-Patch/releases/tag/v2.4.0-beta.1.3" },
    links: [
      ["View on GitHub", "https://github.com/BockwurstWilly/Requiem-HD-Patch"],
    ],
    note: "The launcher supports English and German. The stable download is v2.3. Beta 1 R3 adds a redesigned launcher, improved Alt+Tab support in Glide and optional sharing of local startup reports.",
  },
  {
    category: "patches",
    repo: "MartianGothic-HD-Patch",
    kind: "HD patch & launcher",
    title: "Martian Gothic: Unification",
    text: "An unofficial HD patch with its own launcher for the 2000 survival horror game. Installs the game from the CD or a disc image and runs it on Windows 10/11: borderless fullscreen in the correct 4:3 picture with up to 4× HD 3D resolution, the official Patch 2.0 built in, Xbox and PlayStation controllers with modern controls, quicksave and uncut red blood. Uninstalling restores the game folder byte for byte.",
    facts: [
      ["Game",   "Martian Gothic: Unification (PC CD-ROM, made with the German release)"],
      ["System", "Windows 10/11"],
    ],
    image: "img/martian-gothic-hd.jpg?v=3",
    imageAlt: "The Martian Gothic HD launcher, graphics settings page",
    asset: /\.exe$/i,
    links: [
      ["Project page", "https://bockwurstwilly.github.io/martian-gothic-hd/"],
      ["View on GitHub", "https://github.com/BockwurstWilly/MartianGothic-HD-Patch"],
    ],
    note: "The launcher speaks German and English.",
  },
  {
    category: "patches",
    repo: "Blood2-HD-Patch",
    kind: "HD patch & launcher",
    title: "Blood II: The Chosen",
    text: "An unofficial HD patch with its own launcher for the GOG release. dgVoodoo2 up to 4K, EAX sound on today’s hardware, Hor+ widescreen, a fixed mouse and steady 60 fps – one setup instead of an evening with wikis. Uninstalling restores the game folder byte for byte.",
    facts: [
      ["Game",   "Blood II: The Chosen + The Nightmare Levels (GOG)"],
      ["System", "Windows 10/11"],
    ],
    image: "img/blood2-hd.jpg?v=4",
    imageAlt: "The Blood II HD launcher, graphics settings page",
    asset: /\.zip$/i,
    links: [
      ["Project page", "https://bockwurstwilly.github.io/blood2-hd/"],
      ["View on GitHub", "https://github.com/BockwurstWilly/Blood2-HD-Patch"],
    ],
  },
  {
    category: "patches",
    repo: "ParaWorld-HD-Patch",
    kind: "HD patch & launcher",
    title: "ParaWorld",
    text: "Play ParaWorld on Windows 10 and 11 with smooth scrolling, a wider camera view and a scalable interface. The new launcher puts six optional HD features on the Start tab. Setup checks and installs WinFix 2.3 and BoosterPack 3.0.1 for both German editions.",
    facts: [
      ["Game",   "ParaWorld, German edition (DVD 1.00 or Gold Edition 1.05)"],
      ["System", "Windows 10/11"],
    ],
    image: "img/paraworld-hd.jpg?v=11",
    imageAlt: "ParaWorld HD 1.1 launcher with the new Start tab and six optional HD extras",
    asset: /\.exe$/i,
    links: [
      ["Project page", "https://bockwurstwilly.github.io/paraworld-hd/"],
      ["View on GitHub", "https://github.com/BockwurstWilly/ParaWorld-HD-Patch"],
    ],
    note: "Made for the German release of the game; the launcher speaks German and English.",
  },
  {
    category: "patches",
    repo: "Tzar-HD-Patch",
    kind: "HD patch & launcher",
    title: "Tzar: The Burden of the Crown",
    text: "An unofficial HD patch with its own launcher for the GOG and Steam release. Fixes the invalid-configuration startup error in memory, adds 16:9 and 16:10 widescreen with an automatically widened HUD, bundles cnc-ddraw and DSOAL EAX audio, and restores all ten MIDI music tracks on Windows 11. Uninstalling restores the game folder byte for byte.",
    facts: [
      ["Game",   "Tzar: The Burden of the Crown (GOG or Steam)"],
      ["System", "Windows 10/11"],
    ],
    image: "img/tzar-hd.jpg?v=2",
    imageAlt: "The Tzar HD launcher in parchment colours, Start page",
    asset: /\.zip$/i,
    links: [
      ["Project page", "https://bockwurstwilly.github.io/tzar-hd/"],
      ["View on GitHub", "https://github.com/BockwurstWilly/Tzar-HD-Patch"],
    ],
  },
  {
    category: "patches",
    repo: "CoC-DCotE-HD-Patch",
    kind: "HD patch & launcher",
    title: "Call of Cthulhu: Dark Corners of the Earth",
    text: "An unofficial HD patch with its own launcher for the GOG release. Your monitor’s resolution, fullscreen that survives Alt+Tab, a precise mouse, and Xbox or PlayStation controllers with the Xbox version’s layout – no Steam or DS4Windows needed. Film grain can be switched off. Uninstalling restores the game folder byte for byte.",
    facts: [
      ["Game",   "Call of Cthulhu: Dark Corners of the Earth (GOG)"],
      ["System", "Windows 10/11"],
    ],
    image: "img/coc-dcote-hd.jpg?v=152",
    imageAlt: "Call of Cthulhu HD 1.5.2 with Film grain and scratches highlighted",
    asset: /\.zip$/i,
    links: [
      ["Project page", "https://bockwurstwilly.github.io/coc-dcote-hd/"],
      ["View on GitHub", "https://github.com/BockwurstWilly/CoC-DCotE-HD-Patch"],
    ],
  },
  {
    category: "patches",
    repo: "Ballance-HD-Patch",
    kind: "HD patch & launcher",
    title: "Ballance",
    text: "An unofficial HD patch with its own launcher. Borderless at your native resolution, real widescreen and smooth VSync frames – and the ball rolls with an Xbox or PlayStation controller: stepless, with a free camera and button prompts in the game. The official bonus level 13 from 2004 can be added during setup. No mod loader, no extra runtimes. Uninstalling restores the game folder byte for byte.",
    facts: [
      ["Game",   "Ballance (GOG or Steam)"],
      ["System", "Windows 10/11"],
    ],
    image: "img/ballance-hd.jpg?v=240",
    imageAlt: "Ballance HD 2.4.0 launcher with the Graphics tab open",
    asset: /\.zip$/i,
    links: [
      ["Project page", "https://bockwurstwilly.github.io/ballance-hd/"],
      ["View on GitHub", "https://github.com/BockwurstWilly/Ballance-HD-Patch"],
    ],
  },
  {
    category: "patches",
    repo: "BigRace-USA-LAN",
    kind: "LAN patcher & launcher",
    title: "Pro Pinball – Big Race USA",
    text: "Head-to-head over your home network on Windows 10/11, without DirectPlay trouble. One patcher sets up window mode, a LAN launcher and the firewall rules on each PC – and removes it all again.",
    facts: [
      ["Game",   "Pro Pinball – Big Race USA (tested with GOG)"],
      ["System", "Windows 10/11, two PCs on one network"],
    ],
    asset: /\.exe$/i,
    links: [
      ["Project page", "https://bockwurstwilly.github.io/bigrace-usa-lan/"],
      ["View on GitHub", "https://github.com/BockwurstWilly/BigRace-USA-LAN"],
    ],
    note: "Patcher and launcher are in German; the instructions on GitHub are in English.",
  },
  {
    category: "mods",
    repo: "doom-runner",
    releaseRepo: DOOM_RELEASES,
    version: "v1.2.0",
    kind: "GZDoom mod",
    title: "Doom Runner",
    text: "Shoot upgrade gates, recruit marines and take on the horde with a five-shot rocket launcher.",
    facts: [
      ["Windows",   "GZDoom and Freedoom included"],
      ["Mod only",  "DoomRunner.pk3 for an existing GZDoom setup"],
      ["Best with", "DOOM2.WAD and Brutal Doom"],
    ],
    image: "img/doom-runner.webp?v=2",
    imageAlt: "Doom Runner cover art with a marine carrying a double-barreled shotgun through a burning city",
    asset: /^DoomRunner-Windows\.zip$/i,
    download: { label: "Windows ZIP", url: `${DOOM_REPO}/releases/latest/download/DoomRunner-Windows.zip` },
    preview: { label: "PK3", url: `${DOOM_REPO}/releases/latest/download/DoomRunner.pk3` },
    links: [
      ["Project page", "https://bockwurstwilly.github.io/doom-runner/"],
      ["GitHub", DOOM_REPO],
    ],
  },
  {
    category: "ports",
    repo: "BabylonInfernalis",
    kind: "N64 recompilation · preview",
    title: "Babylon Infernalis",
    text: "A native Windows port of Indiana Jones and the Infernal Machine for the Nintendo 64, made with N64: Recompiled and drawn by RT64. Early preview: the first level plays with music, sound and speech.",
    facts: [
      ["Status", "Source only – bring your own USA ROM"],
      ["System", "Windows 10/11 x64, Direct3D 12 or Vulkan"],
    ],
    asset: null,
    links: [
      ["Project page", "https://bockwurstwilly.github.io/babylon-infernalis/"],
      ["Build instructions", "https://github.com/BockwurstWilly/BabylonInfernalis/blob/HEAD/BUILDING.md"],
      ["GitHub", "https://github.com/BockwurstWilly/BabylonInfernalis"],
    ],
    note: "No game data included.",
  },
  {
    category: "ports",
    repo: "HolidayIsland-SourcePort",
    kind: "Source port & launcher",
    title: "Holiday Island",
    text: "An unofficial source port of the 1996 Win16 island-building game. Rebuilt in C++17 with SDL3 as a native 64-bit program – no emulator, no otvdm. Same island, rules, movies, sound and music, compared tick by tick against the running original; save games stay interchangeable both ways. Also plays the 1997 relaunch (“Erweiterte Version”) with all twelve scenarios. High resolution, fullscreen or windowed, with a launcher and a one-file setup that needs no admin rights and takes the game data from your installation or CD.",
    facts: [
      ["Needs",  "The original game: your installation and/or the CD"],
      ["System", "Windows 10/11 x64"],
    ],
    image: "img/holiday-island-port.jpg",
    imageAlt: "The Holiday Island Port launcher, graphics settings page",
    asset: /\.zip$/i,
    links: [
      ["Project page", "https://bockwurstwilly.github.io/holiday-island-port/"],
      ["GitHub", "https://github.com/BockwurstWilly/HolidayIsland-SourcePort"],
    ],
    note: "No game data included.",
  },
  {
    category: "tools",
    repo: "XM2w-4k-v2-Windows-Tray",
    kind: "Mouse companion app",
    title: "XM2w 4k v2 Companion",
    text: "An unofficial Windows companion app for the Endgame Gear XM2w 4k v2, right in the system tray. Every setting of the official tool – CPI, lift-off distance, 4000 Hz polling, buttons, power saving – plus profiles that switch automatically by game, an on-screen CPI display, battery level with history and runtime estimate, and a polling rate test.",
    facts: [
      ["Mouse",  "Endgame Gear XM2w 4k v2 (dongle or cable)"],
      ["System", "Windows 10/11 x64"],
    ],
    image: "img/xm2w-tray.jpg",
    imageAlt: "The XM2w 4k v2 Companion settings window, Basic page with CPI levels",
    asset: /-win-x64\.zip$/i,
    links: [
      ["Project page", "https://bockwurstwilly.github.io/xm2w-tray/"],
      ["View on GitHub", "https://github.com/BockwurstWilly/XM2w-4k-v2-Windows-Tray"],
      ["Glossary", "https://github.com/BockwurstWilly/XM2w-4k-v2-Windows-Tray/blob/HEAD/GLOSSARY.md"],
    ],
    note: "Not affiliated with Endgame Gear.",
  },
];
