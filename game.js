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
        }
    ];

    const UPGRADES = [
        {
            id: "plant",
            icon: "🪴",
            name: "Potted Monstera",
            desc: "Brings lush café energy to the counter.",
            cost: 12
        },
        {
            id: "cat",
            icon: "🐈",
            name: "Shop Cat (Bean)",
            desc: "Naps on the counter. Click Bean to pet for purrs!",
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
            id: "goldMachine",
            icon: "✨",
            name: "Brass Espresso Machine",
            desc: "Shines up the bar and adds +$1 to every perfect tip.",
            cost: 40
        },
        {
            id: "pastry",
            icon: "🥐",
            name: "Pastry Dome",
            desc: "Fresh croissants & donuts (+$2 bonus on 3+ streaks).",
            cost: 55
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
    let locked = false;
    let transitionTimers = [];

    function clearTransitions() {
        transitionTimers.forEach(id => clearTimeout(id));
        transitionTimers = [];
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
    let lofiPlaying = false;
    let lofiTimerId = null;
    let lofiStep = 0;

    // DOM Elements
    const elTips = document.getElementById("tips-val");
    const elServed = document.getElementById("served-val");
    const elStreak = document.getElementById("streak-val");
    const elTimerPill = document.getElementById("timer-pill");
    const elTimerVal = document.getElementById("timer-val");
    const elChalkBest = document.getElementById("chalk-highscore");
    const elShopBadge = document.getElementById("shop-badge");

    const elCustomerWrap = document.getElementById("customer-wrap");
    const elCustomerName = document.getElementById("customer-name");
    const elOrderText = document.getElementById("order-text");
    const elOrderTags = document.getElementById("order-tags");
    const elCustomerAvatar = document.getElementById("customer-avatar");
    const elFloating = document.getElementById("floating-layer");

    const elCupLabel = document.getElementById("cup-label");
    const elCupVisual = document.getElementById("cup-visual");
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

    function loadState() {
        const defaults = {
            tips: 0,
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

    function sfxBuy() {
        playTone(440, 0.1, "triangle", 0.08, 0);
        playTone(554.37, 0.1, "triangle", 0.08, 0.07);
        playTone(659.25, 0.18, "triangle", 0.09, 0.14);
        playTone(880, 0.28, "triangle", 0.09, 0.22);
    }

    // Chill Lo-Fi Chord Loop
    const LOFI_CHORDS = [
        [261.63, 329.63, 392.0, 493.88], // Cmaj7
        [220.0, 261.63, 329.63, 392.0],  // Am7
        [293.66, 349.23, 440.0, 523.25], // Dm7
        [196.0, 246.94, 293.66, 349.23]  // G7
    ];

    function toggleLofi() {
        if (!state.upgrades.lofi) return;
        lofiPlaying = !lofiPlaying;
        elPropLofi.classList.toggle("playing", lofiPlaying);
        elLofiStatus.textContent = lofiPlaying ? "LO-FI ON" : "LO-FI OFF";
        if (lofiPlaying) {
            if (!state.sound) {
                state.sound = true;
                updateSoundButton();
                saveState();
            }
            playLofiChord();
            lofiTimerId = setInterval(playLofiChord, 2400);
        } else {
            clearInterval(lofiTimerId);
            lofiTimerId = null;
        }
    }

    function playLofiChord() {
        if (!state.sound || !lofiPlaying) return;
        const chord = LOFI_CHORDS[lofiStep % LOFI_CHORDS.length];
        lofiStep++;
        chord.forEach((freq, idx) => {
            playTone(freq * 0.5, 2.2, "sine", 0.022, idx * 0.04);
        });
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
            : "";

        const glasses = reg.accessory === "glasses"
            ? `<circle cx="44" cy="43" r="6" fill="rgba(255,255,255,0.28)" stroke="#2b1d16" stroke-width="2"/>
               <circle cx="62" cy="43" r="6" fill="rgba(255,255,255,0.28)" stroke="#2b1d16" stroke-width="2"/>
               <line x1="50" y1="43" x2="56" y2="43" stroke="#2b1d16" stroke-width="2"/>`
            : "";

        return `
        <svg viewBox="0 0 106 86" aria-hidden="true">
            <!-- Shoulders -->
            <path d="M18 86 Q22 64 53 64 Q84 64 88 86 Z" fill="${reg.shirt}" stroke="#2b1d16" stroke-width="2.2"/>
            <!-- Neck -->
            <rect x="47" y="56" width="12" height="12" rx="4" fill="${reg.skin}"/>
            <!-- Back hair -->
            <circle cx="53" cy="39" r="24" fill="${reg.hair}" stroke="#2b1d16" stroke-width="2"/>
            <!-- Head -->
            <circle cx="53" cy="43" r="20" fill="${reg.skin}" stroke="#2b1d16" stroke-width="2.2"/>
            <!-- Hair bangs -->
            <path d="M33 38 Q42 24 53 26 Q66 24 73 38 Q63 31 53 33 Q42 31 33 38 Z" fill="${reg.hair}"/>
            ${acc}
            <!-- Eyes -->
            <circle cx="44" cy="43" r="2.6" fill="#2b1d16"/>
            <circle cx="62" cy="43" r="2.6" fill="#2b1d16"/>
            <!-- Cheeks -->
            <ellipse cx="38" cy="49" rx="3.5" ry="2" fill="rgba(225, 110, 95, 0.45)"/>
            <ellipse cx="68" cy="49" rx="3.5" ry="2" fill="rgba(225, 110, 95, 0.45)"/>
            ${glasses}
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
        const candidates = REGULARS.filter(r => !currentRegular || r.name !== currentRegular.name);
        currentRegular = pickRandom(candidates);
        currentOrder = generateOrder();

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

    function renderOrderTags() {
        if (!currentOrder) return;
        const keys = ["temp", "base", "milk", "finish"];
        elOrderTags.innerHTML = keys.map(k => {
            const val = currentOrder[k];
            const matched = cup[k] === val;
            return `<span class="order-tag ${matched ? "matched" : ""}">${LABELS[k][val]}</span>`;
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
        setTimeout(() => el.remove(), 1300);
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
            if (state.upgrades.goldMachine) tip += 1;
            if (state.upgrades.pastry && state.streak >= 3) tip += 2;
            if (state.streak > 0 && state.streak % 5 === 0) tip += 2;

            sfxServeGood();
            elCustomerAvatar.innerHTML = renderAvatarSVG(currentRegular, "ecstatic");
            elOrderText.textContent = `“${pickRandom(currentRegular.thanks)}”`;
            showFloatToast(`+$${tip} ✨ Perfect!`, "good");
            if (rushActive) rushPerfect++;
        } else {
            state.streak = 0;
            tip = Math.max(1, matches);
            sfxServeOkay();
            elCustomerAvatar.innerHTML = renderAvatarSVG(currentRegular, "confused");
            const funnyLines = [
                "Not quite what I ordered, but honestly? I'm into it.",
                "Surprise remix! Bold choice, barista.",
                "Close enough—caffeine is caffeine!"
            ];
            elOrderText.textContent = `“${pickRandom(funnyLines)}”`;
            showFloatToast(`+$${tip} · ${matches}/4 match`, "okay");
        }

        state.tips += tip;
        state.served += 1;
        if (rushActive) {
            rushServed += 1;
            rushTips += tip;
        }
        saveState();
        updateHUD();

        const pauseMs = rushActive ? 420 : 1050;
        const t1 = setTimeout(() => {
            elCustomerWrap.classList.add("leaving");
            const t2 = setTimeout(() => {
                elCustomerWrap.classList.remove("leaving");
                resetCup(true);
                locked = false;
                if (elRushModal.classList.contains("hidden")) {
                    spawnCustomer();
                    sfxBell();
                }
            }, rushActive ? 140 : 250);
            transitionTimers.push(t2);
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
    }

    // --- HUD & Ambience ---
    function updateHUD() {
        elTips.textContent = `$${state.tips}`;
        elServed.textContent = state.served;
        elStreak.textContent = `${state.streak}🔥`;
        elChalkBest.textContent = state.bestRush > 0 ? `Best Rush: ${state.bestRush} cups` : "Best Rush: —";

        const fillPct = Math.min(88, Math.round((state.tips / 60) * 88));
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
        if (!state.sound && lofiPlaying) toggleLofi();
        saveState();
        updateSoundButton();
    });

    elPropCat.addEventListener("click", () => {
        sfxPurr();
        const purrs = ["Purrrr~ 🧡", "Bean loves you! 🐾", "Mrrp! ☕"];
        showFloatToast(pickRandom(purrs), "good");
    });

    elPropLofi.addEventListener("click", toggleLofi);

    // Keyboard shortcuts: Enter to serve, Escape to close modal or rinse cup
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
            if (!anyModalOpen && !elBtnServe.disabled) {
                serveDrink();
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
