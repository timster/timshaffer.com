(() => {
    const STORAGE_KEY = "timshaffer_coffee_v1";

    const REGULARS = [
        {
            name: "Maya · Muralist",
            hair: "#3b2316",
            skin: "#d99b72",
            shirt: "#c85a3a",
            accessory: "beanie",
            greetings: [
                "Need paint-splatter fuel!",
                "Morning! Big wall to paint today.",
                "One masterpiece in a cup, please."
            ],
            thanks: [
                "Chef's kiss! Catch you later!",
                "You never miss. See ya!",
                "Now I can conquer the day."
            ]
        },
        {
            name: "Devon · Bike Commuter",
            hair: "#1e1b18",
            skin: "#8d5524",
            shirt: "#3c7a69",
            accessory: "glasses",
            greetings: [
                "Headwind was brutal today.",
                "Just parked the bike—hit me!",
                "Quick pit stop before work."
            ],
            thanks: [
                "Absolute lifesaver. Thanks!",
                "Legs are back online. Cheers!",
                "Best spot on the route!"
            ]
        },
        {
            name: "Sam · Record Clerk",
            hair: "#8a4b2a",
            skin: "#f1c7a4",
            shirt: "#4e5b88",
            accessory: "headphones",
            greetings: [
                "Spinning jazz all morning.",
                "Got a rare vinyl in, need caffeine.",
                "Hey Tim's! The usual vibe please."
            ],
            thanks: [
                "Smooth as a Blue Note press.",
                "Ten out of ten, no skips.",
                "Solid gold. Thanks!"
            ]
        },
        {
            name: "Nora · Plant Mom",
            hair: "#4d3527",
            skin: "#e0ac82",
            shirt: "#73935c",
            accessory: "bun",
            greetings: [
                "Just watered 47 houseplants.",
                "Love the sign on the wall!",
                "Something cozy, please?"
            ],
            thanks: [
                "Oh, this is perfection!",
                "Warming my whole soul.",
                "Thank youuu! Stay awesome!"
            ]
        },
        {
            name: "Ollie · Zine Maker",
            hair: "#c67d3b",
            skin: "#f4cfb4",
            shirt: "#b88a32",
            accessory: "glasses",
            greetings: [
                "Up late stapling zines again.",
                "Create stuff, fight hate—love it.",
                "Fuel for the risograph!"
            ],
            thanks: [
                "Putting this shop in issue #4!",
                "Incredible brew. Appreciate it!",
                "Back to the studio—thanks!"
            ]
        },
        {
            name: "Priya · Night-Shift Dev",
            hair: "#1a1820",
            skin: "#a66c49",
            shirt: "#6b4c7a",
            accessory: "glasses",
            greetings: [
                "Just shipped a fix. Celebrate with me!",
                "Zero bugs, maximum caffeine.",
                "My brain needs a reboot."
            ],
            thanks: [
                "200 OK. Delicious!",
                "Way better than office coffee.",
                "You rock. Catch you tomorrow!"
            ]
        },
        {
            name: "Gus · Dog Walker",
            hair: "#9e9a94",
            skin: "#e8be9e",
            shirt: "#446e8c",
            accessory: "cap",
            greetings: [
                "Four golden retrievers outside!",
                "Need energy to keep up with the pack.",
                "Mornin'! How's the shop?"
            ],
            thanks: [
                "Two paws up! Thanks!",
                "Good stuff as always!",
                "Have a great one!"
            ]
        },
        {
            name: "Cleo · Stargazer",
            hair: "#2d2642",
            skin: "#c68b63",
            shirt: "#3e4b7a",
            accessory: "beanie",
            galleryOnly: true,
            greetings: [
                "Was up watching a meteor shower!",
                "Love the new art on the walls!",
                "Need cosmic fuel please."
            ],
            thanks: [
                "Out of this world. Thank you!",
                "Five stars—literally!",
                "See you after the next eclipse!"
            ]
        },
        {
            name: "Marco · Sourdough Baker",
            hair: "#5c3b28",
            skin: "#f0c5a5",
            shirt: "#b05a3c",
            accessory: "cap",
            galleryOnly: true,
            greetings: [
                "Been baking since 4 AM!",
                "Your shop smells even better than mine.",
                "Trade you a loaf later!"
            ],
            thanks: [
                "Golden crust perfection in a cup!",
                "Now I'm awake. Thanks friend!",
                "Best cup on the block!"
            ]
        },
        {
            name: "Toby · Skater",
            hair: "#d49b4b",
            skin: "#e8be9e",
            shirt: "#4c7d63",
            accessory: "headphones",
            galleryOnly: true,
            greetings: [
                "Just landed a kickflip out front!",
                "Sick gallery wall! What's up!",
                "Need something tasty before the park."
            ],
            thanks: [
                "Yo, this slaps! Thanks!",
                "Certified banger. Catch ya!",
                "10/10 vibes, see ya around!"
            ]
        },
        {
            name: "Jules · Crossword Champ",
            hair: "#7a7570",
            skin: "#8d5524",
            shirt: "#8f4d62",
            accessory: "glasses",
            galleryOnly: true,
            greetings: [
                "Stuck on 14-Across. Need brain juice.",
                "What a charming little gallery!",
                "Six letters for 'pure joy'—coffee!"
            ],
            thanks: [
                "Aha! Just solved it—thanks!",
                "Exquisite brew as always.",
                "Splendid! Have a lovely day!"
            ]
        },
        {
            name: "Elena · Bookshop Owner",
            hair: "#5a3222",
            skin: "#f2cbb0",
            shirt: "#7a5244",
            hairStyle: "curly",
            accessory: "glasses",
            greetings: [
                "Just unpacked three crates of sci-fi.",
                "A good cup pairs with every chapter.",
                "Quiet morning at the bookstore!"
            ],
            thanks: [
                "A real page-turner of a drink!",
                "Saving you a first edition. Thanks!",
                "Pure literary bliss!"
            ]
        },
        {
            name: "Marcus · Street Photographer",
            hair: "#1f1d1b",
            skin: "#754626",
            shirt: "#383d42",
            accessory: "beanie",
            facialHair: "beard",
            greetings: [
                "Chasing golden hour light out there.",
                "Developing film all afternoon!",
                "Snap, sip, repeat."
            ],
            thanks: [
                "Picture perfect! Cheers!",
                "Great contrast on this brew.",
                "Catch you on the next roll!"
            ]
        },
        {
            name: "Suki · Ceramicist",
            hair: "#1d1a21",
            skin: "#f4d3b8",
            shirt: "#b86b4b",
            hairStyle: "long",
            accessory: "bandana",
            greetings: [
                "Kiln's warming up—need kiln-hot fuel!",
                "Love your mugs, by the way.",
                "Clay on my hands, coffee on my mind."
            ],
            thanks: [
                "Glazed to perfection. Thank you!",
                "Making you a custom mug next!",
                "So good! Back to the wheel!"
            ]
        },
        {
            name: "Hector · Postal Carrier",
            hair: "#3d2f28",
            skin: "#c78b62",
            shirt: "#3b5f8a",
            accessory: "cap",
            facialHair: "mustache",
            greetings: [
                "Rain, shine, or oat milk—never late!",
                "Halfway through the neighborhood route!",
                "Special delivery: one caffeine craving."
            ],
            thanks: [
                "First-class service as always!",
                "Signed, sealed, delicious!",
                "See you on the afternoon loop!"
            ]
        },
        {
            name: "Zoe · Indie Musician",
            hair: "#2e2230",
            skin: "#e9be9e",
            shirt: "#5e3c58",
            hairStyle: "long",
            accessory: "beret",
            greetings: [
                "Writing a chorus about caffeine.",
                "Soundcheck's in an hour!",
                "Need inspiration in a cup."
            ],
            thanks: [
                "Hit all the right notes!",
                "Putting you on the guest list!",
                "Absolute masterpiece. Thanks!"
            ]
        },
        {
            name: "Arthur · Retired Librarian",
            hair: "#c8c4bc",
            skin: "#f1ccb0",
            shirt: "#52664d",
            hairStyle: "bald",
            accessory: "glasses",
            facialHair: "mustache",
            greetings: [
                "Shhh… just kidding, I'm off duty!",
                "Nothing beats a quiet morning cup.",
                "Good day to you, young barista."
            ],
            thanks: [
                "Simply marvelous. Much obliged!",
                "No late fees on happiness here.",
                "You've made an old fellow's day!"
            ]
        },
        {
            name: "Rosa · Neighborhood Florist",
            hair: "#3a2118",
            skin: "#cfa07a",
            shirt: "#648a5b",
            hairStyle: "curly",
            accessory: "flower",
            greetings: [
                "Fresh sunflowers just came in!",
                "Trading petals for caffeine today.",
                "Smells even nicer in here than my shop!"
            ],
            thanks: [
                "In full bloom now! Gracias!",
                "Sweetest cup in town!",
                "Have a blooming wonderful day!"
            ]
        },
        {
            name: "Kai · Tattoo Artist",
            hair: "#1a1a1f",
            skin: "#d8a47f",
            shirt: "#2b2b30",
            hairStyle: "mohawk",
            accessory: "sunglasses",
            greetings: [
                "Big sleeve appointment at noon.",
                "Steady hands start with great coffee.",
                "Keep the good vibes pouring."
            ],
            thanks: [
                "Clean lines, cleaner brew!",
                "Respect. See you next week!",
                "Solid gold, appreciate it!"
            ]
        },
        {
            name: "Betsy · Knitting Legend",
            hair: "#d6d1c7",
            skin: "#f4cfb5",
            shirt: "#c7963e",
            accessory: "bun",
            glassesExtra: true,
            greetings: [
                "Knitting a sweater for my greyhound.",
                "One more row after this cup!",
                "Stay cozy, sweetheart!"
            ],
            thanks: [
                "Warm as fresh wool. Thank you!",
                "Oh, you're a gem!",
                "Knitted with love—tastes like it too!"
            ]
        },
        {
            name: "Dante · Pizza Toss Pro",
            hair: "#2b1d16",
            skin: "#e3b28e",
            shirt: "#b53c31",
            accessory: "chef",
            facialHair: "mustache",
            greetings: [
                "Dough's rising, so should I!",
                "Best spot between lunch and dinner rush.",
                "Need fuel for 200 pies tonight!"
            ],
            thanks: [
                "Bellissimo! Magnifico!",
                "Save room for a slice later!",
                "Top-tier craftsmanship!"
            ]
        },
        {
            name: "Mina · Architecture Student",
            hair: "#1c1c24",
            skin: "#f3d1b8",
            shirt: "#596470",
            hairStyle: "bob",
            accessory: "headphones",
            greetings: [
                "Haven't slept since my model review.",
                "Structurally dependent on caffeine.",
                "Love the proportions of this counter."
            ],
            thanks: [
                "Load-bearing caffeine achieved!",
                "A+ design, A+ flavor!",
                "Back to the drafting table!"
            ]
        },
        {
            name: "Leo · Rooftop Beekeeper",
            hair: "#7a5430",
            skin: "#e6b896",
            shirt: "#c49435",
            accessory: "bucketHat",
            greetings: [
                "The rooftop hives are buzzing today!",
                "Bees love flowers, I love this shop.",
                "Sweet morning for a coffee!"
            ],
            thanks: [
                "Un-bee-lievably good!",
                "Bringing you a jar of honey soon!",
                "Buzzing with joy. Thanks!"
            ]
        },
        {
            name: "Tessa · Roller Derby Jammer",
            hair: "#8f3246",
            skin: "#c68963",
            shirt: "#9e3b68",
            hairStyle: "curly",
            accessory: "visor",
            greetings: [
                "Skated here straight from practice!",
                "Need speed in liquid form!",
                "Watch out—braking at the counter!"
            ],
            thanks: [
                "Boom! Five points to the barista!",
                "Turbo boost acquired!",
                "Catch you on the track!"
            ]
        },
        {
            name: "Raj · Park Chess Regular",
            hair: "#1e1b18",
            skin: "#965e3a",
            shirt: "#354a6b",
            accessory: "scarf",
            facialHair: "beard",
            greetings: [
                "Checkmated myself before breakfast.",
                "Opening move: caffeine to E4.",
                "Care for a quick game after rush?"
            ],
            thanks: [
                "Grandmaster-level pour!",
                "Brilliant move! Thank you!",
                "Checkmate on sleepiness!"
            ]
        },
        {
            name: "Penny · Vintage Thrift Hunter",
            hair: "#b86b35",
            skin: "#f2c8aa",
            shirt: "#b88a32",
            hairStyle: "bob",
            accessory: "sunglasses",
            greetings: [
                "Found a 1978 corduroy jacket!",
                "Thrifting is a contact sport—fuel me!",
                "Obsessed with the vibe in here."
            ],
            thanks: [
                "Total rare find! Love it!",
                "Mint condition cup right here!",
                "See you at the flea market!"
            ]
        },
        {
            name: "Omar · Weather Nerd",
            hair: "#29221d",
            skin: "#b37952",
            shirt: "#35787a",
            accessory: "scarf",
            greetings: [
                "Barometric pressure says: drink coffee.",
                "100% chance of good vibes today.",
                "Checked three radars on the walk here!"
            ],
            thanks: [
                "Forecast: sunny with a chance of joy!",
                "High pressure, higher quality!",
                "Clear skies ahead—thanks!"
            ]
        },
        {
            name: "Wanda · Neighborhood Witch",
            hair: "#2d1b3d",
            skin: "#edd0be",
            shirt: "#4a2c5e",
            hairStyle: "long",
            accessory: "wizard",
            greetings: [
                "Brewing potions is exhausting work.",
                "Your magic is almost as strong as mine.",
                "A cozy elixir for a cozy afternoon!"
            ],
            thanks: [
                "Enchanting! Simply bewitching!",
                "Blessings on your espresso machine!",
                "May your beans never run dry!"
            ]
        },
        {
            name: "Frankie · Line Cook",
            hair: "#36271e",
            skin: "#d9a27b",
            shirt: "#383b40",
            accessory: "bandana",
            facialHair: "beard",
            greetings: [
                "Prep shift starts in twenty!",
                "Only coffee I trust before service.",
                "Corner! Hot behind! Just kidding—hi!"
            ],
            thanks: [
                "Yes, chef! Nail-on-the-head cup!",
                "Fire! Keep doing what you're doing!",
                "Appreciate you, see ya tomorrow!"
            ]
        },
        {
            name: "Chloe · Podcast Host",
            hair: "#593122",
            skin: "#87502c",
            shirt: "#c95b53",
            hairStyle: "curly",
            accessory: "headphones",
            greetings: [
                "Recording episode 42 right after this!",
                "Might give Tim's a shoutout on air.",
                "Mic check, sip check!"
            ],
            thanks: [
                "Five-star review incoming!",
                "Don't forget to like and subscribe!",
                "Audio-ready and caffeinated!"
            ]
        },
        {
            name: "Barnaby · Friendly Ghost",
            hair: "#d9eef7",
            skin: "#eef9ff",
            shirt: "#d4ecf7",
            isGhost: true,
            greetings: [
                "Boo! Just kidding, I'm a regular.",
                "Even the afterlife needs good coffee.",
                "Floated right through the front door!"
            ],
            thanks: [
                "Booo-tiful! Spirits lifted!",
                "Hauntingly delicious. Thank you!",
                "See you around—if you can spot me!"
            ]
        }
    ];

    const UPGRADES = [
        {
            id: "plant",
            icon: "🪴",
            name: "Potted Monstera",
            desc: "Brings lush café greenery to the counter.",
            cost: 12
        },
        {
            id: "chalkArt",
            icon: "🪧",
            name: "Chalkboard Art",
            desc: "Gilded menu board that tracks total tips & adds +$1 on streaks of 2+.",
            cost: 16
        },
        {
            id: "cat",
            icon: "🐈",
            name: "Shop Cat (Bean)",
            desc: "Naps on the counter. Pet Bean for purrs & occasional +$1 lucky tips!",
            cost: 20
        },
        {
            id: "lofi",
            icon: "📻",
            name: "Lo-Fi Tape Deck",
            desc: "Plays a chill generative café chord loop on the counter.",
            cost: 28
        },
        {
            id: "fairyLights",
            icon: "💡",
            name: "Warm Fairy Lights",
            desc: "Twinkling string lights across the wall (+$1 tip in Rainy or Night mode).",
            cost: 35
        },
        {
            id: "goldMachine",
            icon: "✨",
            name: "Brass Espresso Machine",
            desc: "Shines up the bar and adds +$1 to every perfect drink.",
            cost: 45
        },
        {
            id: "pastry",
            icon: "🥐",
            name: "Pastry Dome",
            desc: "Fresh croissants & donuts (+$2 bonus on 3+ streaks).",
            cost: 55
        },
        {
            id: "gallery",
            icon: "🖼️",
            name: "Local Art Gallery",
            desc: "Hangs mini local prints by the sign & invites 4 new regulars!",
            cost: 70
        },
        {
            id: "vinyls",
            icon: "🎵",
            name: "Vinyl Wall Shelf",
            desc: "Displays indie records & unlocks a 2nd upbeat groove on the Tape Deck!",
            cost: 90
        },
        {
            id: "singleOrigin",
            icon: "🫘",
            name: "Single-Origin Roast",
            desc: "Stocks artisan bean bags on the wall (+$2 to every perfect drink).",
            cost: 115
        },
        {
            id: "bigJar",
            icon: "🏺",
            name: "Brass Tip Bucket",
            desc: "Upgrades the tip jar — every 5th streak cup gives a +$5 mega-bonus!",
            cost: 145
        },
        {
            id: "dog",
            icon: "🐕",
            name: "Patio Pup (Biscuit)",
            desc: "A golden pup peeks in the window! Click Biscuit for barks & +$2 tips.",
            cost: 180
        },
        {
            id: "neonSign",
            icon: "🌈",
            name: "Neon COFFEE Sign",
            desc: "Mounts a glowing vintage neon sign (+$2 to every perfect drink).",
            cost: 220
        },
        {
            id: "legend",
            icon: "👑",
            name: "Neighborhood Legend",
            desc: "Crowns the wall sign & doubles all 5-streak milestone bonuses!",
            cost: 300
        }
    ];

    const AMBIENCES = [
        { id: "morning", label: "☀️ Morning" },
        { id: "rainy", label: "🌧️ Rainy" },
        { id: "night", label: "🌙 Night" }
    ];

    const LABELS = {
        temp: { hot: "Hot", iced: "Iced" },
        base: { espresso: "Espresso", drip: "Drip", matcha: "Matcha" },
        milk: { none: "No Milk", oat: "Oat", whole: "Whole" },
        finish: { plain: "Plain", vanilla: "Vanilla", cinnamon: "Cinnamon", caramel: "Caramel" }
    };

    const state = loadState();

    let cup = { temp: null, base: null, milk: null, finish: null };
    let currentOrder = null;
    let currentRegular = null;
    let recentRegulars = [];
    let locked = false;
    let transitionTimers = [];

    function clearTransitions() {
        transitionTimers.forEach(id => clearTimeout(id));
        transitionTimers = [];
        canSkipTransition = false;
        elCustomerWrap.classList.remove("leaving", "entering");
    }

    // Rush Hour state
    let rushActive = false;
    let rushTimerId = null;
    let rushSecondsLeft = 60;
    let rushServed = 0;
    let rushPerfect = 0;
    let rushTips = 0;

    // Audio / Lo-fi state
    let audioCtx = null;
    let lofiTrack = 0; // 0 = off, 1 = chill, 2 = groove (requires vinyls)
    let lofiTimerId = null;
    let lofiStep = 0;
    let lastPetBonusAt = 0;
    let lastDogBonusAt = 0;
    let canSkipTransition = false;

    // DOM Elements
    const elTips = document.getElementById("tips-val");
    const elServed = document.getElementById("served-val");
    const elStreak = document.getElementById("streak-val");
    const elTimerPill = document.getElementById("timer-pill");
    const elTimerVal = document.getElementById("timer-val");
    const elChalkBest = document.getElementById("chalk-highscore");
    const elShopBadge = document.getElementById("shop-badge");
    const elShopBalance = document.getElementById("shop-balance");
    const elShopCount = document.getElementById("shop-count");

    const elCustomerWrap = document.getElementById("customer-wrap");
    const elSpeechBubble = document.getElementById("speech-bubble");
    const elCustomerName = document.getElementById("customer-name");
    const elOrderText = document.getElementById("order-text");
    const elOrderTags = document.getElementById("order-tags");
    const elCustomerAvatar = document.getElementById("customer-avatar");
    const elFloating = document.getElementById("floating-layer");

    const elCupLabel = document.getElementById("cup-label");
    const elCupVisual = document.getElementById("cup-visual");
    const elTipJar = document.getElementById("tip-jar");
    const elJarCoins = document.getElementById("jar-coins");

    const elBtnServe = document.getElementById("btn-serve");
    const elBtnReset = document.getElementById("btn-reset");
    const elBtnAmbience = document.getElementById("btn-ambience");
    const elBtnRush = document.getElementById("btn-rush");
    const elBtnShop = document.getElementById("btn-shop");
    const elBtnSound = document.getElementById("btn-sound");
    const elBtnPoster = document.getElementById("btn-poster");

    const elShopModal = document.getElementById("shop-modal");
    const elUpgradeList = document.getElementById("upgrade-list");
    const elPosterModal = document.getElementById("poster-modal");
    const elRushModal = document.getElementById("rush-modal");
    const elRushStats = document.getElementById("rush-stats");

    const elPropMachine = document.getElementById("prop-machine");
    const elPropCat = document.getElementById("prop-cat");
    const elPropLofi = document.getElementById("prop-lofi");
    const elLofiStatus = document.getElementById("lofi-status");
    const elPropPastry = document.getElementById("prop-pastry");
    const elPropPlant = document.getElementById("prop-plant");
    const elPropLights = document.getElementById("prop-lights");
    const elPropDog = document.getElementById("prop-dog");
    const elPropNeon = document.getElementById("prop-neon");
    const elPropGalleryL = document.getElementById("prop-gallery-l");
    const elPropGalleryR = document.getElementById("prop-gallery-r");
    const elPropLegend = document.getElementById("prop-legend");
    const elPropChalkboard = document.getElementById("prop-chalkboard");
    const elPropVinyls = document.getElementById("prop-vinyls");
    const elPropBeans = document.getElementById("prop-beans");

    function loadState() {
        const defaults = {
            tips: 0,
            totalTips: 0,
            served: 0,
            streak: 0,
            bestRush: 0,
            ambience: "morning",
            sound: true,
            upgrades: {}
        };
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return defaults;
            const parsed = JSON.parse(raw);
            return { ...defaults, ...parsed, upgrades: { ...defaults.upgrades, ...(parsed.upgrades || {}) } };
        } catch {
            return defaults;
        }
    }

    function saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch {
            // ignore storage errors
        }
    }

    // --- Sound Engine (Web Audio API, zero assets) ---
    function getAudio() {
        if (!state.sound) return null;
        if (!audioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return null;
            audioCtx = new Ctx();
        }
        if (audioCtx.state === "suspended") {
            audioCtx.resume().catch(() => {});
        }
        return audioCtx;
    }

    function playTone(freq, duration, type = "sine", vol = 0.08, delay = 0) {
        const ctx = getAudio();
        if (!ctx) return;
        const now = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
    }

    function sfxClick(key) {
        const pitches = { temp: 380, base: 310, milk: 440, finish: 540 };
        playTone(pitches[key] || 420, 0.09, "triangle", 0.07);
    }

    function sfxServeGood() {
        playTone(523.25, 0.14, "triangle", 0.09, 0);
        playTone(659.25, 0.16, "triangle", 0.09, 0.08);
        playTone(783.99, 0.24, "triangle", 0.1, 0.16);
    }

    function sfxServeOkay() {
        playTone(392, 0.14, "sine", 0.07, 0);
        playTone(349.23, 0.2, "sine", 0.07, 0.1);
    }

    function sfxBell() {
        playTone(1046.5, 0.35, "sine", 0.05, 0);
        playTone(1567.98, 0.25, "sine", 0.03, 0.02);
    }

    function sfxPurr() {
        playTone(130, 0.22, "triangle", 0.06, 0);
        playTone(165, 0.25, "triangle", 0.05, 0.12);
    }

    function sfxBark() {
        playTone(340, 0.08, "sawtooth", 0.05, 0);
        playTone(460, 0.09, "triangle", 0.06, 0.09);
    }

    function sfxBuy() {
        playTone(440, 0.1, "triangle", 0.08, 0);
        playTone(554.37, 0.1, "triangle", 0.08, 0.07);
        playTone(659.25, 0.18, "triangle", 0.09, 0.14);
        playTone(880, 0.28, "triangle", 0.09, 0.22);
    }

    // Chill Lo-Fi Chord Loops (Track 1: Chill, Track 2: Jazz-Hop Groove unlocked via Vinyls)
    const LOFI_CHORDS = [
        [261.63, 329.63, 392.0, 493.88], // Cmaj7
        [220.0, 261.63, 329.63, 392.0],  // Am7
        [293.66, 349.23, 440.0, 523.25], // Dm7
        [196.0, 246.94, 293.66, 349.23]  // G7
    ];

    const GROOVE_CHORDS = [
        [349.23, 440.0, 523.25, 659.25], // Fmaj7
        [329.63, 392.0, 493.88, 587.33], // Em7
        [293.66, 349.23, 440.0, 523.25], // Dm7
        [261.63, 329.63, 392.0, 493.88]  // Cmaj7
    ];

    function stopLofi() {
        lofiTrack = 0;
        clearInterval(lofiTimerId);
        lofiTimerId = null;
        elPropLofi.classList.remove("playing");
        elLofiStatus.textContent = "LO-FI OFF";
    }

    function toggleLofi() {
        if (!state.upgrades.lofi) return;
        const maxTracks = state.upgrades.vinyls ? 2 : 1;
        lofiTrack = (lofiTrack + 1) % (maxTracks + 1);
        clearInterval(lofiTimerId);
        lofiTimerId = null;

        if (lofiTrack === 0) {
            stopLofi();
            return;
        }

        if (!state.sound) {
            state.sound = true;
            updateSoundButton();
            saveState();
        }
        elPropLofi.classList.add("playing");
        elLofiStatus.textContent = lofiTrack === 1 ? "LO-FI CHILL" : "JAZZ GROOVE";
        playLofiChord();
        lofiTimerId = setInterval(playLofiChord, lofiTrack === 1 ? 2400 : 1650);
    }

    function playLofiChord() {
        if (!state.sound || lofiTrack === 0) return;
        const bank = lofiTrack === 1 ? LOFI_CHORDS : GROOVE_CHORDS;
        const chord = bank[lofiStep % bank.length];
        lofiStep++;
        chord.forEach((freq, idx) => {
            const mult = lofiTrack === 1 ? 0.5 : 0.65;
            const dur = lofiTrack === 1 ? 2.2 : 1.4;
            playTone(freq * mult, dur, lofiTrack === 1 ? "sine" : "triangle", 0.02, idx * 0.05);
        });
        if (lofiTrack === 2) {
            playTone(110, 0.14, "sine", 0.04, 0);
            playTone(130.8, 0.12, "sine", 0.03, 0.8);
        }
    }

    // --- Drink Naming ---
    function describeDrink(d) {
        if (!d.temp && !d.base && !d.milk && !d.finish) return "Empty Cup";
        const parts = [];
        if (d.temp === "iced") parts.push("Iced");
        if (d.finish && d.finish !== "plain") parts.push(LABELS.finish[d.finish]);
        if (d.milk && d.milk !== "none") {
            parts.push(d.milk === "oat" ? "Oat" : "");
        }
        if (d.base === "espresso") {
            if (d.milk && d.milk !== "none") {
                parts.push(d.finish === "caramel" ? "Macchiato" : "Latte");
            } else if (d.temp === "iced") {
                parts.push("Americano");
            } else {
                parts.push("Espresso");
            }
        } else if (d.base === "matcha") {
            parts.push(d.milk && d.milk !== "none" ? "Matcha Latte" : "Matcha");
        } else if (d.base === "drip") {
            if (d.temp === "iced" && d.milk === "none") {
                parts.push("Cold Brew");
            } else {
                parts.push(d.milk && d.milk !== "none" ? "Café au Lait" : "Drip Coffee");
            }
        } else if (d.temp) {
            parts.push("Cup");
        }
        return parts.filter(Boolean).join(" ").trim() || "Mystery Cup";
    }

    // --- SVG Renderers ---
    function renderAvatarSVG(reg, mood = "happy") {
        const mouth = mood === "ecstatic"
            ? '<path d="M44 52 Q53 61 62 52 Z" fill="#fff" stroke="#2b1d16" stroke-width="2"/>'
            : mood === "confused"
            ? '<path d="M47 55 Q53 52 59 55" fill="none" stroke="#2b1d16" stroke-width="2.2" stroke-linecap="round"/>'
            : '<path d="M46 53 Q53 58 60 53" fill="none" stroke="#2b1d16" stroke-width="2.2" stroke-linecap="round"/>';

        if (reg.isGhost) {
            return `
            <svg viewBox="0 0 106 86" aria-hidden="true">
                <path d="M27 84 Q27 22 53 20 Q79 22 79 84 Q72 76 66 84 Q59 76 53 84 Q47 76 40 84 Q34 76 27 84 Z"
                      fill="rgba(232, 248, 255, 0.92)" stroke="#5b7c8f" stroke-width="2.2"/>
                <circle cx="44" cy="43" r="3" fill="#2b3d4a"/>
                <circle cx="62" cy="43" r="3" fill="#2b3d4a"/>
                <ellipse cx="37" cy="49" rx="3.8" ry="2.2" fill="rgba(130, 195, 235, 0.55)"/>
                <ellipse cx="69" cy="49" rx="3.8" ry="2.2" fill="rgba(130, 195, 235, 0.55)"/>
                ${mouth}
            </svg>`;
        }

        const backHair = reg.hairStyle === "bald"
            ? ""
            : reg.hairStyle === "curly"
            ? `<circle cx="33" cy="36" r="11" fill="${reg.hair}" stroke="#2b1d16" stroke-width="1.8"/>
               <circle cx="73" cy="36" r="11" fill="${reg.hair}" stroke="#2b1d16" stroke-width="1.8"/>
               <circle cx="41" cy="23" r="11" fill="${reg.hair}" stroke="#2b1d16" stroke-width="1.8"/>
               <circle cx="65" cy="23" r="11" fill="${reg.hair}" stroke="#2b1d16" stroke-width="1.8"/>
               <circle cx="53" cy="20" r="11" fill="${reg.hair}" stroke="#2b1d16" stroke-width="1.8"/>`
            : reg.hairStyle === "long"
            ? `<rect x="27" y="20" width="52" height="52" rx="22" fill="${reg.hair}" stroke="#2b1d16" stroke-width="2"/>`
            : reg.hairStyle === "bob"
            ? `<path d="M27 42 Q28 16 53 16 Q78 16 79 42 L77 59 Q65 62 53 60 Q41 62 29 59 Z" fill="${reg.hair}" stroke="#2b1d16" stroke-width="2"/>`
            : reg.hairStyle === "mohawk"
            ? `<path d="M47 26 L50 6 L56 6 L59 26 Z" fill="${reg.hair}" stroke="#2b1d16" stroke-width="2"/>`
            : `<circle cx="53" cy="39" r="24" fill="${reg.hair}" stroke="#2b1d16" stroke-width="2"/>`;

        const bangs = reg.hairStyle === "bald" || reg.hairStyle === "mohawk"
            ? ""
            : `<path d="M33 38 Q42 24 53 26 Q66 24 73 38 Q63 31 53 33 Q42 31 33 38 Z" fill="${reg.hair}"/>`;

        const acc = reg.accessory === "beanie"
            ? `<path d="M30 32 Q53 8 76 32 Z" fill="#c85a3a" stroke="#2b1d16" stroke-width="2"/>
               <rect x="28" y="28" width="50" height="7" rx="3.5" fill="#a8472b" stroke="#2b1d16" stroke-width="2"/>`
            : reg.accessory === "cap"
            ? `<path d="M31 32 Q53 12 75 32 Z" fill="#3a5d7c" stroke="#2b1d16" stroke-width="2"/>
               <path d="M26 32 L82 32 Q78 27 62 28 L31 28 Z" fill="#2c4861" stroke="#2b1d16" stroke-width="2"/>`
            : reg.accessory === "bun"
            ? `<circle cx="53" cy="14" r="9" fill="${reg.hair}" stroke="#2b1d16" stroke-width="2"/>`
            : reg.accessory === "headphones"
            ? `<path d="M29 42 Q29 14 53 14 Q77 14 77 42" fill="none" stroke="#2b1d16" stroke-width="4"/>
               <rect x="25" y="36" width="7" height="14" rx="3.5" fill="#d99b38" stroke="#2b1d16" stroke-width="1.8"/>
               <rect x="74" y="36" width="7" height="14" rx="3.5" fill="#d99b38" stroke="#2b1d16" stroke-width="1.8"/>`
            : reg.accessory === "beret"
            ? `<ellipse cx="51" cy="23" rx="23" ry="9" fill="#7d2e46" stroke="#2b1d16" stroke-width="2" transform="rotate(-8 51 23)"/>
               <line x1="51" y1="14" x2="53" y2="10" stroke="#2b1d16" stroke-width="2.2" stroke-linecap="round"/>`
            : reg.accessory === "bandana"
            ? `<path d="M33 33 Q53 26 73 33 L72 26 Q53 20 34 26 Z" fill="#d45d48" stroke="#2b1d16" stroke-width="1.8"/>`
            : reg.accessory === "chef"
            ? `<path d="M34 28 Q30 14 42 15 Q48 6 58 15 Q72 13 70 28 Z" fill="#ffffff" stroke="#2b1d16" stroke-width="2"/>
               <rect x="34" y="25" width="38" height="6" rx="2" fill="#f5efe6" stroke="#2b1d16" stroke-width="1.8"/>`
            : reg.accessory === "bucketHat"
            ? `<path d="M35 28 L39 14 L67 14 L71 28 Z" fill="#c7a56b" stroke="#2b1d16" stroke-width="2"/>
               <path d="M26 30 Q53 23 80 30 Q53 33 26 30 Z" fill="#b38e52" stroke="#2b1d16" stroke-width="2"/>`
            : reg.accessory === "visor"
            ? `<path d="M32 32 Q53 26 74 32 L78 36 Q53 31 28 36 Z" fill="#e04f82" stroke="#2b1d16" stroke-width="2"/>`
            : reg.accessory === "wizard"
            ? `<polygon points="34,28 54,2 72,28" fill="#3e265c" stroke="#2b1d16" stroke-width="2"/>
               <ellipse cx="53" cy="28" rx="27" ry="5" fill="#4f3273" stroke="#2b1d16" stroke-width="2"/>
               <circle cx="53" cy="18" r="2.2" fill="#f7d560"/>`
            : reg.accessory === "flower"
            ? `<circle cx="71" cy="28" r="5" fill="#f7d560" stroke="#2b1d16" stroke-width="1.5"/>
               <circle cx="71" cy="28" r="2" fill="#c85a3a"/>`
            : "";

        const scarf = reg.accessory === "scarf"
            ? `<rect x="38" y="60" width="30" height="9" rx="4.5" fill="#c85a3a" stroke="#2b1d16" stroke-width="1.8"/>
               <rect x="57" y="66" width="8" height="14" rx="3" fill="#b0482b" stroke="#2b1d16" stroke-width="1.8"/>`
            : "";

        const eyewear = reg.accessory === "glasses" || reg.glassesExtra
            ? `<circle cx="44" cy="43" r="6" fill="rgba(255,255,255,0.28)" stroke="#2b1d16" stroke-width="2"/>
               <circle cx="62" cy="43" r="6" fill="rgba(255,255,255,0.28)" stroke="#2b1d16" stroke-width="2"/>
               <line x1="50" y1="43" x2="56" y2="43" stroke="#2b1d16" stroke-width="2"/>`
            : reg.accessory === "sunglasses"
            ? `<rect x="37" y="38" width="13" height="9" rx="3" fill="#232024" stroke="#2b1d16" stroke-width="1.8"/>
               <rect x="56" y="38" width="13" height="9" rx="3" fill="#232024" stroke="#2b1d16" stroke-width="1.8"/>
               <line x1="50" y1="42" x2="56" y2="42" stroke="#2b1d16" stroke-width="2"/>`
            : "";

        const facialHair = reg.facialHair === "beard"
            ? `<path d="M35 48 Q38 65 53 65 Q68 65 71 48 Q62 54 53 53 Q44 54 35 48 Z" fill="${reg.hair}" opacity="0.9"/>`
            : reg.facialHair === "mustache"
            ? `<path d="M44 51 Q49 48 53 51 Q57 48 62 51 Q57 54 53 52 Q49 54 44 51 Z" fill="${reg.hair}"/>`
            : "";

        return `
        <svg viewBox="0 0 106 86" aria-hidden="true">
            <!-- Shoulders -->
            <path d="M18 86 Q22 64 53 64 Q84 64 88 86 Z" fill="${reg.shirt}" stroke="#2b1d16" stroke-width="2.2"/>
            <!-- Neck -->
            <rect x="47" y="56" width="12" height="12" rx="4" fill="${reg.skin}"/>
            ${scarf}
            <!-- Back hair -->
            ${backHair}
            <!-- Head -->
            <circle cx="53" cy="43" r="20" fill="${reg.skin}" stroke="#2b1d16" stroke-width="2.2"/>
            <!-- Hair bangs -->
            ${bangs}
            ${acc}
            <!-- Eyes -->
            <circle cx="44" cy="43" r="2.6" fill="#2b1d16"/>
            <circle cx="62" cy="43" r="2.6" fill="#2b1d16"/>
            <!-- Cheeks -->
            <ellipse cx="38" cy="49" rx="3.5" ry="2" fill="rgba(225, 110, 95, 0.45)"/>
            <ellipse cx="68" cy="49" rx="3.5" ry="2" fill="rgba(225, 110, 95, 0.45)"/>
            ${facialHair}
            ${eyewear}
            ${mouth}
        </svg>`;
    }

    function getLiquidColor(d) {
        if (!d.base) return null;
        if (d.base === "matcha") {
            if (d.milk === "oat") return "#98bd7a";
            if (d.milk === "whole") return "#8eb872";
            return "#5d8746";
        }
        if (d.base === "espresso") {
            if (d.milk === "oat") return "#b98658";
            if (d.milk === "whole") return "#ab774b";
            return "#3e2214";
        }
        // drip
        if (d.milk === "oat") return "#9c6d48";
        if (d.milk === "whole") return "#8c5f3d";
        return "#2c180e";
    }

    function renderCupSVG(d) {
        const liquid = getLiquidColor(d);
        const hasMilk = d.milk && d.milk !== "none";
        const isIced = d.temp === "iced";
        const isHot = d.temp === "hot";

        const finishOverlay = d.finish === "cinnamon"
            ? `<circle cx="46" cy="42" r="1.5" fill="#7c3e1d"/>
               <circle cx="54" cy="40" r="1.5" fill="#7c3e1d"/>
               <circle cx="60" cy="43" r="1.3" fill="#7c3e1d"/>
               <circle cx="50" cy="45" r="1.3" fill="#7c3e1d"/>`
            : d.finish === "caramel"
            ? `<path d="M40 42 Q47 38 54 42 T68 42" fill="none" stroke="#c97a22" stroke-width="2.5" stroke-linecap="round"/>`
            : d.finish === "vanilla"
            ? `<circle cx="48" cy="41" r="2.2" fill="#fff6d1"/>
               <circle cx="58" cy="42" r="2" fill="#fff6d1"/>`
            : "";

        if (isIced) {
            return `
            <svg viewBox="0 0 108 96" aria-hidden="true">
                <!-- Straw -->
                <line x1="60" y1="8" x2="54" y2="56" stroke="#c85a3a" stroke-width="5" stroke-linecap="round"/>
                <!-- Clear Cup Body -->
                <path d="M30 28 L78 28 L71 86 Q70 90 65 90 L43 90 Q38 90 37 86 Z" fill="rgba(255,255,255,0.45)" stroke="#3c2718" stroke-width="2.4"/>
                <!-- Liquid -->
                ${liquid ? `<path d="M32 40 L76 40 L70 85 Q69 88 65 88 L43 88 Q39 88 38 85 Z" fill="${liquid}"/>` : ""}
                <!-- Milk swirl -->
                ${liquid && hasMilk ? `<path d="M34 40 L74 40 L72 52 Q54 48 36 53 Z" fill="rgba(255,250,240,0.55)"/>` : ""}
                <!-- Ice Cubes -->
                <rect x="38" y="45" width="12" height="11" rx="2.5" fill="rgba(230,247,255,0.75)" stroke="rgba(255,255,255,0.9)" stroke-width="1.2" transform="rotate(-10 44 50)"/>
                <rect x="55" y="48" width="12" height="11" rx="2.5" fill="rgba(230,247,255,0.75)" stroke="rgba(255,255,255,0.9)" stroke-width="1.2" transform="rotate(12 61 53)"/>
                <rect x="46" y="62" width="11" height="10" rx="2.5" fill="rgba(230,247,255,0.65)" stroke="rgba(255,255,255,0.85)" stroke-width="1.2" transform="rotate(6 51 67)"/>
                ${finishOverlay}
                <!-- Dome Lid -->
                <path d="M27 28 Q54 12 81 28 Z" fill="rgba(255,255,255,0.5)" stroke="#3c2718" stroke-width="2.2"/>
                <rect x="26" y="26" width="56" height="5" rx="2.5" fill="#fffaf2" stroke="#3c2718" stroke-width="2"/>
            </svg>`;
        }

        // Hot Ceramic Mug (also default empty state)
        const steam = isHot && liquid
            ? `<g stroke="rgba(255,255,255,0.8)" stroke-width="2.4" fill="none" stroke-linecap="round">
                    <path class="steam-line" d="M42 26 Q38 19 42 12"/>
                    <path class="steam-line" d="M54 24 Q50 17 54 10"/>
                    <path class="steam-line" d="M66 26 Q62 19 66 12"/>
               </g>`
            : "";

        return `
        <svg viewBox="0 0 108 96" aria-hidden="true">
            ${steam}
            <!-- Mug Handle -->
            <path d="M78 46 Q94 46 94 60 Q94 74 76 74" fill="none" stroke="#fff7ea" stroke-width="8" stroke-linecap="round"/>
            <path d="M78 46 Q94 46 94 60 Q94 74 76 74" fill="none" stroke="#3c2718" stroke-width="2.4" stroke-linecap="round"/>
            <!-- Mug Body -->
            <path d="M26 36 L80 36 L77 80 Q76 89 65 89 L41 89 Q30 89 29 80 Z" fill="#fff7ea" stroke="#3c2718" stroke-width="2.4"/>
            <!-- Mug Rim / Liquid Top -->
            <ellipse cx="53" cy="37" rx="27" ry="7.5" fill="${liquid || "#e6d8c5"}" stroke="#3c2718" stroke-width="2.4"/>
            <!-- Latte Art Heart if hot + milk -->
            ${liquid && hasMilk ? `<path d="M53 41 C49 38 45 36 47 34 C49 32 52 34 53 36 C54 34 57 32 59 34 C61 36 57 38 53 41 Z" fill="#fff9ef" opacity="0.9"/>` : ""}
            ${finishOverlay}
            <!-- Mug Badge -->
            <circle cx="53" cy="63" r="9" fill="#c85a3a" opacity="0.18"/>
            <text x="53" y="67" text-anchor="middle" font-size="11" fill="#4a3225">☕</text>
        </svg>`;
    }

    // --- Game Logic ---
    function pickRandom(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function generateOrder() {
        const temp = pickRandom(["hot", "iced"]);
        const base = pickRandom(["espresso", "drip", "matcha"]);
        const milkOptions = base === "matcha" ? ["oat", "whole", "oat"] : ["none", "oat", "whole"];
        const milk = pickRandom(milkOptions);
        const finishOptions = ["plain", "plain", "vanilla", "cinnamon", "caramel"];
        const finish = pickRandom(finishOptions);
        return { temp, base, milk, finish };
    }

    function spawnCustomer() {
        const pool = REGULARS.filter(r => !r.galleryOnly || state.upgrades.gallery);
        const fresh = pool.filter(r => !recentRegulars.includes(r.name));
        const candidates = fresh.length > 0 ? fresh : pool.filter(r => !currentRegular || r.name !== currentRegular.name);
        currentRegular = pickRandom(candidates);
        recentRegulars.push(currentRegular.name);
        if (recentRegulars.length > 6) recentRegulars.shift();
        currentOrder = generateOrder();

        elSpeechBubble.classList.remove("wrong");
        elCustomerWrap.classList.add("entering");
        elCustomerName.textContent = currentRegular.name;
        const drinkName = describeDrink(currentOrder);
        const article = /^[aeiou]/i.test(drinkName) ? "an" : "a";
        const greeting = pickRandom(currentRegular.greetings);
        elOrderText.textContent = `“${greeting} Can I get ${article} ${drinkName}?”`;
        elCustomerAvatar.innerHTML = renderAvatarSVG(currentRegular, "happy");
        renderOrderTags();

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                elCustomerWrap.classList.remove("entering");
            });
        });
    }

    function renderOrderTags(showMisses = false) {
        if (!currentOrder) return;
        const keys = ["temp", "base", "milk", "finish"];
        elOrderTags.innerHTML = keys.map(k => {
            const val = currentOrder[k];
            const matched = cup[k] === val;
            const cls = matched ? "matched" : (showMisses ? "missed" : "");
            const mark = showMisses ? (matched ? "✓ " : "✕ ") : "";
            return `<span class="order-tag ${cls}">${mark}${LABELS[k][val]}</span>`;
        }).join("");
    }

    function resetCup(silent = false) {
        cup = { temp: null, base: null, milk: null, finish: null };
        document.querySelectorAll(".craft-btn").forEach(btn => btn.classList.remove("selected"));
        updateCupUI();
        renderOrderTags();
        if (!silent) playTone(260, 0.08, "sine", 0.05);
    }

    function updateCupUI() {
        elCupLabel.textContent = describeDrink(cup);
        elCupVisual.innerHTML = renderCupSVG(cup);
        const ready = Boolean(cup.temp && cup.base && cup.milk && cup.finish);
        elBtnServe.disabled = !ready || locked;
    }

    function selectIngredient(key, val) {
        if (locked) return;
        cup[key] = val;
        document.querySelectorAll(`.craft-btn[data-key="${key}"]`).forEach(btn => {
            btn.classList.toggle("selected", btn.dataset.val === val);
        });
        sfxClick(key);
        updateCupUI();
        renderOrderTags();
        elCupVisual.classList.add("pop");
        setTimeout(() => elCupVisual.classList.remove("pop"), 150);
    }

    function showFloatToast(text, kind = "good") {
        const el = document.createElement("div");
        el.className = `float-toast ${kind}`;
        el.textContent = text;
        elFloating.appendChild(el);
        setTimeout(() => el.remove(), kind === "okay" ? 2450 : 1350);
    }

    function advanceCustomerNow() {
        if (!canSkipTransition) return;
        canSkipTransition = false;
        clearTransitions();
        elCustomerWrap.classList.add("leaving");
        const t2 = setTimeout(() => {
            elCustomerWrap.classList.remove("leaving");
            resetCup(true);
            locked = false;
            if (elRushModal.classList.contains("hidden")) {
                spawnCustomer();
                sfxBell();
            }
        }, rushActive ? 140 : 220);
        transitionTimers.push(t2);
    }

    function serveDrink() {
        if (locked || !currentOrder) return;
        const ready = Boolean(cup.temp && cup.base && cup.milk && cup.finish);
        if (!ready) return;

        locked = true;
        elBtnServe.disabled = true;

        const keys = ["temp", "base", "milk", "finish"];
        const matches = keys.filter(k => cup[k] === currentOrder[k]).length;
        const isPerfect = matches === 4;

        let tip = 0;
        if (isPerfect) {
            state.streak++;
            tip = 4;
            if (state.upgrades.chalkArt && state.streak >= 2) tip += 1;
            if (state.upgrades.fairyLights && state.ambience !== "morning") tip += 1;
            if (state.upgrades.goldMachine) tip += 1;
            if (state.upgrades.pastry && state.streak >= 3) tip += 2;
            if (state.upgrades.singleOrigin) tip += 2;
            if (state.upgrades.neonSign) tip += 2;
            if (state.streak > 0 && state.streak % 5 === 0) {
                let milestone = state.upgrades.bigJar ? 5 : 2;
                if (state.upgrades.legend) milestone *= 2;
                tip += milestone;
            }

            sfxServeGood();
            elCustomerAvatar.innerHTML = renderAvatarSVG(currentRegular, "ecstatic");
            elOrderText.textContent = `“${pickRandom(currentRegular.thanks)}”`;
            showFloatToast(`+$${tip} ✨ Perfect!`, "good");
            if (rushActive) rushPerfect++;
        } else {
            state.streak = 0;
            tip = matches;
            sfxServeOkay();
            elSpeechBubble.classList.add("wrong");
            renderOrderTags(true);
            elCustomerAvatar.innerHTML = renderAvatarSVG(currentRegular, "confused");
            const zeroLines = [
                "Zero for four?! Respectfully, no tip on this one.",
                "Impressive—you somehow missed every single ingredient!",
                "Did you hand me someone else's entire drink?",
                "Not a single match! Pure chaos barista energy."
            ];
            const funnyLines = [
                "Not quite what I ordered, but honestly? I'm into it.",
                "Surprise remix! Bold choice, barista.",
                "Close enough—caffeine is caffeine!",
                "Wait… did you just freestyle my order?",
                "Ooh, plot twist in a cup. Still drinking it!"
            ];
            elOrderText.textContent = `“${pickRandom(matches === 0 ? zeroLines : funnyLines)}”`;
            const tipText = tip > 0 ? `+$${tip}` : "$0";
            showFloatToast(`${tipText} · ${matches}/4 match`, "okay");
        }

        state.tips += tip;
        state.totalTips = (state.totalTips || 0) + tip;
        state.served += 1;
        if (rushActive) {
            rushServed += 1;
            rushTips += tip;
        }
        saveState();
        updateHUD();

        canSkipTransition = true;
        const pauseMs = rushActive
            ? (isPerfect ? 420 : 950)
            : (isPerfect ? 1200 : 2700);
        const t1 = setTimeout(() => {
            advanceCustomerNow();
        }, pauseMs);
        transitionTimers.push(t1);
    }

    // --- Rush Hour Mode ---
    function startRush() {
        clearTransitions();
        rushActive = true;
        rushSecondsLeft = 60;
        rushServed = 0;
        rushPerfect = 0;
        rushTips = 0;
        elTimerPill.classList.remove("hidden");
        elBtnRush.classList.add("active");
        elBtnRush.textContent = "⏹ Stop Rush";
        elTimerVal.textContent = "60s";
        elRushModal.classList.add("hidden");
        resetCup(true);
        locked = false;
        spawnCustomer();
        sfxBell();

        clearInterval(rushTimerId);
        rushTimerId = setInterval(() => {
            rushSecondsLeft--;
            elTimerVal.textContent = `${rushSecondsLeft}s`;
            if (rushSecondsLeft <= 5 && rushSecondsLeft > 0) {
                playTone(620, 0.06, "sine", 0.04);
            }
            if (rushSecondsLeft <= 0) {
                endRush(true);
            }
        }, 1000);
    }

    function endRush(showSummary = false) {
        clearTransitions();
        rushActive = false;
        clearInterval(rushTimerId);
        rushTimerId = null;
        elTimerPill.classList.add("hidden");
        elBtnRush.classList.remove("active");
        elBtnRush.textContent = "⚡ Rush";

        if (showSummary) {
            const isNewBest = rushServed > state.bestRush;
            if (isNewBest) {
                state.bestRush = rushServed;
                saveState();
                updateHUD();
            }
            sfxBuy();
            elRushStats.innerHTML = `
                <div class="rush-stat-box">
                    <div class="rush-stat-num">${rushServed}</div>
                    <div class="rush-stat-lbl">Drinks Served${isNewBest ? " 🏆" : ""}</div>
                </div>
                <div class="rush-stat-box">
                    <div class="rush-stat-num">${rushPerfect}</div>
                    <div class="rush-stat-lbl">Perfect Cups</div>
                </div>
                <div class="rush-stat-box">
                    <div class="rush-stat-num">$${rushTips}</div>
                    <div class="rush-stat-lbl">Tips Earned</div>
                </div>
            `;
            elRushModal.classList.remove("hidden");
        }
    }

    // --- Shop Upgrades ---
    function renderShop() {
        const ownedCount = UPGRADES.filter(u => state.upgrades[u.id]).length;
        elShopBalance.textContent = `$${state.tips}`;
        elShopCount.textContent = `${ownedCount} / ${UPGRADES.length} unlocked`;

        elUpgradeList.innerHTML = UPGRADES.map(u => {
            const owned = Boolean(state.upgrades[u.id]);
            const canAfford = state.tips >= u.cost;
            return `
            <div class="upgrade-item">
                <div class="upgrade-info">
                    <span class="upgrade-icon">${u.icon}</span>
                    <div>
                        <div class="upgrade-name">${u.name}</div>
                        <div class="upgrade-desc">${u.desc}</div>
                    </div>
                </div>
                <button class="buy-btn ${owned ? "owned" : ""}" data-buy="${u.id}" ${owned || !canAfford ? "disabled" : ""}>
                    ${owned ? "Owned ✓" : `$${u.cost}`}
                </button>
            </div>`;
        }).join("");

        elUpgradeList.querySelectorAll("[data-buy]").forEach(btn => {
            btn.addEventListener("click", () => buyUpgrade(btn.dataset.buy));
        });
    }

    function buyUpgrade(id) {
        const item = UPGRADES.find(u => u.id === id);
        if (!item || state.upgrades[id] || state.tips < item.cost) return;
        state.tips -= item.cost;
        state.upgrades[id] = true;
        saveState();
        sfxBuy();
        applyUpgrades();
        updateHUD();
        renderShop();
        showFloatToast(`${item.icon} Unlocked ${item.name}!`, "good");
    }

    function applyUpgrades() {
        elPropPlant.classList.toggle("hidden", !state.upgrades.plant);
        elPropCat.classList.toggle("hidden", !state.upgrades.cat);
        elPropLofi.classList.toggle("hidden", !state.upgrades.lofi);
        elPropPastry.classList.toggle("hidden", !state.upgrades.pastry);
        elPropMachine.classList.toggle("gold", Boolean(state.upgrades.goldMachine));
        elPropLights.classList.toggle("hidden", !state.upgrades.fairyLights);
        elPropDog.classList.toggle("hidden", !state.upgrades.dog);
        elPropNeon.classList.toggle("hidden", !state.upgrades.neonSign);
        elPropGalleryL.classList.toggle("hidden", !state.upgrades.gallery);
        elPropGalleryR.classList.toggle("hidden", !state.upgrades.gallery);
        elPropLegend.classList.toggle("hidden", !state.upgrades.legend);
        elPropChalkboard.classList.toggle("fancy", Boolean(state.upgrades.chalkArt));
        elPropVinyls.classList.toggle("hidden", !state.upgrades.vinyls);
        elPropBeans.classList.toggle("hidden", !state.upgrades.singleOrigin);
        elTipJar.classList.toggle("upgraded", Boolean(state.upgrades.bigJar));
    }

    // --- HUD & Ambience ---
    function updateHUD() {
        elTips.textContent = `$${state.tips}`;
        elServed.textContent = state.served;
        elStreak.textContent = `${state.streak}🔥`;
        if (state.upgrades.chalkArt) {
            const lifetime = Math.max(state.totalTips || 0, state.tips);
            elChalkBest.textContent = state.bestRush > 0
                ? `Best Rush: ${state.bestRush} · Total $${lifetime}`
                : `Lifetime Tips: $${lifetime}`;
        } else {
            elChalkBest.textContent = state.bestRush > 0 ? `Best Rush: ${state.bestRush} cups` : "Best Rush: —";
        }

        const cap = state.upgrades.bigJar ? 200 : 60;
        const fillPct = Math.min(88, Math.round((state.tips / cap) * 88));
        elJarCoins.style.height = `${fillPct}%`;

        const canBuySomething = UPGRADES.some(u => !state.upgrades[u.id] && state.tips >= u.cost);
        elShopBadge.classList.toggle("hidden", !canBuySomething);
    }

    function applyAmbience() {
        document.body.dataset.ambience = state.ambience;
        const current = AMBIENCES.find(a => a.id === state.ambience) || AMBIENCES[0];
        elBtnAmbience.textContent = current.label;
    }

    function cycleAmbience() {
        const idx = AMBIENCES.findIndex(a => a.id === state.ambience);
        state.ambience = AMBIENCES[(idx + 1) % AMBIENCES.length].id;
        saveState();
        applyAmbience();
        playTone(500, 0.08, "sine", 0.05);
    }

    function updateSoundButton() {
        elBtnSound.textContent = state.sound ? "🔊" : "🔇";
        elBtnSound.setAttribute("aria-pressed", String(state.sound));
    }

    // --- Event Listeners ---
    document.querySelectorAll(".craft-btn").forEach(btn => {
        btn.addEventListener("click", () => selectIngredient(btn.dataset.key, btn.dataset.val));
    });

    elBtnServe.addEventListener("click", serveDrink);
    elBtnReset.addEventListener("click", () => resetCup(false));
    elBtnAmbience.addEventListener("click", cycleAmbience);

    elBtnRush.addEventListener("click", () => {
        if (rushActive) {
            endRush(false);
        } else {
            startRush();
        }
    });

    elBtnShop.addEventListener("click", () => {
        renderShop();
        elShopModal.classList.remove("hidden");
    });

    document.getElementById("btn-close-shop").addEventListener("click", () => {
        elShopModal.classList.add("hidden");
    });

    elShopModal.addEventListener("click", e => {
        if (e.target === elShopModal) elShopModal.classList.add("hidden");
    });

    elBtnPoster.addEventListener("click", () => {
        elPosterModal.classList.remove("hidden");
    });

    document.getElementById("btn-close-poster").addEventListener("click", () => {
        elPosterModal.classList.add("hidden");
    });

    elPosterModal.addEventListener("click", e => {
        if (e.target === elPosterModal) elPosterModal.classList.add("hidden");
    });

    document.getElementById("btn-rush-cozy").addEventListener("click", () => {
        elRushModal.classList.add("hidden");
        locked = false;
        spawnCustomer();
    });

    document.getElementById("btn-rush-again").addEventListener("click", startRush);

    elBtnSound.addEventListener("click", () => {
        state.sound = !state.sound;
        if (!state.sound && lofiTrack > 0) stopLofi();
        saveState();
        updateSoundButton();
    });

    elPropCat.addEventListener("click", () => {
        sfxPurr();
        const now = Date.now();
        if (now - lastPetBonusAt > 12000) {
            lastPetBonusAt = now;
            state.tips += 1;
            state.totalTips = (state.totalTips || 0) + 1;
            saveState();
            updateHUD();
            showFloatToast("Purrrr~ +$1 lucky tip! 🧡", "good");
        } else {
            const purrs = ["Purrrr~ 🧡", "Bean loves you! 🐾", "Mrrp! ☕"];
            showFloatToast(pickRandom(purrs), "good");
        }
    });

    elPropDog.addEventListener("click", () => {
        sfxBark();
        const now = Date.now();
        if (now - lastDogBonusAt > 15000) {
            lastDogBonusAt = now;
            state.tips += 2;
            state.totalTips = (state.totalTips || 0) + 2;
            saveState();
            updateHUD();
            showFloatToast("Woof! +$2 good-boy tip! 🐕", "good");
        } else {
            const barks = ["Arf! 🐕", "Tail wags furiously! 💛", "Biscuit approves! 🐾"];
            showFloatToast(pickRandom(barks), "good");
        }
    });

    elSpeechBubble.addEventListener("click", () => {
        if (canSkipTransition) advanceCustomerNow();
    });

    elPropLofi.addEventListener("click", toggleLofi);

    // Keyboard shortcuts: Enter to serve (or skip feedback), Escape to close modal or rinse cup
    document.addEventListener("keydown", e => {
        if (e.key === "Escape") {
            if (!elShopModal.classList.contains("hidden")) {
                elShopModal.classList.add("hidden");
            } else if (!elPosterModal.classList.contains("hidden")) {
                elPosterModal.classList.add("hidden");
            } else if (!elRushModal.classList.contains("hidden")) {
                elRushModal.classList.add("hidden");
            } else {
                resetCup(false);
            }
        } else if (e.key === "Enter") {
            const anyModalOpen = !elShopModal.classList.contains("hidden")
                || !elPosterModal.classList.contains("hidden")
                || !elRushModal.classList.contains("hidden");
            if (!anyModalOpen) {
                if (canSkipTransition) {
                    advanceCustomerNow();
                } else if (!elBtnServe.disabled) {
                    serveDrink();
                }
            }
        }
    });

    // --- Init ---
    applyAmbience();
    updateSoundButton();
    applyUpgrades();
    updateHUD();
    updateCupUI();
    spawnCustomer();
})();
