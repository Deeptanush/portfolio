/**
 * Game Designer Portfolio - Projects Data Store
 * Designer: Deep Tanush
 */

const PORTFOLIO_CONFIG = {
  designerName: "DEEP TANUSH",
  designerTitle: "GAME DESIGNER",
  selectedWorksSubtitle: "Selected Works",
  statusBadge: "AVAILABLE FOR ROLES // 2026",
  location: "REMOTE / ON-SITE",
  specialization: "3D Puzzle Systems • Level Architecture • Gameplay Mechanics",
  aboutShort: "Hey, I'm Deep Tanush — a game designer who likes turning messy whiteboard ideas into things people actually enjoy playing.",
  contacts: {
    email: "deeptanush55@gmail.com",
    phone: "+91 9848325520",
    itchio: "https://itiskiruhere.itch.io/ui",
    designerItchio: "https://deeptanush.itch.io",
    resumeUrl: "DeepTanush_Resume.pdf",
    resumePrintUrl: "resume.html"
  },
  resume: {
    name: "DEEP TANUSH",
    role: "GAME DESIGNER / LEVEL DESIGNER",
    email: "deeptanush55@gmail.com",
    phone: "+91 9848325520",
    location: "Hyderabad, India (Available for Remote / Relocation)",
    itchGame: "https://itiskiruhere.itch.io/ui",
    itchProfile: "https://deeptanush.itch.io",
    summary: "Game Designer and Level Designer pursuing a B.A. in Game Design at Backstage Pass Institute of Gaming. Built UI (Unwanted Internship), a shipped 3D mystery on itch.io, from first whiteboard flowcharts to final release. Currently prototyping BowShock, Slot Miner, and Elemental Duel in Unity.",
    skills: {
      gameDesign: [
        "Core Mechanic Prototyping",
        "3D Puzzle Progression & Logic",
        "Player Affordance & Visual Signifiers",
        "Cognitive Pacing & Difficulty Balancing",
        "Playtest Feedback Analysis & Telemetry"
      ],
      levelDesign: [
        "3D Spatial Layout & Architectural Flow",
        "Graybox Whiteboxing & Metric Blocking",
        "Sightline Staging & Player Funneling",
        "Environmental Narrative & Visual Landmarks",
        "Hub-and-Spoke Chamber Architectures"
      ],
      technical: [
        "Unity Engine (C# Scripting, Physics, Cinemachine)",
        "Unreal Engine 5 (Basics, Spatial Blocking)",
        "Blender (Level Blocking, Greybox Props)",
        "Version Control (Git)"
      ],
      collaboration: [
        "Cross-Disciplinary Team Collaboration",
        "Game Design Documents (GDD) & One-Pagers",
        "Logic Flowcharts & Puzzle Dependency Graphs",
        "Agile / Rapid Jam Prototyping"
      ]
    },
    education: [
      {
        institution: "Backstage Pass Institute of Gaming and Technology",
        degree: "Bachelor of Arts in Game Design",
        period: "2023 – 2027",
        details: "Specializing in game systems, mechanics architecture, 3D level design, Unity prototyping, and player psychology."
      },
      {
        institution: "Sri Chaitanya Junior College",
        degree: "Higher Secondary Education (Intermediate)",
        period: "2020 – 2023",
        details: "Mathematics, Physics, and Chemistry foundation."
      },
      {
        institution: "Faust High School",
        degree: "Secondary School Certificate (SSC)",
        period: "2007 – 2020",
        details: "Foundational education and creative problem-solving."
      }
    ],
    languages: [
      { name: "English", level: "Professional Working Proficiency" },
      { name: "Telugu", level: "Native / Bilingual" },
      { name: "Hindi", level: "Professional Working Proficiency" }
    ],
    projects: [
      {
        title: "UI (Unwanted Internship)",
        role: "Game Designer & Level Designer",
        engine: "Unity 3D",
        status: "Released on itch.io",
        link: "https://itiskiruhere.itch.io/ui",
        points: [
          "Designed 14 interconnected puzzles across 3 timelines (Past, Present, Future) linked by a central elevator hub, reusing one shared Lift + Stairs footprint to keep scope tight.",
          "Wrote the opening Collector dialogue, 5 faculty bios, 18 team easter eggs, and a fourth-wall Developer/Designer fail-state cutscene so players never get soft-locked.",
          "Built the 3x3 military rank Board Game math, Enigma cipher table, Chem Lab H2SO4 equation (+2 distractors), and drone-gated Art Room color puzzle.",
          "Managed room prop checklists (cutting non-essential props + noting lightweight shaders) and an 18-cue SFX tracker (17/18 completed) inside a 90% bespoke, zero-AI asset pipeline.",
          "Fixed real playtest issues: suggested an outline shader for interactables, shrunk the map & added sprinting for faster pacing, and upgraded clue hints across books, boards, and icons."
        ]
      }
    ],
    wipProjects: [
      {
        title: "BowShock",
        engine: "Unity 2D",
        status: "Work in Progress",
        desc: "Turn-based highland bow artillery with wind physics, destructible terrain craters, 3 arrow types (Broadhead, Split, Bomb), Online Match, VS AI (1v1 / 2v2), and 2P Hotseat."
      },
      {
        title: "Slot Miner",
        engine: "Unity 2D",
        status: "Work in Progress",
        desc: "Top-down slot-machine mining prototype: spin for tools like the Rusty Pickaxe or spawn slimes, mine gold ore, upgrade to Slot Mk.II, and slay 10 slimes to summon King Slime."
      },
      {
        title: "Elemental Duel",
        engine: "Unity 3D",
        status: "Work in Progress",
        desc: "3D cavern exploration paired with match-3 elemental duels—match gems to charge tiered Pyro Blast, Hydro Surge, Earth Barrier, and Lightning Bolt spells."
      }
    ]
  }
};

const PROJECTS_DATA = [
  {
    id: "ui-unwanted-internship",
    title: "UI ( Unwanted Internship )",
    subtitle: "Game Design • 3D Puzzle Mystery",
    category: "3D Puzzle Mystery & Drone Exploration",
    year: "2026",
    stageTag: "FLAGSHIP PROJECT",
    engineBadge: "UNITY // 3D",
    statusBadge: "PLAYABLE ON ITCH.IO",
    thumbnail: "assets/images/ui-cover.png",
    coverImage: "assets/images/ui-cover.png",
    heroImage: "assets/images/ui-cover.png",
    heroCaption: "UI (Unwanted Internship) — Autonomous AI Drone 'ALP-07' & Official Key Visual.",
    trailerEmbedUrl: "https://www.youtube.com/embed/KvcdGrKK1Cc",
    itchUrl: "https://itiskiruhere.itch.io/ui",
    meta: {
      role: "Game Designer",
      team: "5 Members (Deep Tanush, ITISKIRUHERE, Ananth, Saibharath2006, alphaemperor)",
      engine: "Unity",
      genre: "3D Sci-Fi Puzzle Mystery / Drone Exploration",
      timeline: "Game Jam to Polished Itch.io Release"
    },
    overview: "You thought you were taking a simple, well-deserved holiday wandering through an old, mysterious museum. Everything changes the moment you step into the elevator: the doors slam shut, the lights flicker, and 'The Collector' emerges from the shadows. His ultimatum: retrieve three lost relics scattered across three distinct timelines, or remain trapped forever. Armed with an autonomous AI Drone assistant, your wits, and a knack for decoding environmental puzzles, you must explore hidden chambers, decipher enigmatic documents, synthesize chemical solutions, and unlock the secrets of the timelines.",
    myDesign: "I served as the primary designer behind every system, puzzle dependency, narrative beat, level layout, and production document mapped out on the game's master whiteboard ('NAZI HQ:-'). My core design goal was to ensure UI (Unwanted Internship) never felt like three separate mini-rooms glued together—instead, I designed Past, Present, and Future to operate as a single interconnected puzzle machine where clues, items, and mechanical unlocks constantly cross eras.",
    myDesignExtended: [
      {
        heading: "Cross-Timeline Puzzle Architecture",
        text: "Rather than placing every clue in the same room as its lock, I deliberately built 14 puzzles wired across timelines via the central elevator nexus. Solving the Present Chem Lab's acid equation opens a jammed box in the Past; reading an encrypted string in the Future drives decryption on the Past Enigma Machine; discovering a Morse code poster in the Past reveals a hidden room behind the Present Principal's washroom; and beating a 2D box-pushing mini-game in the Future unlocks drone vision software needed to solve the Present Art Room puzzle. This keeps players thinking across time instead of brute-forcing one chamber."
      },
      {
        heading: "Diverse Deduction & Interaction Verbs",
        text: "To prevent puzzle fatigue, I intentionally mixed distinct cognitive and tactile verbs across every relic path: numerical hierarchy logic (the 3×3 military ranking Board Game using Soldat, Oberst, Gefreiter, G.Marschal, and Titler weights), symbol/letter cipher substitution (Enigma Machine), distractor-tested chemistry synthesis (SO3 + H2O → H2SO4), hidden-layer visual correlation (statue-to-color mapping), camera-angle silhouette alignment, a sliding tile lock (Swastika Puzzle), outfit/portrait matching, and lateral-thinking physical interactions like repeatedly turning a safe dial until it physically unscrews."
      },
      {
        heading: "AI Drone ('ALP-07') as a Puzzle Gate",
        text: "Instead of making the autonomous drone purely cosmetic, I tied it directly into progression and discovery. In the Present Art Room, the clue board intentionally conceals its shapes and colors at first—forcing the player to visit the Future, complete the 2D box-pushing software download puzzle, and return with upgraded drone vision to reveal the hidden clues. Combined with spatial reconnaissance across chambers, the drone links world exploration directly to puzzle payoff."
      },
      {
        heading: "Narrative Voice, Tone & Fail-State UX",
        text: "I wrote the full opening elevator script between the Player and 'The Collector' to turn an abduction hook into a darkly funny, relatable museum-holiday nightmare—keeping the player motivated through personality rather than exposition dumps. I also authored five fictional university lecturer bios (Sebastian Preetam, Dr. Sudheer Preuss, Prof. Bala Schneider, Dr. Lukas Swapnil, Dr. ASH Keller), wove 18 teammate/friend easter eggs into props and attendance records, and designed a fourth-wall 'Developer vs. Designer' cutscene that prevents players from getting soft-locked after repeated wire-cut failures."
      },
      {
        heading: "Production Ownership & Scope Discipline",
        text: "Beyond pure ideation, I maintained the game's room-by-room interactable prop checklists (explicitly tagging completed, partial, and cut assets), drafted lightweight geometry and shader specs for complex sci-fi props like the holographic table, built the 18-item interactive SFX tracker (17/18 completed), and logged playtest revision notes (green/red) so the 5-member team always had clear, actionable priorities."
      }
    ],
    gameplay: {
      summary: "First-person spatial investigation combining drone navigation, chemical reagent mixing, and mechanical decryptors.",
      highlights: [
        "AI Drone Reconnaissance: Deploy and direct an aerial drone to access inaccessible ducts, retrieve keys, and survey puzzle chambers.",
        "Cross-Timeline Deductions: Gather cipher stones, cassette tapes, and archival notes from one era to unlock mechanisms in another.",
        "Chemical Synthesis Station: Interactive laboratory puzzles requiring exact fluid ratios and reagent mixing.",
        "Meta UI Reference Puzzles: Innovative mechanics where user interface elements subtly inform in-world puzzle logic."
      ],
      media: [
        {
          src: "assets/images/ui-screenshot-7.png",
          caption: "Timeline III: The Futuristic Executive Chamber — Holographic terminals and security core."
        },
        {
          src: "assets/images/ui-screenshot-3.png",
          caption: "Timeline II: The Chemical Laboratory — Interactive beakers, microscopes, and reagent mixing puzzle bench."
        },
        {
          src: "assets/images/ui-screenshot-2.png",
          caption: "Timeline I: The Retro Investigation Bunker — Reel-to-reel tape decks, microfilm lightboxes, and conspiracy corkboard."
        },
        {
          src: "assets/images/ui-screenshot-5.png",
          caption: "The Museum Art Wing — Classical sculpture alignments, easel portraits, and pedestal riddle box."
        },
        {
          src: "assets/images/ui-screenshot-6.png",
          caption: "Mainframe Server Core — High-voltage server racks and holographic workstation terminal."
        },
        {
          src: "assets/images/ui-screenshot-1.png",
          caption: "Underground Armory & Vault — Secured crate storage and historical cipher mechanisms."
        }
      ]
    },
    levelDesign: {
      summary: "All three eras—Past (NAZI HQ), Present (College), and Future (ANTI-NAZI HQ)—are built on one deliberately shared architectural footprint anchored by the Lift, Stairs, and central corridor. Reusing the spatial skeleton cut triple-layout overhead while turning time travel itself into an intuitive memory mechanic: once a player learns where a room sits in one era, they immediately feel the uncanny echo of what it became in another.",
      paragraphs: [
        "Spatial Anchoring & Cognitive Wayfinding: The central corridor acts as the primary navigation spine, with the Lift and Stairs locked in identical coordinates across all three timelines. Because every timeline descent drops players back into the same orientation, zero screen space is wasted on minimaps or glowing breadcrumb trails—environmental landmarks and era-specific lighting instantly communicate both where you are and when you are.",
        "Sightline Staging & First-Frame Readability: Doorways and key prop clusters are staged directly along entry sightlines so players register primary interactables the moment they enter a room. In the Past Military Intelligence chamber, the corkboard, Enigma station, and light table anchor the walls around a clean central movement path. In the Present Art Room, open floor circulation centers attention on the pedestal and statue trio. In the Future Control Room, high-contrast emissive terminals frame the holographic table so players read focal points from across the corridor.",
        "Pacing & Contrast Between Chambers: Early playtests showed the initial layout felt too vast to explore, so I tightened the footprint by removing unnecessary filler spaces and added sprinting to speed up backtracking between timelines. Each era also shifts architectural mood to match its puzzle pace: Past chambers feel compressed, concrete, and investigative—tuned for slow document reading, wire inspection, and cipher decoding. Present rooms feel brighter, wider, and more academic—moving players between open lecture seating, a structured lab bench, a hidden washroom-to-secret-room reveal, and a spacious gallery. Future chambers open into crisp, neon-trimmed cybernetic spaces designed for high-stakes wire-cutting, camera-feed synthesis, and vertical drone scouting.",
        "Hidden Spaces & Vertical Curiosity: To reward thorough observation without confusing normal flow, secondary spaces sit directly behind believable everyday geometry—such as pushing a button on top of the commode in the Present Principal's washroom to enter the Morse-code-gated secret room housing the Mudra box, or directing the camera and drone views toward elevated conduits and angled screens."
      ],
      roomMatrix: [
        {
          slot: "Command / Main Wing",
          past: "Operations Room — Tactical map table, rotary phone, radio receiver & filing cabinets",
          present: "Lecture Hall — Digital podium, projectors, seating desks & staff book (Principal photo clue)",
          future: "Control Room — Central holographic table (low-poly shader), angled consoles & wall monitors"
        },
        {
          slot: "Research / Puzzle Wing",
          past: "Military Intelligence — Enigma cipher machine, light table, pinboard & reel-to-reel recorder",
          present: "Chem Lab — Fume hood, precision scale, lab bench & H2SO4 mixing formula board",
          future: "Hack Lab — Supercomputer array, soldering station, data-transmitters & 3D bio-nanotech printer"
        },
        {
          slot: "Authority / Secret Wing",
          past: "Director Room — Mahogany desk, framed portrait, locked wall safe & personal journal",
          present: "Principal Room — Face-scanner door, executive desk, washroom & concealed Morse secret room",
          future: "Head Room — Resistance holo-portraits, armor-plated suit rack & comms pod"
        },
        {
          slot: "Signature Relic Wing",
          past: "Armory Room — Locked 2-key crate, rifle racks, grenades, armorer's logbook & safe dial",
          present: "Art Room — Collage table, corkboard, statue trio (human/horse/plant) & ink-filler box puzzle",
          future: "The Aegis Force — Override data pad, EMP grenade, drone core & robotic production showcase"
        },
        {
          slot: "Social / Narrative Wing",
          past: "Staff Room — Bunk beds, footlockers, typewriter, mail rack & stove",
          present: "Auditorium / Cafeteria* — Easels, clay bench & optional filler cafeteria props (*cut if unneeded)",
          future: "The Hive Common — Graffiti-tagged resistance hub, campaign kiosk & broadcast screen"
        }
      ],
      highlights: [
        "Central Elevator Hub: High-tension narrative nexus where The Collector frames each relic descent while resetting player orientation.",
        "Past (NAZI HQ): Tight, high-density concrete chambers optimized for close-range document inspection, Enigma cipher work, and tactile crate/safe puzzles.",
        "Present (College): Brighter tiled chambers transitioning from structured academic investigation (Lecture Hall / Chem Lab) to open gallery observation (Art Room) and a hidden washroom reveal.",
        "Future (ANTI-NAZI HQ): High-contrast cybernetic architecture with clean lane readability, glowing focal terminals, camera-alignment screens, and drone-assisted sightlines."
      ],
      media: [
        {
          src: "assets/images/ui-screenshot-2.png",
          caption: "Level Flow & Sightline Staging: The Retro Investigation Chamber arranged so player sightlines immediately identify key interactable desks upon entry."
        },
        {
          src: "assets/images/ui-screenshot-5.png",
          caption: "Spatial Layout: The Gallery Chamber utilizing open floor space and clear line-of-sight to the central pedestal puzzle."
        }
      ]
    },
    process: {
      summary: "Every planning artifact below—concept scripts, multi-timeline floorplans, puzzle dependency charts, cipher/math breakdowns, prop & SFX checklists, and playtest revision logs—was authored by Deep Tanush on the project design whiteboard ('NAZI HQ:-') from initial concept through final itch.io release.",
      highlights: [
        "Concept & Narrative: Authored the elevator intro script, 3-era world setting (Past: NAZI HQ, Present: College, Future: ANTI-NAZI HQ), 5 faculty bios, 18 team easter eggs, and the fourth-wall Developer/Designer fail-state cutscene.",
        "Spatial Layout Evolution: Iterated a single shared corridor + lift/stairs footprint from a raw monochrome blockout into schematic room plans and furnished top-down maps across all 3 timelines.",
        "Cross-Timeline Puzzle Web: Architected 14 interconnected puzzles across Past, Present, and Future with explicit cross-era clue bridges and zero dead ends.",
        "Mechanics & Math Design: Built the 3x3 rank-hierarchy Board Game, Enigma cipher lookup table (with team references like KIRU & KRIS), Chem Lab H2SO4 equation + distractors, and Art Room color-statue mapping.",
        "Scope & Audio Pipeline: Managed room-by-room interactable prop checklists (cutting non-essential assets and simplifying hero geometry), plus an 18-cue SFX checklist (17/18 completed).",
        "Playtest & Clue Iteration: Logged blind-playtest friction and updated signifiers—adding bird's-eye color hints, photo-backed book clues, Chem Lab board formulas, SOS Morse hints, and drone/hologram icons."
      ],
      media: [],
      stages: [
        {
          id: "stage-01",
          step: "STAGE 01",
          phase: "CONCEPT & NARRATIVE",
          title: "Worldbuilding, Dialogue & Fourth-Wall Fail-State UX",
          summary: "Established the core hook—a holiday museum trip hijacked by 'The Collector' inside a locked elevator—forcing the player across three eras: Past (NAZI HQ), Present (College), and Future (ANTI-NAZI HQ). Wrote the opening dialogue, environmental lore for 5 university lecturers, and 18 teammate/friend easter eggs (attendance sheets, statues, props).",
          details: [
            "Elevator Opening Script: Sets the sarcastic, comedic tone between the Player and The Collector while framing the three-relic ultimatum (Titler Pistol, Titler Badge, Titler Pendant).",
            "Fourth-Wall Fail Cutscene: Designed a meta conversation between the 'Developer' and 'Designer' if a player fails the Future wire-cut override twice—humorously acknowledging the mistake and allowing progression instead of soft-locking the player.",
            "Environmental Storytelling: Authored 5 fictional lecturer profiles (Sebastian Preetam, Dr. Sudheer Preuss, Prof. Bala Schneider, Dr. Lukas Swapnil, Dr. ASH Keller) and world notes explaining how The Aegis Force robots and The Hive Common resistance hub evolved."
          ],
          callouts: [
            { label: "Eras Designed", value: "3 Timelines" },
            { label: "Faculty Bios Written", value: "5 Characters" },
            { label: "Team Easter Eggs", value: "18 References" }
          ],
          media: [
            {
              src: "assets/images/process/wb-script-elevator.png",
              tag: "OPENING SCRIPT",
              caption: "Drafted elevator intro dialogue between the Player and The Collector establishing tone, humor, and the 3-relic objective.",
              paper: true
            },
            {
              src: "assets/images/process/wb-script-meta-fail.png",
              tag: "FAIL-STATE UX",
              caption: "Fourth-wall Developer vs. Designer cutscene script written so players who repeatedly fail the wire-cut puzzle aren't permanently blocked.",
              paper: true
            }
          ]
        },
        {
          id: "stage-02",
          step: "STAGE 02",
          phase: "LEVEL ARCHITECTURE",
          title: "Raw Blockout → Multi-Timeline Floorplan Evolution",
          summary: "Instead of building three unrelated maps, designed one reusable architectural footprint anchored by the Lift, Stairs, and central corridor. Re-purposed every room slot across Past, Present, and Future so players recognize spatial landmarks instantly while each era feels dramatically different.",
          details: [
            "Corridor-Anchor Evolution: Operations Room (Past) ↔ Lecture Hall (Present) ↔ Control Room (Future).",
            "Tech & Science Wing: Military Intelligence Room (Past) ↔ Chem Lab (Present) ↔ Hack Lab (Future).",
            "Leadership & Secret Access: Director Room (Past) ↔ Principal Room + Washroom Secret Room (Present) ↔ Head Room (Future).",
            "Primary Feature Wing: Armory Room (Past) ↔ Art Room (Present) ↔ The Aegis Force (Future), paired with Staff Room ↔ Auditorium / Cafeteria ↔ The Hive Common."
          ],
          callouts: [
            { label: "Shared Footprint", value: "Lift + Stairs Anchor" },
            { label: "Layout Passes", value: "Blockout → Schematic → Top-Down" },
            { label: "Room Mapping", value: "5 Core Slots × 3 Eras" }
          ],
          flowStrip: {
            title: "SPATIAL DESIGN PROGRESSION",
            steps: [
              {
                label: "2A // RAW BLOCKOUT",
                src: "assets/images/process/wb-blockout-raw.png",
                caption: "Initial monochrome corridor and room-adjacency blockout testing proportions and doorway sightlines."
              },
              {
                label: "2B // MULTI-ERA SCHEMATICS",
                src: "assets/images/process/wb-floorplan-schematics.png",
                caption: "Color-coded schematic iterations mapping Past, Present, and Future room purposes onto the identical structural grid (pink stars mark relic rooms)."
              }
            ]
          },
          eraRenders: [
            {
              era: "PAST // NAZI HQ",
              src: "assets/images/process/wb-topdown-past.png",
              caption: "Furnished top-down concept layout: Operations Room, Military Intelligence, Director Room, Armory Room, and Staff Room."
            },
            {
              era: "PRESENT // COLLEGE",
              src: "assets/images/process/wb-topdown-present.png",
              caption: "Furnished top-down concept layout: Lecture Hall, Chem Lab, Principal Room (with concealed washroom room), Art Room, and Auditorium."
            },
            {
              era: "FUTURE // ANTI-NAZI HQ",
              src: "assets/images/process/wb-topdown-future.png",
              caption: "Furnished top-down concept layout: Control Room, Hack Lab, Head Room, The Aegis Force, and The Hive Common."
            }
          ]
        },
        {
          id: "stage-03",
          step: "STAGE 03",
          phase: "PUZZLE ARCHITECTURE",
          title: "Flow Of The Game — 14 Interconnected Cross-Timeline Puzzles",
          summary: "Drafted a 14-puzzle master inventory and mapped every dependency into the full 'Flow Of The Game' chart. Deliberately intertwined all three timelines so players travel back and forth through the elevator nexus instead of clearing one era at a time.",
          details: [],
          bridges: [
            { route: "PRESENT → PAST", desc: "Chem Lab acid formula (SO3 + H2O → H2SO4) unlocks the jammed box holding Armory Key #1." },
            { route: "PRESENT → PAST", desc: "Military ranking book informs the 3×3 Board Game hierarchy puzzle for Armory Key #2." },
            { route: "FUTURE → PAST", desc: "Encrypted code seen on a Future screen is deciphered on the Past Enigma Machine to unlock the padlock." },
            { route: "PAST → PRESENT", desc: "Morse code on a Past poster unlocks the secret room behind the Present Principal's washroom." },
            { route: "FUTURE → PRESENT", desc: "2D box-pushing mini-game in the Future downloads drone vision software to reveal hidden Art Room board clues." },
            { route: "PAST → FUTURE", desc: "Past wire-cut hint guides Future power stabilization (with fail cutscene), unlocking the camera-alignment key." }
          ],
          media: [
            {
              src: "assets/images/process/wb-puzzle-ideas.png",
              tag: "14-PUZZLE MASTER LIST",
              caption: "Original whiteboard inventory listing all 14 puzzles tagged by era: (Pa) Past, (Pr) Present, (F) Future, and cross-era arrows.",
              paper: true
            },
            {
              src: "assets/images/process/wb-flowchart-full.png",
              tag: "FULL DEPENDENCY CHART",
              caption: "Complete 'Flow Of The Game' master chart linking Past (Titler Pistol), Present (Titler Badge), and Future (Titler Pendant). Click to zoom.",
              paper: true
            }
          ],
          eraCharts: [
            {
              era: "PAST // TITLER PISTOL",
              src: "assets/images/process/wb-flowchart-past.png",
              caption: "Past relic flowchart: Armory Crate (2 keys: Acid Box + Board Game) → Enigma Padlock → Unscrewing Safe Dial → Titler Pistol."
            },
            {
              era: "PRESENT // TITLER BADGE",
              src: "assets/images/process/wb-flowchart-present.png",
              caption: "Present relic flowchart: Lecture Hall Photo → Face Scanner → Washroom Morse Secret Room → Future 2D Drone Software → Art Room Ink Puzzle → Sonnenrad Mudra → Titler Badge."
            },
            {
              era: "FUTURE // TITLER PENDANT",
              src: "assets/images/process/wb-flowchart-future.png",
              caption: "Future relic flowchart: Wire Cut Power Stabilization (with fail cutscene branch) → Camera Key Alignment → Swastika Sliding Tile Puzzle → Crystal Pedestal → Hologram Outfit Match → Titler Pendant."
            }
          ]
        },
        {
          id: "stage-04",
          step: "STAGE 04",
          phase: "MECHANICS & MATH",
          title: "Puzzle Logic, Ciphers & Deduction Rules",
          summary: "Designed and balanced each individual puzzle's exact ruleset, numeric answer key, and distractor clues directly on the whiteboard before building it in Unity.",
          details: [
            "Board Game (Past): Ranked military officials onto a 3×3 grid using numeric weights from the Honor Board—Soldat (-1), Oberst (0), Gefreiter (+1), G.Marschal (+2), Titler (+3)—mapped across 9 named officials (Titler, Ubhan, Sushe, Ulrich, Thamgou, Sawhethi, Niel keth, Sigo, Chin Pal).",
            "Enigma Machine (Past): Authored encrypted-to-decrypted cipher strips (e.g., JFHF → KGOG, XTMZ → DVSH, GKED → KRIS, and target answer XWVT → BDKV) while sneaking team names like KIRU and KRIS into the lookup table.",
            "Chem Lab Reaction (Present → Past): Balanced the target equation (SO3 + H2O → H2SO4) alongside two deliberate distractor equations (SO3 + MgO → MgSO4 and H2O + CaO → Ca(OH)2) so players read carefully rather than guessing.",
            "Art Room Ink-Filler (Present): Mapped hidden statue clues revealed only after downloading drone vision software—Human (Orange), Horse (Black), Plant (Blue)—to unlock the Sonnenrad Mudra.",
            "Tactile & Lateral-Thinking Setpieces: Safe dial that physically unscrews when turned, multi-monitor camera feeds aligning to form a key silhouette, Swastika sliding-tile lock, crystal pedestal rotation, and hologram outfit matching (hat, mustache, outfit)."
          ],
          media: [
            {
              src: "assets/images/process/wb-puzzle-boardgame.png",
              tag: "RANKING MATRIX",
              caption: "Board Game (Pa): Official ranking weights, 3×3 target grid answer key (+3/+1/+2, 0/-1/-1, -1/0/-1), and all 9 named officers.",
              paper: true
            },
            {
              src: "assets/images/process/wb-puzzle-enigma.png",
              tag: "ENIGMA CIPHER",
              caption: "Enigma Machine (Pa): Researched Codes screen layout, shift mappings, and decrypted output table (=BRAT, =KIRU, =KGOG, =DKRY, =BDKV, =DVSH, =KRIS, =SRBT).",
              paper: true
            },
            {
              src: "assets/images/process/wb-puzzle-art.png",
              tag: "COLOR MAPPING",
              caption: "Art Puzzle (Pr): Answer key correlating the three statue subjects to ink-filler colors—human (orange), horse (black), plant (blue).",
              paper: true
            }
          ]
        },
        {
          id: "stage-05",
          step: "STAGE 05",
          phase: "PROTOTYPING",
          title: "Early In-Engine Prototypes, 3D WIP Models & UV-Checker Tests",
          summary: "Translated the whiteboard layouts, puzzle dependencies, and interaction rules into early playable Unity builds and custom 3D prop assets—progressing from raw greybox/whitebox room blockouts and clay/color-ID models into UV-checker verification, in-engine hologram UI testing, and final textured setpieces like the central Elevator Nexus.",
          details: [
            "Room Whiteboxing: Blocked out room dimensions, wall heights, and crate footprints directly in Unity to test first-person scale and sightlines before art production.",
            "Hero Puzzle Props (Clay & Color-ID): Modeled key interactive contraptions—the Enigma Cipher Machine, Mudra Box & Sonnenrad Mudra relic, sliding 3×3 pedestal, and Armory weapon/crate sets—in Blender before texturing.",
            "In-Engine UV & Hologram Tests: Imported exploded Armory crate/safe/pistol sets, directional 3×3 hologram UI controls, and the Future workstation console into Unity with UV-checker grids to validate texel density, animations, and shader readability.",
            "Central Hub Finalization: Textured the wood-panel and brushed-brass Elevator Nexus with separated doors ready for opening/closing transition animations between timelines."
          ],
          isPrototypeSlot: true,
          prototypeMedia: [
            {
              src: "assets/images/process/proto-01-unity-whitebox.png",
              tag: "01 // UNITY WHITEBOX",
              caption: "Early room blockout in Unity testing walls, doorway width, floor footprint, and placeholder crate placement."
            },
            {
              src: "assets/images/process/proto-06-armory-crate-uv.jpg",
              tag: "02 // EXPLODED UV TEST",
              caption: "Armory Crate nested puzzle assembly—outer 2-key crate, inner padlock box, unscrewing dial safe, and Titler Pistol—during UV-checker layout."
            },
            {
              src: "assets/images/process/proto-05-enigma-model.jpg",
              tag: "03 // ENIGMA WIP MODEL",
              caption: "Detailed untextured clay model of the Past Enigma Cipher Machine with hinged lid, internal wiring, rotors, lampboard, and key array."
            },
            {
              src: "assets/images/process/proto-04-grid-pedestal.jpg",
              tag: "04 // PEDESTAL BLOCKOUT",
              caption: "Color-ID blockout model of the 3×3 interactive vertical puzzle pedestal used to validate sliding/rising block clearances."
            },
            {
              src: "assets/images/process/proto-02-mudra-box-closed.png",
              tag: "05 // MUDRA BOX (CLOSED)",
              caption: "Early 3D model of the Present secret-room Mudra Box showing the 3 recessed top slots and front latch."
            },
            {
              src: "assets/images/process/proto-03-mudra-box-open.jpg",
              tag: "06 // MUDRA BOX (OPEN)",
              caption: "Open-state test of the Mudra Box cradling the sculpted Sonnenrad Mudra relic earned from the Art Room puzzle."
            },
            {
              src: "assets/images/process/proto-08-armory-weapons.jpg",
              tag: "07 // ARMORY ASSET SHEET",
              caption: "Color-ID prop pass for the Past Armory Room: stick/fragmentation grenades, pistols, knives, and rifle variants with detached magazines."
            },
            {
              src: "assets/images/process/proto-07-hologram-ui.jpg",
              tag: "08 // HOLOGRAM UI TEST",
              caption: "In-engine Unity prototype of the 3×3 directional arrow hologram interface and physical button console over a UV-checker test floor."
            },
            {
              src: "assets/images/process/proto-09-future-console-uv.jpg",
              tag: "09 // CONSOLE SHADER WIP",
              caption: "Future sci-fi workstation console tested against UV-checker walls with emissive side strips, animated robotic arm, and cyan hologram silhouette."
            },
            {
              src: "assets/images/process/proto-10-elevator-nexus.jpg",
              tag: "10 // ELEVATOR NEXUS",
              caption: "Textured central Elevator Hub featuring warm wood paneling, patterned marble flooring, and detached brushed-brass doors for transition animations."
            }
          ]
        },
        {
          id: "stage-06",
          step: "STAGE 06",
          phase: "SCOPING & AUDIO",
          title: "Prop Checklists, Performance Optimization & SFX Pipeline",
          summary: "Tracked every room's interactable props, explicitly cut low-impact assets to protect the schedule, noted lightweight shader tricks for performance, and maintained an 18-item interactive SFX checklist.",
          details: [
            "Lightweight Geometry Notes: Scoped the Future Control Room's holographic table as a chamfered cylinder + glowing semi-transparent blue disc using a basic shader instead of heavy geometry; kept Terminal Consoles and Monitors as clean low-poly boxes with emissive faceplates.",
            "Smart Scope Cuts (Marked ❌): Dropped the Shredder (Military Intelligence), Document Camera / Visualizer (Lecture Hall), Centrifuge Machine (Chem Lab), Cybernetic Neural-Link Chair (Hack Lab), and Padded Lounge Armchair (The Hive Common). Marked the entire Cafeteria as optional filler.",
            "Interactable Audio Checklist (17/18 ✅): Acid melting, lever, lock opening, crate opening, chemical reaction, sci-fi box open, dustbin open, button, door sliding, decline/accept tones, wood sliding, wire cut, emergency alarm, screw turn, dip, lift moving, and lift opening (only 'box moving' remained pending)."
          ],
          scopeMatrix: {
            shipped: [
              "Enigma Machine & Light Table",
              "Tactical Map, Radio & Filing Cabinet",
              "Armory Crates, Rifles & Logbook",
              "Fume Hood, Precision Scale & Lab Bench",
              "Executive Desks, Safes & Washroom Mirror",
              "Holographic Table, Supercomputer & EMP Pod"
            ],
            pending: [
              "Decanter & Crystal Glasses (Director)",
              "Decrypted Memory Drive Station (Hack Lab)",
              "Private Secure Comms Pod (Head Room)",
              "Box Moving SFX Cue"
            ],
            cut: [
              "Shredder (Military Intelligence)",
              "Document Camera / Visualizer (Lecture Hall)",
              "Centrifuge Machine (Chem Lab)",
              "Neural-Link Diagnostics Chair (Hack Lab)",
              "Padded Lounge Armchair (The Hive Common)",
              "Cafeteria Props (Marked Filler / Not Required)"
            ]
          },
          media: [
            {
              src: "assets/images/process/wb-sfx-checklist.png",
              tag: "SFX TRACKER // 17/18",
              caption: "Production audio checklist verifying tactile sound feedback across interactions—17 completed cues and 1 remaining ('box moving').",
              paper: true
            }
          ]
        },
        {
          id: "stage-07",
          step: "STAGE 07",
          phase: "ITERATION & RELEASE",
          title: "Playtest Feedback, Clue Revisions & Final Itch.io Launch",
          summary: "Used playtest feedback and a color-coded whiteboard revision log (green = updated, red = still needed) to close clarity gaps across puzzles before shipping the 993 MB standalone Windows build on itch.io.",
          details: [
            "Chem Lab Board Formula Added: Placed explicit mixing equations directly on the board (SO3 + H2O → H2SO4 plus distractors SO3 + MgO → MgSO4 and H2O + CaO → Ca(OH)2) so players could deduce the acid recipe in-room.",
            "Visual Hint Upgrades: Updated book hints with photos, flagged 'Need bird's-eye view' on the board color hint and updated it, and flagged the Enigma puzzle text where extra clarity was still needed.",
            "Extra Spatial Signifiers & Visibility: Added the SOS Morse code hint, Board Game hint in the book, Drone symbol directly on the Art Puzzle (signaling drone vision use), and Hologram puzzle icons—plus suggested an outline shader so players could clearly spot interactable objects.",
            "Map Scale & Pacing Pass: After the map felt overly vast during exploration, redesigned it to be more compact by removing unnecessary spaces and added sprinting to keep cross-timeline backtracking snappy.",
            "Final Build: Shipped UI (Unwanted Internship) on itch.io with 90% bespoke custom 3D assets (zero generative AI) and an accompanying YouTube gameplay trailer."
          ],
          revisionLog: [
            { item: "Book hints with photos", status: "UPDATED", tone: "done" },
            { item: "Board color hint (Need bird's-eye view)", status: "FLAGGED → UPDATED", tone: "done" },
            { item: "Enigma puzzle text", status: "NEED TEXT", tone: "warn" },
            { item: "H2SO4 Chem Lab board mixing hint + 2 distractors", status: "ADDED", tone: "done" },
            { item: "SOS hint in Morse code", status: "ADDED", tone: "done" },
            { item: "Board Game hint in book", status: "ADDED", tone: "done" },
            { item: "Drone symbol on Art Puzzle & Hologram icons", status: "ADDED", tone: "done" }
          ],
          media: [
            {
              src: "assets/images/process/wb-playtest-revisions.png",
              tag: "REVISION LOG",
              caption: "Original whiteboard playtest revision notes—green marks updated clue passes and red flags outstanding items like 'Need birds eye view' and 'Need Text'.",
              paper: true
            }
          ]
        }
      ]
    },
    problemsSolutions: {
      summary: "Every multi-timeline puzzle game hits friction between ambition, player clarity, and small-team scope. Below are the eight real design problems encountered while building UI (Unwanted Internship)—drawn from the project whiteboard and live playtesting—alongside the exact solutions engineered to fix them.",
      items: [
        {
          number: "01",
          category: "SCOPE & LEVEL ARCHITECTURE",
          problem: "Designing three completely separate historical eras (Past, Present, and Future) risked tripling modeling, layout, and QA workload for a 5-member team.",
          solution: "Built all three eras on one shared architectural footprint anchored by the Lift, Stairs, and central corridor—re-purposing each room slot and prop set instead of modeling three unrelated maps. Also trimmed low-impact props directly from room checklists (Shredder, Document Camera, Centrifuge, Neural-Link Chair, Lounge Armchair) and flagged the Cafeteria as optional filler.",
          impact: "Kept production achievable on schedule while making time travel feel uncanny and easy to navigate without minimaps."
        },
        {
          number: "02",
          category: "FAIL-STATE & SOFT-LOCK UX",
          problem: "In the Future power-stabilization wire-cut puzzle, cutting the wrong wire despite the Past-timeline hint risked frustrating players or trapping them in a repetitive fail loop.",
          solution: "Designed a narrative-integrated safety net: if the player fails the wire-cut override repeatedly, a fourth-wall 'Developer vs. Designer' cutscene plays—playfully roasting the mistake while referencing the game's own hint—and then lets the player move forward to the camera-alignment puzzle.",
          impact: "Eliminated hard soft-locks, protected player pacing, and turned a potential frustration point into one of the game's most memorable comedic moments."
        },
        {
          number: "03",
          category: "CLUE READABILITY & PLAYER FRICTION",
          problem: "Cross-timeline puzzles naturally raise the risk of players missing crucial hints—specifically flagged on the whiteboard revision log (book hints lacking visual references, the Art Room board color hint needing a clearer angle, and Enigma clue text needing polish).",
          solution: "Executed a targeted signifier pass: updated book hints with direct photos, flagged and revised the board color hint for a bird's-eye view, added an SOS Morse code hint, placed the Board Game hint inside an in-world book, added a Drone symbol right onto the Art Puzzle, and added clear Hologram puzzle icons.",
          impact: "Made cross-era puzzle logic discoverable through environmental cues rather than forcing players to guess or abandon the game."
        },
        {
          number: "04",
          category: "PUZZLE BALANCE & GUESSABILITY",
          problem: "In the Present Chem Lab acid puzzle, giving players only the target formula (SO3 + H2O → H2SO4) made the interaction trivial, while hiding it completely made it unfair.",
          solution: "Placed the exact target reaction right on the Chem Lab board alongside two realistic distractor equations (SO3 + MgO → MgSO4 and H2O + CaO → Ca(OH)2), forcing players to read labels carefully and synthesize deliberately before carrying the acid into the Past.",
          impact: "Balanced cognitive challenge with fairness—zero trial-and-error guessing while keeping all information visible in-room."
        },
        {
          number: "05",
          category: "MECHANIC GATING & DRONE PURPOSE",
          problem: "The AI Drone companion and the Art Room ink-filler puzzle risked feeling disconnected from the core loop—just a visual gimmick rather than a necessary puzzle tool.",
          solution: "Deliberately hid the Art Room board's shapes and colors at game start and tied their visibility to a drone vision software download earned inside a Future 2D box-pushing mini-game. Players naturally learn both systems together and experience an 'aha!' return trip to the Present.",
          impact: "Turned the drone into an indispensable progression mechanic and gave players a memorable shift between 3D exploration and 2D puzzle play."
        },
        {
          number: "06",
          category: "3D PERFORMANCE & ASSET COMPLEXITY",
          problem: "High-detail futuristic rooms (like the Control Room's holographic table, consoles, and wall monitors) risked unnecessary polygon bloat and slow turnaround for the 3D artists.",
          solution: "Authored lightweight technical breakdowns directly in the whiteboard checklist: built the holographic table as a simple chamfered cylinder with a semi-transparent emissive blue disc shader, and designed terminal consoles and monitors as clean inclined/rounded boxes with emissive faceplates.",
          impact: "Achieved strong sci-fi readability and crisp lighting contrast while keeping the 90% bespoke custom asset pipeline fast and performant."
        },
        {
          number: "07",
          category: "OBJECT AFFORDANCE & VISIBILITY",
          problem: "Players were unable to reliably find interactable objects inside the detailed 3D rooms, causing them to walk past key puzzle props and miss important clues.",
          solution: "Suggested implementing an outline shader to visually highlight interactable objects against the background environment without cluttering the screen with bulky UI prompts.",
          impact: "Improved object discoverability and interaction confidence while keeping the game's clean, grounded visual atmosphere intact."
        },
        {
          number: "08",
          category: "MAP SCALE & TRAVERSAL PACING",
          problem: "The early map layout felt too huge and vast to explore, dragging out backtracking between clues and slowing down overall puzzle pacing.",
          solution: "Redesigned the map to be tighter and smaller by removing unnecessary empty spaces, and added a sprinting mechanic so players can move quickly across corridors and rooms.",
          impact: "Eliminated dead walking time, tightened exploration rhythm, and kept player focus on solving cross-timeline puzzles."
        }
      ]
    },
    finalResult: {
      summary: "Released as a standalone 993 MB Windows title on itch.io, featuring immersive 3D puzzle systems, environmental mystery, and atmospheric cohesion.",
      metrics: [
        { label: "Release Format", value: "PC (Windows)" },
        { label: "Custom 3D Assets", value: "90% Bespoke" },
        { label: "Timelines Explored", value: "3 Eras" }
      ],
      links: [
        { label: "Play Game on Itch.io", url: "https://itiskiruhere.itch.io/ui" },
        { label: "Watch YouTube Gameplay Trailer", url: "https://www.youtube.com/watch?v=KvcdGrKK1Cc" }
      ]
    }
  }
];

// Timeline sub-chambers for the rich homepage showcase
const TIMELINE_CHAMBERS = [
  {
    number: "TIMELINE I",
    title: "The Retro Bunker & Archive",
    roleNote: "Audio deduction & archival cryptography",
    image: "assets/images/ui-screenshot-2.png",
    description: "Reel-to-reel magnetic tape playback, corkboard conspiracy deduction, and classified documents hidden behind reinforced blast doors."
  },
  {
    number: "TIMELINE II",
    title: "The Academy & Chemistry Lab",
    roleNote: "Fluid mechanics & statue observation",
    image: "assets/images/ui-screenshot-3.png",
    description: "Precision chemical synthesis bench, microscope inspection, and classical art wing pedestal alignments."
  },
  {
    number: "TIMELINE III",
    title: "The Collector's Cybernetic Core",
    roleNote: "Holographic consoles & drone navigation",
    image: "assets/images/ui-screenshot-7.png",
    description: "High-voltage mainframe servers, glowing cybernetic executive consoles, and high-tech timeline extraction nodes."
  }
];

// Work-in-Progress Projects displayed on the homepage
const WIP_PROJECTS = [
  {
    id: "wip-bowshock",
    title: "BowShock",
    tag: "2D ARTILLERY",
    status: "WORK IN PROGRESS",
    gif: "assets/images/wip/bowshock.gif",
    caption: "BowShock — Highland Bow Artillery (sped-up Unity prototype recording showing wind physics, destructible hills, and split/bomb arrows).",
    meta: "Game Design • Unity 2D",
    description: "Turn-based highland bow artillery with wind physics, destructible terrain craters, and 3 arrow types (Broadhead, Split, Bomb). Built with Online Match, VS AI (1v1 / 2v2), and 2P Hotseat modes."
  },
  {
    id: "wip-slotminer",
    title: "Slot Miner",
    tag: "ACTION / SYSTEMS",
    status: "WORK IN PROGRESS",
    gif: "assets/images/wip/slotminer.gif",
    caption: "Slot Miner — Top-down Unity prototype (sped-up recording showing slot spins, gold mining, slime combat, and rig upgrades).",
    meta: "Game Design • Unity 2D",
    description: "Spin a 3-reel slot rig to pull gear like the Rusty Pickaxe or spawn slimes, mine gold ore, upgrade to Slot Mk.II, and slay 10 slimes to summon King Slime."
  },
  {
    id: "wip-elementalduel",
    title: "Elemental Duel",
    tag: "MATCH-3 RPG",
    status: "WORK IN PROGRESS",
    gif: "assets/images/wip/elementalduel.gif",
    caption: "Elemental Duel — 3D cavern exploration + match-3 spell duel prototype (sped-up Unity recording).",
    meta: "Game Design • Unity 3D",
    description: "Explore Dark Waters Cavern and enter 1v1 elemental duels—match gems to charge tiered Pyro Blast, Hydro Surge, Earth Barrier, and Lightning Bolt spells to vanquish rivals."
  }
];
