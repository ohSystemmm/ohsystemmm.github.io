const siteConfig = {
  isWip: false,

  site: {
    title: 'Leonhard Fresacher',
    copyrightOwner: 'Leonhard Fresacher',
    year: '2026',
    os: 'ohSystemmm',
    host: 'portfolio',
  },

  personal: {
    fullName: 'Leonhard Fresacher',
    tagline: 'FROM BOOT TO BRILLIANCE',
    role: 'Low-Level Engineering & Software Development',
  },

  boot: {
    buttonLabel: 'BOOT UP',
    shutdownLabel: 'SHUTDOWN',
    standbyTag: 'AWAITING INTERRUPT',
    bootLogs: [
      { kind: 'kern', ts: '00.0000', text: 'CORE::SYS [rev 9109] cold-start // entropy seed 0x7A4F9E', delay: 18 },
      { kind: 'kern', ts: '00.0007', text: 'Pulse clock locked at 4.000 ns drift-free interval.', delay: 38 },
      { kind: 'kern', ts: '00.0014', text: 'Fabric bus aligned — 64 logical lanes online.', delay: 60 },
      { kind: 'kern', ts: '00.0023', text: 'Carving memory lattice: 128 blocks sealed, 0 faults.', delay: 85 },
      { kind: 'kern', ts: '00.0036', text: 'Mounting immutable sector [sys.9109.manifest] ... checksum valid.', delay: 112 },
      { kind: 'info', tag: 'SYNC', text: 'Calibrating kinetic field & spatial depth buffer.', delay: 140 },
      { kind: 'kern', ts: '00.0054', text: 'Optical plane & backdrop shader bound to viewport.', delay: 168 },
      { kind: 'ok',   tag: ' OK ', text: 'Typography atlas & glyph vectors unpacked.', delay: 196 },
      { kind: 'info', tag: 'LINK', text: 'Opening low-latency conduit to [github.index]...', delay: 230 },
      { kind: 'ok',   tag: ' OK ', text: 'Conduit verified — mirror parity confirmed.', delay: 270 },
      { kind: 'ok',   tag: ' OK ', text: 'Anchored identity capsule & profile vectors.', delay: 302 },
      { kind: 'ok',   tag: ' OK ', text: 'Hydrated repository index & contribution pulse.', delay: 338 },
      { kind: 'ok',   tag: ' OK ', text: 'Staged project archives & media previews.', delay: 370 },
      { kind: 'ok',   tag: ' OK ', text: 'Opened outbound relay channel (contact form).', delay: 405 },
      { kind: 'info', tag: 'AUTH', text: 'Keyring matched — operator access granted.', delay: 445 },
      { kind: 'kern', ts: '00.0184', text: 'Sealing boot ring; locking runtime permissions.', delay: 480 },
      { kind: 'kern', ts: '00.0198', text: 'Yielding control from sys.9109 to surface shell.', delay: 515 },
      { kind: 'ok',   tag: ' OK ', text: 'Ready — launching interface.', delay: 560 },
    ],
    shutdownLogs: [
      { kind: 'info', tag: 'AUTH', text: 'Revoking active session key — operator access revoked.', delay: 30 },
      { kind: 'kern', ts: '00.0042', text: 'Reclaiming control from surface shell to sys.9109.', delay: 65 },
      { kind: 'ok',   tag: ' OK ', text: 'Flushed outbound relay channel (contact form).', delay: 100 },
      { kind: 'ok',   tag: ' OK ', text: 'Serialized interface state & layout cache.', delay: 135 },
      { kind: 'info', tag: 'LINK', text: 'Severing conduit to [github.index] ... closed.', delay: 175 },
      { kind: 'ok',   tag: ' OK ', text: 'Unbound optical plane & suspended kinetic field.', delay: 215 },
      { kind: 'kern', ts: '00.0148', text: 'Dismantling memory lattice: 128 blocks cleared.', delay: 255 },
      { kind: 'kern', ts: '00.0189', text: 'Fabric bus parked — 64 logical lanes offline.', delay: 295 },
      { kind: 'kern', ts: '00.0221', text: 'Pulse clock halted; core integrity sealed.', delay: 335 },
      { kind: 'kern', ts: '00.0250', text: 'CORE::SYS [rev 9109] suspended. Entering standby.', delay: 380 },
    ],
  },

  navigation: [
    { id: 'home', label: '/HOME', href: '#home' },
    { id: 'about', label: '/ABOUT-ME', href: '#about' },
    { id: 'projects', label: '/PROJECTS', href: '#projects', hasDropdown: true },
    { id: 'contact', label: '/CONTACT', href: '#contact' },
  ],

  about: {
    sectionLabel: '/SYS/ABOUT-ME -> /ABOUT-ME',
    headline: 'LEONHARD FRESACHER',
    avatarPath: 'public/avatar.png',
    avatarAlt: 'Profile image of Leonhard Fresacher',
    bio: [
      "Hi, I'm Leonhard Fresacher, a Computer Science student from Austria with a passion for low-level systems, embedded programming, and software development. I'm always eager to learn and dive into new concepts.",
      "Outside of coding, I'm a triathlete who spends a lot of time swimming, cycling, and occasionally running. I also love traveling and am always up for an adventure.",
    ],
    focusAreas: [
      {
        title: 'Low-Level Programming',
        detail: 'Experience with C/C++ and assembly-like languages for system-level programming.',
      },
      {
        title: 'Systems Programming',
        detail: 'Knowledge of operating systems, virtualization, concurrency, and persistence mechanisms. (#OSTEP)',
      },
      {
        title: 'Computer Architecture',
        detail: 'Understanding of computer organization and design principles such as CPU design, memory hierarchy, and instruction set architecture.',
      },
      {
        title: 'Simulation Development',
        detail: 'Experience in creating mathematical, physical and chemical simulations for demonstration purposes.',
      },
    ],
    specs: [
      { key: 'NAME', value: 'Leonhard Fresacher' },
      { key: 'ROLE', value: 'Computer Science Student' },
      { key: 'LOCATION', value: 'Austria, Tyrol (CET)' },
      { key: 'LANGUAGES', value: 'German (AT), English' },
      { key: 'INTERESTS', value: 'Coding, Sports, Music' },
    ],
    skills: [
      {
        category: 'LANGUAGES',
        items: ['C++', 'Go', 'Python', 'C', 'Java', 'C#', 'Shell'],
      },
      {
        category: 'DOMAINS',
        items: ['Low-Level Programming', 'Systems Programming', "Computer Architecture", "Simulation Development"],
      },
      {
        category: 'BEYOND CODE',
        items: ['Swimming', 'Cycling', 'Running', 'Skiing', 'Ski Touring', 'Inline Skating', 'Ice Skating'],
      }
    ],
  },

  projects: {
    sectionLabel: '/SYS/PROJECTS -> /PROJECTS',
    headline: 'PROJECTS',
    githubPinnedApi: 'https://pinned.berrysauce.dev/get/ohSystemmm',
    githubReposApi: 'https://api.github.com/users/ohSystemmm/repos?per_page=100&sort=updated',
    contributions: {
      apiUrl: 'https://github-contributions-api.jogruber.de/v4/ohSystemmm?y=last',
      fallbackTotal: 274,
      fallbackStart: '2025-12-14',
      fallbackLevels:
        '01000000000000000000000010400000000000030000001000001200100000000012000000000000100002000200000220000000000000000001000000100000000000003000000002000000000000010000040000200000001000001000000000000000000000000000000000000000000000000100000000000000000000000000000000000000000000000000000000040000100000000000000000000000000000000021001004432240421111224312101021000000',
    },
    allFallback: [
      {
        name: 'toolbox',
        displayName: 'toolbox',
        description: 'A lightweight open-source Windows CLI toolbox with an autoclicker, Spotify manager, to-do list, and YouTube downloader built with .NET 8.',
        language: 'C#',
        url: 'https://github.com/ohSystemmm/toolbox',
        updated: '2026-12-09',
      },
      {
        name: 'stoich-lab-qt',
        displayName: 'stoich-lab-qt',
        description: 'Interactive PySide6 desktop simulator for stoichiometry, reversible reactions, and mass-balance analysis.',
        language: 'Python',
        url: 'https://github.com/ohSystemmm/stoich-lab-qt',
        updated: '2026-12-05',
      },
      {
        name: 'mini-posix-sh',
        displayName: 'mini-posix-sh',
        description: 'A lightweight POSIX-style shell written in C++17, supporting pipelines, redirections, globbing, variable expansion, builtins, and interactive job control.',
        language: 'C++',
        url: 'https://github.com/ohSystemmm/mini-posix-sh',
        updated: '2026-12-04',
      },
      {
        name: 'ohsystemmm.github.io',
        displayName: 'portfolio-site',
        description: 'Custom ohSystemmm terminal portfolio for Leonhard Fresacher built with React and Vite.',
        language: 'JavaScript',
        url: 'https://github.com/ohSystemmm/ohsystemmm.github.io',
        updated: '2026-12-03',
      },
      {
        name: 'xvm',
        displayName: 'xvm',
        description: 'A virtual machine with an 8 Bit CPU, 16 Bit addressing, a built-in assembler, and a 64x64 framebuffer.',
        language: 'C++',
        url: 'https://github.com/ohSystemmm/xvm',
        updated: '2026-11-30',
      },
      {
        name: 'ani-track',
        displayName: 'ani-track',
        description: 'A terminal-based Go app for tracking and exporting anime, manga, and novel progress.',
        language: 'Go',
        url: 'https://github.com/ohSystemmm/ani-track',
        updated: '2026-11-24',
      },
      {
        name: 'pin-saver-cli',
        displayName: 'pin-saver-cli',
        description: 'Download and sync Pinterest board images from the command line using Go and the Pinterest API v5.',
        language: 'Go',
        url: 'https://github.com/ohSystemmm/pin-saver-cli',
        updated: '2026-11-23',
      },
      {
        name: 'binary-search-tree',
        displayName: 'binary-search-tree',
        description: 'A modern C++ Binary Search Tree implementation demonstrating duplicate-aware insertion and Tree Sort.',
        language: 'C++',
        url: 'https://github.com/ohSystemmm/binary-search-tree',
        updated: '2026-11-21',
      },
      {
        name: 'sorting-algorithms',
        displayName: 'sorting-algorithms',
        description: 'A collection of common sorting algorithm implementations in C and C++, with complexity comparisons for each method.',
        language: 'C++',
        url: 'https://github.com/ohSystemmm/sorting-algorithms',
        updated: '2026-11-21',
      },
      {
        name: 'ip-subnet-calc',
        displayName: 'ip-subnet-calc',
        description: 'A command-line IPv4 subnet calculator written in C++ with CIDR, netmask, and interactive input support.',
        language: 'C++',
        url: 'https://github.com/ohSystemmm/ip-subnet-calc',
        updated: '2026-11-21',
      },
      {
        name: 'ohSystemmm-doties',
        displayName: 'doties',
        description: 'Custom Hyprland desktop configuration files and automation scripts.',
        language: 'Shell',
        url: 'https://github.com/ohSystemmm/ohSystemmm-doties',
        updated: '2026-08-04',
      },
      {
        name: 'drone-syp-project',
        displayName: 'drone-syp-project',
        description: 'Python drone software & telemetry project.',
        language: 'Python',
        url: 'https://github.com/ohSystemmm/drone-syp-project',
        updated: '2026-06-16',
      },
      {
        name: 'Melodex',
        displayName: 'Melodex',
        description: 'A terminal based Musicplayer designed to play locally stored music.',
        language: 'Go',
        url: 'https://github.com/ohSystemmm/Melodex',
        updated: '2025-06-13',
      },
    ],
  },

  contact: {
    sectionLabel: '/SYS/CONTACT -> /CONTACT',
    headline: 'CONTACT ME',
    description:
      'Send a direct message using the form below, or reach out through any of the links below.',
    email: 'ohSystemmm@gmail.com',
    formEndpoint: '',
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        handle: 'ohSystemmm',
        url: 'https://github.com/ohSystemmm',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'Leonhard Fresacher',
        url: 'https://www.linkedin.com/in/leonhard-fresacher-9a3768355/',
      },
      {
        id: 'strava',
        label: 'Strava',
        handle: 'Leonhard Fresacher',
        url: 'https://www.strava.com/athletes/leo_fresi',
      },
      {
        id: 'email',
        label: 'Email',
        handle: 'ohSystemmm@gmail.com',
        url: 'mailto:ohSystemmm@gmail.com',
      },
    ],
  },
}

export default siteConfig