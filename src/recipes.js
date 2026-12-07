window.KITCHEN_DATA = (function() {

  // ---------------------------------------------------------
  // ANIMATED TECHNICAL VISUAL AIDS
  // ---------------------------------------------------------
  const AIDS = {
    grate: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <rect x="6" y="10" width="39" height="34" rx="6" fill="#edf7f1" stroke="#1a7450" stroke-width="1.5"/>
        <rect x="13" y="21" width="9" height="3" rx="1" transform="rotate(-15 13 21)" fill="#eab308" class="anim-pop"/>
        <rect x="26" y="27" width="9" height="3" rx="1" transform="rotate(20 26 27)" fill="#f59e0b" class="anim-pop-d1"/>
        <rect x="17" y="33" width="9" height="3" rx="1" transform="rotate(-5 17 33)" fill="#eab308" class="anim-pop"/>
        <text x="25" y="55" text-anchor="middle" font-size="6.4" font-weight="700" fill="#1a7450">FINELY GRATED</text>
        <rect x="53" y="10" width="39" height="34" rx="6" fill="#fdecec" stroke="#b91c1c"/>
        <rect x="64" y="19" width="16" height="14" rx="2" fill="#f59e0b"/>
        <text x="72" y="55" text-anchor="middle" font-size="6.4" fill="#b91c1c">CHUNKS CLUMP</text>
      </svg>`,
      text: '<strong>Grate, Never Cube:</strong> Grated Amul and cheddar melt evenly in seconds without scorching or leaving rubbery lumps.'
    },
    roux: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <ellipse cx="49" cy="34" rx="34" ry="15" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
        <circle cx="37" cy="33" r="2.2" fill="#d97706" class="anim-bubble"/>
        <circle cx="51" cy="35" r="2.5" fill="#d97706" class="anim-bubble-d1"/>
        <circle cx="62" cy="31" r="2" fill="#d97706" class="anim-bubble"/>
        <path d="M28 16 H70" stroke="#1a7450" stroke-width="2" stroke-linecap="round" class="anim-sweep"/>
        <text x="49" y="11" text-anchor="middle" font-size="6.6" font-weight="700" fill="#1a7450">30s BUBBLY PASTE</text>
        <text x="49" y="56" text-anchor="middle" font-size="6.3" fill="#575c58">STABILIZES CHEESE</text>
      </svg>`,
      text: '<strong>Quick Maida Roux:</strong> Cooking 1/2 tsp maida in butter for 30 s removes raw flour taste and keeps dip velvety as it cools.'
    },
    acidTiming: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <rect x="6" y="12" width="40" height="32" rx="6" fill="#edf7f1" stroke="#1a7450" stroke-width="1.4"/>
        <circle cx="26" cy="28" r="7" fill="#16a34a" class="anim-pop"/>
        <text x="26" y="54" text-anchor="middle" font-size="6.2" font-weight="700" fill="#1a7450">FRESH: EARLY</text>
        <rect x="52" y="12" width="40" height="32" rx="6" fill="#fef2f2" stroke="#be123c" stroke-width="1.4"/>
        <circle cx="72" cy="28" r="7" fill="#be123c" class="anim-pop-d1"/>
        <text x="72" y="54" text-anchor="middle" font-size="6.2" font-weight="700" fill="#be123c">PICKLED: OFF-HEAT</text>
      </svg>`,
      text: '<strong>Acid Timing Rule:</strong> Sauté <em>fresh</em> chilies/jalapeños early in butter. Fold <em>pickled</em> jalapeños/paprika in off-heat so vinegar never curdles milk.'
    },
    pastaWater: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <path d="M24 16 H56 L52 46 H28 L24 16Z" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
        <circle cx="36" cy="30" r="2" fill="#d97706" class="anim-pulse-dot"/>
        <circle cx="44" cy="36" r="2.2" fill="#d97706" class="anim-pulse-dot"/>
        <path d="M60 28 C72 28, 76 34, 76 42" stroke="#1d4ed8" stroke-width="2.5" stroke-linecap="round" class="anim-sweep"/>
        <text x="49" y="56" text-anchor="middle" font-size="6.6" font-weight="700" fill="#1d4ed8">1/4 CUP STARCHY WATER</text>
      </svg>`,
      text: '<strong>Liquid Gold Emulsion:</strong> Reserve 1/4 cup cloudy pasta water before draining—starch binds butter, milk, and tomato sauce onto every noodle.'
    },
    preToast: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <rect x="14" y="28" width="70" height="14" rx="4" fill="#eab308" stroke="#854d0e" stroke-width="1.6"/>
        <rect x="14" y="24" width="70" height="6" rx="2" fill="#b45309"/>
        <rect x="20" y="13" width="58" height="11" rx="3" fill="#fde047" class="anim-melt"/>
        <text x="49" y="54" text-anchor="middle" font-size="6.5" font-weight="700" fill="#1a7450">CRISP BARRIER UNDER FILLING</text>
      </svg>`,
      text: '<strong>Anti-Soggy Pre-Toast:</strong> Toast the top side golden first, flip, then spread filling onto the crisp surface so moisture never soaks the bread.'
    },
    lidSteam: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <path d="M18 32 C18 14, 80 14, 80 32Z" fill="rgba(29,78,216,0.12)" stroke="#1d4ed8" stroke-width="1.8"/>
        <rect x="14" y="34" width="70" height="10" rx="3" fill="#eab308" stroke="#854d0e" stroke-width="1.5"/>
        <path d="M36 30 Q34 23 38 19" stroke="#1d4ed8" stroke-width="1.8" stroke-linecap="round" class="anim-steam"/>
        <path d="M62 30 Q64 23 60 19" stroke="#1d4ed8" stroke-width="1.8" stroke-linecap="round" class="anim-steam-d1"/>
        <text x="49" y="55" text-anchor="middle" font-size="6.4" font-weight="700" fill="#1d4ed8">COVER 3-4m · UNCOVER 1m</text>
      </svg>`,
      text: '<strong>Lid-Steam + Uncover Crisp:</strong> Covering traps steam to melt cheese and mellow raw onions; uncovering for the final 60 s restores maximum crunch.'
    },
    saltSqueeze: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <ellipse cx="49" cy="22" rx="24" ry="12" fill="#fef3c7" stroke="#a65c00" stroke-width="1.8" class="anim-squeeze"/>
        <circle cx="42" cy="40" r="2.3" fill="#3b82f6" class="anim-drop"/>
        <circle cx="56" cy="40" r="2.3" fill="#3b82f6" class="anim-drop-d1"/>
        <text x="49" y="56" text-anchor="middle" font-size="6.5" font-weight="700" fill="#1a7450">1/4 TSP SALT · SQUEEZE DRY</text>
      </svg>`,
      text: '<strong>Osmosis Water-Drawer:</strong> Tossing grated potato + onion with 1/4 tsp salt for 2 min draws out hidden water—twist in a towel until bone-dry.'
    },
    rostiSeal: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <ellipse cx="49" cy="30" rx="38" ry="18" fill="#d97706" stroke="#78350f" stroke-width="1.8"/>
        <ellipse cx="49" cy="30" rx="23" ry="10" fill="#fde047" stroke="#b45309" stroke-width="1.4" class="anim-melt"/>
        <text x="49" y="32.5" text-anchor="middle" font-size="6.5" font-weight="800" fill="#78350f">CHEESE CORE</text>
        <text x="49" y="56" text-anchor="middle" font-size="6.3" font-weight="700" fill="#1a7450">LEAVE 1-INCH BORDER</text>
      </svg>`,
      text: '<strong>1-Inch Border Seal:</strong> Keep grated Amul cheese 1 inch inside the potato disc edge, then tuck the top potato layer down to lock in molten cheese.'
    },
    pith: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <path d="M13 48 A36 36 0 0 1 85 48" stroke="#e8751a" stroke-width="7" stroke-linecap="round"/>
        <path d="M20 48 A29 29 0 0 1 78 48" stroke="#dedad2" stroke-width="6"/>
        <path d="M26 48 A23 23 0 0 1 72 48" fill="#f7b731"/>
        <path d="M24 14 Q49 4 74 14" stroke="#1a7450" stroke-width="2.2" stroke-linecap="round" class="anim-sweep"/>
        <text x="49" y="8" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1a7450">OUTER ZEST ONLY</text>
        <text x="49" y="31" text-anchor="middle" font-size="6.3" font-weight="700" fill="#8f1d2c">AVOID WHITE PITH</text>
      </svg>`,
      text: '<strong>Peel Depth Guide:</strong> Shave only the colored oil-rich outer skin. White spongy pith releases bitter limonin when simmered.'
    },
    simmer: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <rect x="6" y="22" width="25" height="28" rx="4" fill="#f1efe9" stroke="#cfc9bc"/>
        <circle cx="18" cy="40" r="1.5" fill="#8f1d2c" class="anim-pulse-dot"/>
        <text x="18" y="16" text-anchor="middle" font-size="6.3" fill="#575c58">TOO LOW</text>
        <rect x="36.5" y="22" width="25" height="28" rx="4" fill="#edf7f1" stroke="#1a7450" stroke-width="1.5"/>
        <circle cx="44" cy="44" r="2.1" fill="#1a7450" class="anim-bubble"/>
        <circle cx="53" cy="42" r="1.8" fill="#1a7450" class="anim-bubble-d1"/>
        <circle cx="48" cy="45" r="1.6" fill="#1a7450" class="anim-bubble-d2"/>
        <text x="49" y="16" text-anchor="middle" font-size="6.4" font-weight="700" fill="#1a7450">3/10 IDEAL</text>
        <rect x="67" y="22" width="25" height="28" rx="4" fill="#fdecec" stroke="#b91c1c"/>
        <circle cx="75" cy="42" r="3.2" fill="#b91c1c" class="anim-bubble"/>
        <circle cx="84" cy="40" r="3.6" fill="#b91c1c" class="anim-bubble-d1"/>
        <text x="79" y="16" text-anchor="middle" font-size="6.3" fill="#b91c1c">SCORCHES</text>
      </svg>`,
      text: '<strong>Simmer Intensity (3/10):</strong> Small, steady rim bubbles. Rolling boils evaporate juice too fast and turn pectin bitter.'
    },
    nappe: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <ellipse cx="38" cy="29" rx="26" ry="15" fill="#8f1d2c"/>
        <rect x="62" y="26" width="29" height="6" rx="3" fill="#8c918e"/>
        <path d="M18 29 H58" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" class="anim-sweep"/>
        <text x="38" y="54" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1a7450">CLEAN LINE HOLDS</text>
      </svg>`,
      text: '<strong>Spoon-Coat (Nappe) Test:</strong> Draw a finger across the coated spoon back. If the line holds without flooding back, thickness is ready.'
    },
    dice6mm: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <rect x="10" y="10" width="16" height="16" rx="3" fill="#e9a95c" stroke="#a65c00" stroke-width="1.4" class="anim-pop"/>
        <rect x="30" y="10" width="16" height="16" rx="3" fill="#e9c46a" stroke="#a65c00" stroke-width="1.4" class="anim-pop-d1"/>
        <rect x="50" y="10" width="16" height="16" rx="3" fill="#e9a95c" stroke="#a65c00" stroke-width="1.4" class="anim-pop"/>
        <line x1="10" y1="36" x2="26" y2="36" stroke="#1a7450" stroke-width="1.8"/>
        <line x1="10" y1="32" x2="10" y2="40" stroke="#1a7450" stroke-width="1.8"/>
        <line x1="26" y1="32" x2="26" y2="40" stroke="#1a7450" stroke-width="1.8"/>
        <text x="18" y="51" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1a7450">6 mm</text>
        <text x="65" y="42" text-anchor="middle" font-size="6.8" fill="#575c58">1/4 inch</text>
      </svg>`,
      text: '<strong>6 mm Precision Dice:</strong> Uniform 1/4-inch cubes soften at the exact minute the cold-pressed juice glazes.'
    },
    panTrail: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <circle cx="49" cy="30" r="24" fill="#c86d1f" opacity="0.88"/>
        <path d="M29 30 H69" stroke="#f6f5f2" stroke-width="6.5" stroke-linecap="round" class="anim-sweep"/>
        <text x="49" y="32.5" text-anchor="middle" font-size="6.4" font-weight="700" fill="#575c58">1 SEC TRAIL</text>
      </svg>`,
      text: '<strong>Glaze Reduction Cue:</strong> Drag a spatula across the pan bottom—when the path stays clear for ~1 second, stop heat.'
    },
    lumps: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <rect x="6" y="11" width="39" height="34" rx="6" fill="#edf7f1" stroke="#1a7450" stroke-width="1.5"/>
        <circle cx="18" cy="25" r="3" fill="#d9a05b" class="anim-pop"/>
        <circle cx="33" cy="31" r="2.6" fill="#d9a05b" class="anim-pop-d1"/>
        <circle cx="24" cy="36" r="2.1" fill="#d9a05b" class="anim-pop"/>
        <text x="25" y="55" text-anchor="middle" font-size="6.4" font-weight="700" fill="#1a7450">IDEAL LUMPS</text>
        <rect x="53" y="11" width="39" height="34" rx="6" fill="#fdecec" stroke="#b91c1c"/>
        <text x="72" y="30" text-anchor="middle" font-size="6.3" fill="#b91c1c">OVERMIXED</text>
        <text x="72" y="55" text-anchor="middle" font-size="6.4" fill="#b91c1c">TOUGH WAFFLE</text>
      </svg>`,
      text: '<strong>Lump Preservation:</strong> Stop folding at 12–15 spatula turns while small pea-sized lumps remain to avoid chewy gluten.'
    },
    pour80: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <rect x="14" y="6" width="70" height="48" rx="7" fill="#2c312e"/>
        <rect x="23" y="13" width="52" height="34" rx="5" fill="#e9c46a" stroke="#a65c00" stroke-width="1.5" stroke-dasharray="3 2" class="anim-pour"/>
        <text x="49" y="33" text-anchor="middle" font-size="8.8" font-weight="800" fill="#5c3600">80% ZONE</text>
      </svg>`,
      text: '<strong>80% Center Pour Zone:</strong> Leave a 20% border around the grid so closing the lid spreads batter without overflow.'
    },
    steamCurve: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <rect x="10" y="6" width="54" height="42" fill="rgba(185,28,28,0.08)"/>
        <path d="M10 47 Q27 10 47 16 T88 45" stroke="#a65c00" stroke-width="2.5" fill="none"/>
        <circle cx="76" cy="36" r="3.2" fill="#1a7450" class="anim-pulse-dot"/>
        <line x1="64" y1="6" x2="64" y2="50" stroke="#1a7450" stroke-width="1.5" stroke-dasharray="2 2"/>
        <text x="36" y="44" text-anchor="middle" font-size="6" font-weight="700" fill="#b91c1c">DO NOT OPEN</text>
        <text x="79" y="28" text-anchor="middle" font-size="6.2" font-weight="700" fill="#1a7450">CRISP</text>
      </svg>`,
      text: '<strong>Steam-Drop Method:</strong> Never lift before 3:00. When side steam drops to a thin wisp around 3:45–4:00, crust is set.'
    },
    wireRack: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <rect x="14" y="12" width="70" height="12" rx="3" fill="#d99b26"/>
        <line x1="10" y1="28" x2="88" y2="28" stroke="#575c58" stroke-width="2.5"/>
        <path d="M29 33 V44" stroke="#1a7450" stroke-width="2" stroke-linecap="round" class="anim-air"/>
        <path d="M49 33 V44" stroke="#1a7450" stroke-width="2" stroke-linecap="round" class="anim-air-d1"/>
        <path d="M69 33 V44" stroke="#1a7450" stroke-width="2" stroke-linecap="round" class="anim-air-d2"/>
        <text x="49" y="56" text-anchor="middle" font-size="6.4" font-weight="700" fill="#1a7450">STEAM ESCAPES DOWN</text>
      </svg>`,
      text: '<strong>Wire Rack Airflow:</strong> Flat plates trap underside steam and soften crusts in 60 s. Cool single-layer on a wire rack.'
    },
    sandwich: {
      svg: `<svg width="98" height="60" viewBox="0 0 98 60" fill="none">
        <g class="anim-press">
          <rect x="27" y="4" width="44" height="14" rx="4" fill="#d94862"/>
          <text x="49" y="13" text-anchor="middle" font-size="6.4" font-weight="700" fill="#fff">FRUIT CHUNK</text>
        </g>
        <path d="M29 27 C39 21, 59 21, 69 27 C59 33, 39 33, 29 27Z" fill="#1a7450"/>
        <rect x="27" y="36" width="44" height="14" rx="4" fill="#d94862"/>
        <text x="49" y="45" text-anchor="middle" font-size="6.4" font-weight="700" fill="#fff">FRUIT CHUNK</text>
      </svg>`,
      text: '<strong>Kuvings Auger Sandwich:</strong> Drop lightweight herb leaves immediately before a firm fruit chunk so the auger presses them.'
    }
  };

  // ---------------------------------------------------------
  // BUILT-IN RECIPES (ALL 8: 4 COMFORT + 4 WAFFLE STUDIO)
  // ---------------------------------------------------------
  const BUILTIN_VIEWS = [
    { id: 'hub', label: 'Master Hub', dot: '#5b4b8a', accent: '#5b4b8a' },
    { id: 'r1', label: '01 · Cheese Dip', dot: '#d97706', accent: '#d97706' },
    { id: 'r2', label: '02 · Pink Pasta', dot: '#be123c', accent: '#be123c' },
    { id: 'r3', label: '03 · Cheese Toast', dot: '#b45309', accent: '#b45309' },
    { id: 'r4', label: '04 · Cheesy Rösti', dot: '#15803d', accent: '#15803d' },
    { id: 'g1', label: '05 · Cranberry', dot: '#8f1d2c', accent: '#8f1d2c' },
    { id: 'g2', label: '06 · Apple Sauce', dot: '#b45d18', accent: '#b45d18' },
    { id: 'g3', label: '07 · Waffles', dot: '#a36810', accent: '#a36810' },
    { id: 'g4', label: '08 · Cooler', dot: '#1a7450', accent: '#1a7450' },
    { id: 'ref', label: 'Reference', dot: '#1d4ed8', accent: '#1d4ed8' }
  ];

  const DEFAULT_SELECTIONS = {
    r1: { method: 'roux', cheese: 'amul_cheddar', heat: 'pickled_mix', onion: 'with_onion' },
    r2: { chili: 'fresh_chilies', cheese: 'amul_block', herbs: 'fresh_basil' },
    r3: { style: 'open_toast', cook: 'tawa', aromatics: 'flash_saute', butter: 'garlic_herb' },
    r4: { potato: 'raw_salt', core: 'amul_only', binder: 'cornstarch', fat: 'butter_ghee' },
    g1: { berry: 'fresh', liquid: 'citrus', peel: 'orange_strip', sweetener: 'white', aromatic: 'vanilla' },
    g2: { fruit: 'apple', liquid: 'apple_juice', fat: 'unsalted_butter', sweetener: 'brown_sugar' },
    g3: { liquid: 'whole_milk', fat: 'butter', crisp: 'standard', aroma: 'citrus_pulp' },
    g4: { base: 'watermelon', citrus: 'lime', herb: 'mint', finish: 'black_salt' }
  };

  const BUILTIN_PRESETS = {
    r1: [
      { name: 'Ultimate Spicy Cheddar Dip', scale: 1, sel: { method: 'roux', cheese: 'amul_cheddar', heat: 'pickled_mix', onion: 'with_onion' } },
      { name: '2-Min Microwave Quick Dip', scale: 1, sel: { method: 'microwave', cheese: 'amul_only', heat: 'mild_garlic', onion: 'no_onion' } },
      { name: 'Mayo/Cream Ultra-Rich', scale: 1, sel: { method: 'mayo_cream', cheese: 'amul_only', heat: 'fresh_red', onion: 'no_onion' } }
    ],
    r2: [
      { name: 'Upgraded Fresh-Chili Parma Rosa', scale: 1, sel: { chili: 'fresh_chilies', cheese: 'amul_block', herbs: 'fresh_basil' } },
      { name: 'Classic Pantry Pink Sauce', scale: 1, sel: { chili: 'chili_flakes', cheese: 'amul_block', herbs: 'oregano_only' } }
    ],
    r3: [
      { name: 'Café Open Toast (Tawa)', scale: 1, sel: { style: 'open_toast', cook: 'tawa', aromatics: 'flash_saute', butter: 'garlic_herb' } },
      { name: 'Air Fryer Bubbly Toast', scale: 1, sel: { style: 'open_toast', cook: 'air_fryer', aromatics: 'flash_saute', butter: 'garlic_herb' } },
      { name: 'Garlic-Butter Grilled Cheese', scale: 1, sel: { style: 'grilled_cheese', cook: 'tawa', aromatics: 'raw_mix', butter: 'garlic_herb' } }
    ],
    r4: [
      { name: 'Crispy Salt-Squeezed Rösti', scale: 1, sel: { potato: 'raw_salt', core: 'amul_only', binder: 'cornstarch', fat: 'butter_ghee' } },
      { name: 'Cheese-Pull Mozzarella Rösti', scale: 1, sel: { potato: 'raw_salt', core: 'amul_mozz', binder: 'cornstarch', fat: 'butter_ghee' } }
    ],
    g1: [
      { name: 'Classic Ruby 1×', scale: 1, sel: { berry: 'fresh', liquid: 'citrus', peel: 'orange_strip', sweetener: 'white', aromatic: 'vanilla' } },
      { name: 'Pantry Dried Spiced', scale: 1, sel: { berry: 'dried', liquid: 'water_lemon', peel: 'none', sweetener: 'brown', aromatic: 'whole_spice' } }
    ],
    g2: [
      { name: 'Kuvings Apple 1×', scale: 1, sel: { fruit: 'apple', liquid: 'apple_juice', fat: 'unsalted_butter', sweetener: 'brown_sugar' } },
      { name: 'Quick Caramel Banana', scale: 1, sel: { fruit: 'banana', liquid: 'apple_juice', fat: 'salted_butter', sweetener: 'maple_honey' } }
    ],
    g3: [
      { name: 'Sunday Crisp 2×', scale: 2, sel: { liquid: 'buttermilk', fat: 'ghee', crisp: 'cornstarch', aroma: 'citrus_pulp' } },
      { name: 'Dairy-Free Crisp 1×', scale: 1, sel: { liquid: 'oat_milk', fat: 'oil', crisp: 'cornstarch', aroma: 'vanilla_only' } }
    ],
    g4: [
      { name: 'Classic Cooler 1×', scale: 1, sel: { base: 'watermelon', citrus: 'lime', herb: 'mint', finish: 'black_salt' } },
      { name: 'Spa Cucumber Ginger', scale: 1, sel: { base: 'wm_cucumber', citrus: 'lemon', herb: 'ginger', finish: 'sea_salt' } }
    ]
  };

  const OPTION_GROUPS = {
    r1: [
      { key: 'method', label: 'Cooking Method', options: [{ value: 'roux', label: 'Stovetop Roux' }, { value: 'microwave', label: '2-Min Microwave' }, { value: 'stovetop_quick', label: 'Quick One-Pan' }, { value: 'mayo_cream', label: 'Mayo / Cream Hack' }] },
      { key: 'cheese', label: 'Cheese Blend', options: [{ value: 'amul_cheddar', label: 'Amul + Cheddar' }, { value: 'amul_only', label: '100% Amul' }] },
      { key: 'heat', label: 'Chili & Tang', options: [{ value: 'pickled_mix', label: 'Pickled Jalapeño + Paprika' }, { value: 'fresh_red', label: 'Fresh Green & Red Chili' }, { value: 'mild_garlic', label: 'Mild Garlic-Herb' }] },
      { key: 'onion', label: 'Onion Base', options: [{ value: 'with_onion', label: 'With Sautéed Onion' }, { value: 'no_onion', label: 'No Onion' }] }
    ],
    r2: [
      { key: 'chili', label: 'Heat Source', options: [{ value: 'fresh_chilies', label: 'Fresh Green & Red Chilies' }, { value: 'chili_flakes', label: 'Dried Chili Flakes' }] },
      { key: 'cheese', label: 'Melting Finish', options: [{ value: 'amul_block', label: 'Grated Amul Block' }, { value: 'amul_mozz', label: 'Amul + Mozzarella' }] },
      { key: 'herbs', label: 'Herb Finish', options: [{ value: 'fresh_basil', label: 'Oregano + Fresh Basil' }, { value: 'oregano_only', label: 'Dried Oregano Only' }] }
    ],
    r3: [
      { key: 'style', label: 'Build Style', options: [{ value: 'open_toast', label: 'Open Café Toast' }, { value: 'grilled_cheese', label: 'Grilled Cheese Sandwich' }] },
      { key: 'cook', label: 'Appliance', options: [{ value: 'tawa', label: 'Pan / Tawa (Covered)' }, { value: 'air_fryer', label: 'Air Fryer / Oven 180°C' }] },
      { key: 'aromatics', label: 'Veggie Prep', options: [{ value: 'flash_saute', label: 'Flash-Sauté 60s' }, { value: 'raw_mix', label: 'Raw Mix-In' }] },
      { key: 'butter', label: 'Crust Spread', options: [{ value: 'garlic_herb', label: 'Garlic-Herb Butter' }, { value: 'plain', label: 'Plain Salted Butter' }] }
    ],
    r4: [
      { key: 'potato', label: 'Potato Prep', options: [{ value: 'raw_salt', label: 'Raw + Salt-Squeeze' }, { value: 'parboiled', label: 'Par-Boiled (Fluffier)' }] },
      { key: 'core', label: 'Cheese Core', options: [{ value: 'amul_only', label: '100% Amul Core' }, { value: 'amul_mozz', label: 'Amul + Mozzarella Pull' }] },
      { key: 'binder', label: 'Crisp Binder', options: [{ value: 'cornstarch', label: 'Cornstarch (Shatter)' }, { value: 'maida', label: 'Maida (All-Purpose)' }] },
      { key: 'fat', label: 'Frying Fat', options: [{ value: 'butter_ghee', label: '50/50 Butter + Ghee' }, { value: 'oil', label: 'Neutral Cooking Oil' }] }
    ],
    g1: [
      { key: 'berry', label: 'Cranberry Type', options: [{ value: 'fresh', label: 'Fresh / Frozen' }, { value: 'dried', label: 'Sweetened Dried' }] },
      { key: 'liquid', label: 'Liquid Base', options: [{ value: 'citrus', label: 'Kuvings Citrus' }, { value: 'water_lemon', label: 'Water + Lemon' }] },
      { key: 'peel', label: 'Citrus Peel', options: [{ value: 'orange_strip', label: 'Orange Strip' }, { value: 'grated_zest', label: 'Grated Zest' }, { value: 'mosambi_strip', label: 'Mosambi Strip' }, { value: 'none', label: 'Omit' }] },
      { key: 'sweetener', label: 'Sweetener', options: [{ value: 'white', label: 'White Sugar' }, { value: 'brown', label: 'Brown / Jaggery' }] },
      { key: 'aromatic', label: 'Aromatic', options: [{ value: 'vanilla', label: 'Vanilla Extract' }, { value: 'whole_spice', label: 'Cinnamon / Cardamom' }] }
    ],
    g2: [
      { key: 'fruit', label: 'Fruit Base', options: [{ value: 'apple', label: 'Crisp Apple' }, { value: 'pear', label: 'Ripe Firm Pear' }, { value: 'banana', label: 'Firm Banana' }] },
      { key: 'liquid', label: 'Liquid Base', options: [{ value: 'apple_juice', label: 'Kuvings Apple Juice' }, { value: 'water_slurry', label: 'Water + Cornstarch' }] },
      { key: 'fat', label: 'Fat Base', options: [{ value: 'unsalted_butter', label: 'Unsalted Butter' }, { value: 'salted_butter', label: 'Salted Butter' }, { value: 'coconut_oil', label: 'Coconut Oil' }] },
      { key: 'sweetener', label: 'Sweetener', options: [{ value: 'brown_sugar', label: 'Brown Sugar' }, { value: 'maple_honey', label: 'Maple / Honey' }] }
    ],
    g3: [
      { key: 'liquid', label: 'Batter Liquid', options: [{ value: 'whole_milk', label: 'Whole Milk' }, { value: 'buttermilk', label: 'Buttermilk' }, { value: 'water', label: 'Plain Water' }, { value: 'oat_milk', label: 'Oat / Almond Milk' }] },
      { key: 'fat', label: 'Fat Choice', options: [{ value: 'butter', label: 'Melted Butter' }, { value: 'oil', label: 'Neutral Oil' }, { value: 'ghee', label: 'Melted Ghee' }] },
      { key: 'crisp', label: 'Crispness', options: [{ value: 'standard', label: 'Standard Mix' }, { value: 'cornstarch', label: '+1 tbsp Cornstarch' }] },
      { key: 'aroma', label: 'Aromatics', options: [{ value: 'citrus_pulp', label: 'Citrus Pulp + Vanilla' }, { value: 'vanilla_only', label: 'Vanilla Only' }] }
    ],
    g4: [
      { key: 'base', label: 'Base Fruit', options: [{ value: 'watermelon', label: '100% Watermelon' }, { value: 'wm_cucumber', label: '50/50 Watermelon-Cucumber' }] },
      { key: 'citrus', label: 'Citrus', options: [{ value: 'lime', label: 'Fresh Lime' }, { value: 'lemon', label: 'Fresh Lemon' }, { value: 'mosambi', label: 'Mosambi' }] },
      { key: 'herb', label: 'Herb / Zing', options: [{ value: 'mint', label: 'Fresh Mint' }, { value: 'basil', label: 'Fresh Basil' }, { value: 'ginger', label: 'Fresh Ginger' }] },
      { key: 'finish', label: 'Glass Finish', options: [{ value: 'black_salt', label: 'Black Salt' }, { value: 'chaat', label: 'Chaat Masala' }, { value: 'sea_salt', label: 'Sea Salt' }, { value: 'none', label: 'Pure (No Salt)' }] }
    ]
  };

  const EQUIPMENT_GUIDE = {
    r1: {
      defaultDevice: 'Heavy-Bottom Non-Stick Saucepan (16–20 cm) + Wire Whisk',
      deviceCue: 'Lowest flame (1/10–2/10) with continuous figure-8 whisking.',
      whenDefault: 'Standard stovetop heat distributes gently around the base so cheese emulsifies without scorching.',
      alternatives: [
        { name: 'Microwave-Safe Glass Bowl (Burst Heating)', when: 'Fastest 2-min solo dip or no stove available', adjustment: 'Switch Cooking Method above to "2-Min Microwave". Heat in 30s bursts at 100% power, whisking between each burst.' },
        { name: 'Improvised Double Boiler (Steel Bowl over Simmering Pot)', when: 'Thin-bottomed pan scorches easily or cooking 2x–3x batches', adjustment: 'Set a heatproof bowl over 2 cm simmering water (never touching water). Melts Amul + cheddar safely at 65°C with zero curdling.' },
        { name: 'Tri-Ply Stainless Steel Skillet + Heat Diffuser Tawa', when: 'No non-stick pan available', adjustment: 'Pre-place a heavy iron tawa underneath the steel pan to buffer direct burner hotspots and whisk corners constantly.' }
      ]
    },
    r2: {
      defaultDevice: 'Wide 24–28 cm Skillet / Sauté Pan + Deep Boiling Pot',
      deviceCue: 'Boil pasta salted at ~1%; finish sauce on Lowest Heat (2/10) with starchy water.',
      whenDefault: 'Wide surface area evaporates excess tomato moisture rapidly and lets pasta toss smoothly in glossy pink emulsion.',
      alternatives: [
        { name: 'Cast-Iron or Clay Handi + Saucepan', when: 'Retaining heat for table-side molten cheese pull', adjustment: 'Preheat 20% shorter and pull from flame 45s earlier—retained iron/clay heat finishes melting Amul + mozzarella off-heat.' },
        { name: 'OTG / Convection Oven Finish (Gratiné Baked Style)', when: 'Serving bubbling bubbly golden crust', adjustment: 'Assemble tossed pink pasta in an oven-safe dish, top with mozzarella, and broil at 200°C for 4–5 min until spotty brown.' },
        { name: 'One-Pot Deep Kadai Workflow', when: 'Minimizing dishes in a studio kitchen', adjustment: 'Boil pasta al dente, drain into a colander (reserving 1/4 cup water), wipe kadai dry, and build the butter-tomato roux in the same kadai.' }
      ]
    },
    r3: {
      defaultDevice: 'Heavy Flat Tawa / Skillet + Snug Fitting Lid',
      deviceCue: 'Med-Low (3/10) covered 3–4 min to melt top, then 60s uncovered to re-crisp base.',
      whenDefault: 'Conductive contact crisps the buttered underside while trapped lid steam melts cheddar + mozzarella evenly.',
      alternatives: [
        { name: 'Air Fryer / OTG Convection Oven (180°C)', when: 'Zero-attention bubbling brown cheese crust on open toast', adjustment: 'Switch Appliance above to "Air Fryer / Oven 180°C". Bake open toasts 4–5 min without cover; watch final 60s.' },
        { name: 'Electric Sandwich Griller / Panini Press', when: 'Pressed sealed grilled cheese toasties', adjustment: 'Select "Grilled Cheese Sandwich" style above, butter outer faces with garlic-herb butter, and press 3–4 min until golden.' },
        { name: 'Microwave + Flash Skillet Finish', when: 'Thick bakery bread needs inner cheese melt fast', adjustment: 'Pre-toast slices dry on skillet, melt filled toast 20s in microwave, then finish 60s in buttered hot skillet for crunch.' }
      ]
    },
    r4: {
      defaultDevice: 'Seasoned Non-Stick or Cast-Iron Skillet (20–24 cm) + Lid',
      deviceCue: 'Medium-Low (4/10) covered 2 min to cook raw starch through, then uncovered to crisp edges.',
      whenDefault: 'Flat contact sears bone-dry squeezed potato strands in 50/50 butter-ghee into a lacy golden crust.',
      alternatives: [
        { name: 'Heavy Iron Tawa (Dosa Tawa) + Stainless Dome Lid', when: 'Making larger 2x family rösti patties', adjustment: 'Heat diffuser spreads warmth evenly; allow +60s per side and slide with a wide offset metal turner.' },
        { name: 'Air Fryer Basket at 190°C (Brush Oil Both Sides)', when: 'Lighter oil finish or batch reheating', adjustment: 'Form compact sealed patties on perforated parchment, brush generously with oil/ghee, air-fry 10–12 min flipping at 7 min.' },
        { name: 'Waffle Iron "Potato Hash" Hack', when: 'Fastest zero-flip molten potato pocket', adjustment: 'Preheat waffle maker High, brush plates with oil, pack half potato mixture, add cheese core, top with potato, close 6–7 min.' }
      ]
    },
    g1: {
      defaultDevice: 'Kuvings Slow Juicer + Non-Reactive Saucepan (16–18 cm)',
      deviceCue: 'Kuvings cold-presses oil-rich juice; pan simmers gently at 3/10 (steady rim bubbles).',
      whenDefault: 'Stainless or enameled non-reactive cookware prevents acid from metallic off-flavors while cold-pressing keeps vitamin C bright.',
      alternatives: [
        { name: 'Manual Citrus Reamer / Fine Mesh Strainer', when: 'Skipping juicer cleanup or using Water + Lemon swap', adjustment: 'Switch Liquid Base above to "Water + Lemon". Hand-squeeze juice cleanly over a tea strainer to catch seeds and pith.' },
        { name: 'High-Speed Blender + Cheesecloth Squeeze', when: 'Whole peeled oranges without slow juicer', adjustment: 'Pulse peeled segmented citrus with 2 tbsp water and press firmly through a fine nut-milk bag or strainer.' },
        { name: 'Wide Copper/Glass Skillet (Ultra-Fast Reduction)', when: 'Cutting simmer time by ~2 min', adjustment: 'Wider evaporation surface reduces liquid faster—watch closely after 4 min and do the Nappe spoon test early.' }
      ]
    },
    g2: {
      defaultDevice: 'Kuvings Slow Juicer + Non-Stick Saucepan / Sauté Pan',
      deviceCue: 'Medium 5/10 uncovered until fork-tender cubes glaze in 1-sec pan trail.',
      whenDefault: 'Cold-pressed apple juice concentrates cleanly with 6 mm uniform dice without scorching sugars.',
      alternatives: [
        { name: 'Box Grater + Clean Kitchen Towel (No-Juicer Juice)', when: 'Making fresh apple juice without Kuvings', adjustment: 'Grate 1 juicing apple finely, wrap in clean muslin/towel, and twist firmly over a bowl to extract ~100 ml pure fresh juice.' },
        { name: 'Small Cup + Cornstarch Slurry', when: 'Fast pantry glaze using plain water', adjustment: 'Switch Liquid Base above to "Water + Cornstarch", whisking slurry into simmering diced apples during the final 60s.' },
        { name: 'Heavy Cast-Iron Skillet (Firm Banana Searing)', when: 'Caramelized Banana swap above', adjustment: 'Single-layer sear banana coins at 4/10 for 75s per side—cast iron builds deep brown butter caramel crust quickly.' }
      ]
    },
    g3: {
      defaultDevice: 'Belgian Waffle Maker (Non-Stick Deep Grid) + Wire Cooling Rack',
      deviceCue: 'Medium-High preheat until Ready Light ON; bake Lid CLOSED 3:45–4:00 (Steam-Drop).',
      whenDefault: 'Deep pocket iron traps steam to puff tender batter inside while crisping the outside; wire rack prevents bottom sogging.',
      alternatives: [
        { name: 'Wire Cooling Rack Fallback (Inverted Oven Grate / Skewer Bridge)', when: 'No standalone wire cooling rack handy', adjustment: 'Never place hot waffles on a flat ceramic plate! Bridge them across two butter knives or on your clean OTG/oven rack.' },
        { name: 'Heavy Cast-Iron / Non-Stick Skillet (Crisp Griddle Cakes)', when: 'No waffle iron available', adjustment: 'Spoon 1/3-cup portions onto ghee-brushed hot skillet, cover loosely 90s on Low-Med until edges lace crisp, flip 90s more.' },
        { name: 'Electric Sandwich Griller (Grill Plates)', when: 'Dorm or travel kitchen setup', adjustment: 'Brush deep grill plates lightly with neutral oil/ghee and bake 4.5 min—produces thinner, ultra-crisp pressed waffle bars.' }
      ]
    },
    g4: {
      defaultDevice: 'Kuvings Cold Press Juicer (Smart Cap Closed) + Chilled Glasses',
      deviceCue: 'Cold-press chilled 4–5 cm chunks; sandwich leaves before firm fruit chunks; flush 240 ml water immediately.',
      whenDefault: 'Slow auger extraction produces zero heat friction, preserving bright pink color and crisp fresh lime/mint oils.',
      alternatives: [
        { name: 'High-Speed Blender + Fine Mesh Chinois Strainer', when: 'No slow juicer on hand', adjustment: 'Blend chilled seedless watermelon, peeled lime segments, and mint at low speed 15s (don’t over-whip pulp), then strain with a spoon.' },
        { name: 'Potato Masher + Fine Tea Strainer (Rustic Mudddle)', when: 'Single small glass without power appliances', adjustment: 'Muddle crushed mint + lime with ripe cubed watermelon in a pitcher for 60s, stir in ice, and double-strain into a glass.' }
      ]
    }
  };

  const OPTION_DETAILS = {
    r1: {
      method: {
        roux: { spec: 'Default · Butter + 1/2 tsp maida cooked 30s forms a flour-fat emulsion that binds Amul & cheddar cleanly.', cue: '30s bubbly blonde paste before milk; lowest flame for cheese.' },
        microwave: { spec: 'Fastest 2-min bowl hack · Uses short 30s microwave bursts instead of pan roux.', cue: 'Stir briskly every 30s so edges never overheat or split.' },
        stovetop_quick: { spec: 'One-Pan Direct Melt · Simmers garlic/butter/milk directly with grated Amul block.', cue: 'Low flame 2/10—Amul sodium citrate emulsifies without flour.' },
        mayo_cream: { spec: 'Room-Temp Stay-Soft Hack · Whisked mayo/cream + hot water stays dippable even cooled.', cue: 'Whisk vigorously off-heat until silky glossy ribbon.' }
      },
      cheese: {
        amul_cheddar: { spec: 'Default Blend · 50% Amul processed (emulsifier stability) + 50% Aged Cheddar (sharp savory bite).', cue: 'Finely grate both cheeses before turning burner on.' },
        amul_only: { spec: '100% Amul Block · Creamily mild, kid-friendly, melts fastest with highest sodium-citrate stability.', cue: 'Needs slightly less extra salt—taste before seasoning.' }
      },
      heat: {
        pickled_mix: { spec: 'Default Tang · Sweet paprika cooked early + pickled jalapeños folded OFF-HEAT.', cue: 'Fold brine/jalapeños last so acid never curdles warm milk.' },
        fresh_red: { spec: 'Fresh Chili Heat · Fresh green & red chilies sautéed in butter early for clean capsicum aroma.', cue: 'Bloom 60s in warm butter until fragrant.' },
        mild_garlic: { spec: 'Mild Herb · Roasted garlic + Italian oregano without fiery chilies.', cue: 'Infuse butter with minced garlic on Low 45s without browning.' }
      },
      onion: {
        with_onion: { spec: 'Default Savory Base · Finely minced sweet onion adds texture & sweetness.', cue: 'Sweat 90–120s translucent before maida.' },
        no_onion: { spec: 'Smooth Velvet Texture · Skips onions for ultra-smooth nacho-bar queso.', cue: 'Saves 2 min prep time cleanly.' }
      }
    },
    r2: {
      chili: {
        fresh_chilies: { spec: 'Default Fresh Heat · Slit green & chopped red chilies bloomed directly in garlic oil/butter.', cue: 'Sauté 45s gently—keeps bright vegetable heat.' },
        chili_flakes: { spec: 'Pantry Dried Heat · Crushed red pepper flakes bloomed briefly in fat.', cue: 'Keep heat Med-Low 15s so flakes infuse oil without blackening.' }
      },
      cheese: {
        amul_block: { spec: 'Default Silky Emulsion · Grated Amul melts seamlessly into tomato-milk pink sauce.', cue: 'Turn flame OFF or lowest before sprinkling & tossing with pasta water.' },
        amul_mozz: { spec: 'Stretchy Cheese Pull · Half Amul + half shredded mozzarella for gooey strands.', cue: 'Toss in 2 batches off-heat so mozzarella melts without stringy clumps.' }
      },
      herbs: {
        fresh_basil: { spec: 'Default Aromatic Finish · Dried oregano simmered + torn fresh basil leaves folded last.', cue: 'Tear basil by hand off-heat to prevent bruising.' },
        oregano_only: { spec: 'Pantry Classic · 100% dried oregano simmered in the tomato reduction.', cue: 'Rub dried oregano between palms to wake essential oils.' }
      }
    },
    r3: {
      style: {
        open_toast: { spec: 'Default Café Style · Pre-toasted crisp top face topped with creamy veg-cheese mound.', cue: 'Toast underside covered to melt top without burning bottom.' },
        grilled_cheese: { spec: 'Sealed Sandwich · Two bread slices pressed together with melty filling & garlic butter.', cue: 'Cook low & slow 2.5 min per side with light spatula press.' }
      },
      cook: {
        tawa: { spec: 'Default Pan / Tawa + Lid · Direct butter-crisp bottom with trapped lid steam for veggies & cheese.', cue: '3–4 min Low covered, then 60s uncovered.' },
        air_fryer: { spec: 'Air Fryer / Convection Oven 180°C · Circulating hot air creates bubbly brown cheese spots.', cue: '180°C for 4–5 min on open toast (check at 4:00).' }
      },
      aromatics: {
        flash_saute: { spec: 'Default Flash-Sauté · Onions/capsicum softened 60s in butter to remove raw water & bite.', cue: 'Spreads drier filling so bread never goes soggy.' },
        raw_mix: { spec: 'Crunchy Raw Mix · Crisp chopped peppers/onions mixed straight into mayo/cheese binder.', cue: 'Keep dices super fine (3–4 mm) so they warm through.' }
      },
      butter: {
        garlic_herb: { spec: 'Default Compound Crust · Softened butter mixed with minced garlic & parsley/oregano.', cue: 'Brush edge-to-edge on exterior face for golden garlicky crunch.' },
        plain: { spec: 'Clean Salted Butter · Pure Amul salted butter lets veggie/cheese flavors lead.', cue: 'Spread evenly while bread is slightly warm.' }
      }
    },
    r4: {
      potato: {
        raw_salt: { spec: 'Default Salt-Squeeze · Raw grated potato + onion rested 2 min with 1/4 tsp salt & wrung dry.', cue: 'Squeeze in cloth towel until bone-dry before mixing binder.' },
        parboiled: { spec: 'Par-Boiled Tender · Pre-cooked potatoes yield a softer, hash-brown tender center.', cue: 'Grate cooled par-boiled potatoes gently so strands stay intact.' }
      },
      core: {
        amul_only: { spec: 'Default Savory Core · Grated Amul stuffed 1 inch inside border melts into salty fondue.', cue: 'Leave clean 1-inch potato margin all around before sealing.' },
        amul_mozz: { spec: 'Molten Cheese Pull · Half Amul + half mozzarella core stretches dramatically when cut.', cue: 'Rest 90s out of skillet so molten core doesn’t flood immediately.' }
      },
      binder: {
        cornstarch: { spec: 'Default Shatter Crisp · 1 tbsp cornstarch absorbs trace moisture for lacy brittle crust.', cue: 'Wait 4 min before flipping so starch sets cleanly.' },
        maida: { spec: 'Bakery Hold · All-purpose maida holds thick family patties firmly together during flip.', cue: 'Slightly softer bite; brown gently 4–5 min per side.' }
      },
      fat: {
        butter_ghee: { spec: 'Default 50/50 Butter + Ghee · Ghee raises smoke point while butter gives rich dairy brown flavor.', cue: 'Heat 4/10 until foaming lightly before pressing patty.' },
        oil: { spec: 'High-Heat Neutral Oil · Clean, dairy-free frying without milk-solid browning.', cue: 'Crispy pale gold finish; drain on paper towel 30s.' }
      }
    },
    g1: {
      berry: {
        fresh: { spec: 'Default Fresh / Frozen · Whole cranberries burst naturally around 6–9 min releasing pure pectin.', cue: 'Simmer 3/10 until ~75% berries pop audibly.' },
        dried: { spec: 'Sweetened Dried Berries · Plump gently in syrup in 6 min without bursting.', cue: 'Stop heat at 6 min so syrup stays glossy & pourable.' }
      },
      liquid: {
        citrus: { spec: 'Default Kuvings Cold-Pressed · Fresh orange/mosambi juice gives vibrant floral sweetness.', cue: 'Gentle 3/10 simmer preserves bright aromatics.' },
        water_lemon: { spec: 'Water + Fresh Lemon · Clean tart pantry option when fresh sweet oranges are out.', cue: 'Strain seeds out cleanly; watch sugar balance.' }
      },
      peel: {
        orange_strip: { spec: 'Default Pith-Free Strip · Wide outer orange ribbon infuses citrus oil cleanly & removes easily.', cue: 'Peel only colored zest—zero spongy white pith.' },
        grated_zest: { spec: 'Grated Fine Zest · Disperses aromatic orange flecks permanently throughout compote.', cue: 'Stir in during final 3 min of simmer.' },
        mosambi_strip: { spec: 'Sweet Lime (Mosambi) Peel · Milder floral aroma with delicate citrus oils.', cue: 'Shave paper-thin strip & discard off-heat.' },
        none: { spec: 'Omitted · Pure berry-vanilla profile with zero citrus peel.', cue: 'Simpler prep—jump straight to simmering liquid.' }
      },
      sweetener: {
        white: { spec: 'Default Clean Ruby Color · Granulated white sugar keeps bright jewel-red clarity.', cue: 'Dissolve crystals completely before adding berries.' },
        brown: { spec: 'Brown Sugar / Jaggery · Deepens compote to mahogany with warm molasses/caramel notes.', cue: 'Pairs beautifully with whole cinnamon/cardamom.' }
      },
      aromatic: {
        vanilla: { spec: 'Default Pure Vanilla · Stirred in OFF-HEAT at the end so alcohol-carried aroma doesn’t cook away.', cue: 'Remove burner flame first before pouring extract.' },
        whole_spice: { spec: 'Whole Cinnamon / Cardamom · Simmers directly with berries for spiced holiday depth.', cue: 'Fish out whole stick & pods cleanly at Step C3.' }
      }
    },
    g2: {
      fruit: {
        apple: { spec: 'Default Crisp Apple · Holds clean 6 mm firm cubes inside silky cinnamon caramel.', cue: 'Even 6 mm dice cooks tender in exact 6 min reduction.' },
        pear: { spec: 'Ripe Firm Pear · Delicately floral and jams fast—cut simmer to 4 min.', cue: 'Stop heat early while dices still show slight shape.' },
        banana: { spec: 'Firm Banana Coins · Single-layer 8 mm coins seared directly in caramel fat (no liquid boil).', cue: '75s per side undisturbed so caramel edges set crisp.' }
      },
      liquid: {
        apple_juice: { spec: 'Default Cold-Pressed Apple Juice · Concentrated natural pectin & apple essence.', cue: 'Reduce ~60% until spatula leaves 1-sec clear trail.' },
        water_slurry: { spec: 'Water + Cornstarch Slurry · Pantry glaze stirred in during final 60s for glossy shine.', cue: 'Always whisk cornstarch into COLD water before adding.' }
      },
      fat: {
        unsalted_butter: { spec: 'Default Unsalted Butter · Lets warm cinnamon & browned sugar shine cleanly.', cue: 'Foam lightly before adding sugar/fruit.' },
        salted_butter: { spec: 'Salted Butter · Creates effortless salted-caramel edge (skip pinch of salt).', cue: 'Taste finish with lemon squeeze before plating.' },
        coconut_oil: { spec: 'Virgin Coconut Oil · 100% dairy-free glaze with subtle tropical warmth.', cue: 'Melt gently at Med heat.' }
      },
      sweetener: {
        brown_sugar: { spec: 'Default Packed Brown Sugar · Rich toffee caramelization around apple dice.', cue: 'Melt with butter until evenly bubbly before fruit.' },
        maple_honey: { spec: 'Pure Maple / Honey · Dissolves instantly cutting caramel step to 60s.', cue: 'Watch bubble foam closely—reduces smoothly.' }
      }
    },
    g3: {
      liquid: {
        whole_milk: { spec: 'Default Whole Milk · Rich dairy protein & lactose give classic deep golden crispness.', cue: 'Room temp (~24°C) prevents melted butter from clumping.' },
        buttermilk: { spec: 'Buttermilk + Baking Soda Lift · Acid-leavener reaction builds extra fluffy airy interior.', cue: 'If improvising: 3/4 cup milk + 1 tsp vinegar, rest 60s.' },
        water: { spec: 'Light Water Batter · Thinner crust and paler blonde finish; add +30s iron time.', cue: 'Bake full 4:30 closed so steam finishes escaping.' },
        oat_milk: { spec: 'Oat / Almond Milk · Clean dairy-free batter browning close to dairy milk.', cue: 'Use plain unsweetened variety for balanced flavor.' }
      },
      fat: {
        butter: { spec: 'Default Melted Unsalted Butter · Balanced flavor + golden waffle pockets.', cue: 'Cool 60s lukewarm before whisking into room-temp milk.' },
        oil: { spec: 'Neutral Oil · Zero water content keeps crusts crisp longer & skips butter melting.', cue: 'Whisk straight into liquid base.' },
        ghee: { spec: 'Melted Warm Ghee · Nutty toasted aroma & highest crunch longevity.', cue: 'Brush iron lightly with extra ghee before pouring 80% center.' }
      },
      crisp: {
        standard: { spec: 'Default Balanced Mix · Classic crisp outside, tender cake-like pockets.', cue: 'Stop folding at 12–15 turns with pea lumps intact.' },
        cornstarch: { spec: '+1 tbsp Cornstarch Crisp Hack · Drops gluten slightly for shattery glass-like crust.', cue: 'Whisk cornstarch thoroughly into dry mix BEFORE wet mix.' }
      },
      aroma: {
        citrus_pulp: { spec: 'Default Citrus Pulp + Vanilla · Uses reserved 1 tbsp clean Kuvings pulp for bright lift.', cue: 'Whisk with wet base before folding dry flour.' },
        vanilla_only: { spec: 'Classic Pure Vanilla · Warm bakery aroma without citrus brightness.', cue: 'Measure clean extract directly into liquid.' }
      }
    },
    g4: {
      base: {
        watermelon: { spec: 'Default 100% Seedless Watermelon · Sweet, chilled crimson base packed with clean hydration.', cue: 'Cube chilled flesh 4–5 cm; trim all white rind.' },
        wm_cucumber: { spec: '50/50 Watermelon-Cucumber · Crisp spa refresher cutting sugar in half.', cue: 'Peel cucumber waxy skin completely before slicing sticks.' }
      },
      citrus: {
        lime: { spec: 'Default Fresh Lime · Classic bright floral acidity matching mint & watermelon.', cue: 'Carve off ALL peel & white pith so juicer stays sweet.' },
        lemon: { spec: 'Fresh Yellow Lemon · Sharper, zingier sourness cutting through sweet summer fruit.', cue: 'Trim spongy pith clean & deseed.' },
        mosambi: { spec: 'Sweet Mosambi · Smooth, honeyed mild citrus ideal for lower-acid palates.', cue: 'Great when watermelon is early-season tart.' }
      },
      herb: {
        mint: { spec: 'Default Fresh Mint · Cooling menthol note pressed via Kuvings leaf sandwich.', cue: 'Drop right BEFORE firm watermelon chunk.' },
        basil: { spec: 'Fresh Sweet Basil · Sophisticated peppery mocktail aroma.', cue: 'Remove thick stems & feed sandwiched.' },
        ginger: { spec: 'Fresh Scraped Ginger · Warm aromatic heat fed EARLY so watery fruit flushes it.', cue: 'Scrape thin brown skin cleanly with teaspoon edge.' }
      },
      finish: {
        black_salt: { spec: 'Default Black Salt (Kala Namak) · Mineral tang boosting watermelon sweetness.', cue: '1 pinch on glass rim or swirled on top right before serving.' },
        chaat: { spec: 'Chaat Masala Twist · Spiced street-style tang with cumin/amchur punch.', cue: 'Stir briskly before sipping so spice stays suspended.' },
        sea_salt: { spec: 'Fine Sea Salt · Clean electrolyte mineral snap without sulfurous spice.', cue: '1 tiny pinch balances lime tartness.' },
        none: { spec: 'Pure Unsalted · Clean cold-pressed fruit-herb juice straight from Kuvings.', cue: 'Serve over clear ice cubes immediately.' }
      }
    }
  };

  function attachRecipeSpecs(id, sel, recipeObj) {
    const eqGuide = EQUIPMENT_GUIDE[id];
    const detailsMap = OPTION_DETAILS[id] || {};
    const groups = OPTION_GROUPS[id] || [];
    const activeChoices = groups.map(g => {
      const val = sel[g.key];
      const opt = g.options.find(o => o.value === val) || g.options[0];
      const isDefault = DEFAULT_SELECTIONS[id] && DEFAULT_SELECTIONS[id][g.key] === val;
      const info = (detailsMap[g.key] && detailsMap[g.key][val]) || {};
      const skipped = (recipeObj.disabledGroups || []).includes(g.key);
      return {
        key: g.key,
        groupLabel: g.label,
        selectedValue: val,
        selectedLabel: opt ? opt.label : val,
        isDefault,
        skipped,
        spec: info.spec || `${opt ? opt.label : val} active.`,
        cue: info.cue || '',
        alternatives: g.options.filter(o => o.value !== val).map(o => ({
          value: o.value,
          label: o.label,
          spec: (detailsMap[g.key] && detailsMap[g.key][o.value] && detailsMap[g.key][o.value].spec) || ''
        }))
      };
    });
    return Object.assign(recipeObj, {
      specs: {
        device: eqGuide || { defaultDevice: 'Standard Cookware', deviceCue: 'Follow step cues.', whenDefault: '', alternatives: [] },
        choices: activeChoices
      }
    });
  }

  function fmtNum(n) {
    const r = Math.round(n * 100) / 100;
    return Math.abs(r - Math.round(r)) < 0.01 ? String(Math.round(r)) : String(r).replace(/(\.\d*?[1-9])0+$/, '$1');
  }

  function buildBuiltinRecipe(id, sel, scale) {
    return attachRecipeSpecs(id, sel, _buildBuiltinRecipe(id, sel, scale));
  }

  function _buildBuiltinRecipe(id, sel, scale) {
    // -------------------------------------------------------
    // 01 · SPICY GARLIC AMUL CHEESE DIP
    // -------------------------------------------------------
    if (id === 'r1') {
      const m = sel.method, isRoux = m === 'roux', isMw = m === 'microwave', isMayo = m === 'mayo_cream', isQuickPan = m === 'stovetop_quick';
      const hasCheddar = sel.cheese === 'amul_cheddar', isPickled = sel.heat === 'pickled_mix', isFreshRed = sel.heat === 'fresh_red', hasOnion = sel.onion === 'with_onion' && !isMw && !isMayo;

      const heroSvg = `<svg width="136" height="136" viewBox="0 0 136 136" fill="none" class="anim-float">
        <circle cx="68" cy="68" r="56" stroke="rgba(217,119,6,0.2)" stroke-width="1.3" stroke-dasharray="4 5" class="anim-orbit"/>
        <path d="M50 40 Q46 31 51 22" stroke="#d97706" stroke-width="2.2" stroke-linecap="round" class="anim-steam"/>
        <path d="M78 38 Q83 29 77 20" stroke="#ea580c" stroke-width="2.2" stroke-linecap="round" class="anim-steam-d1"/>
        <path d="M26 68 H110 L100 102 C98 106 94 108 90 108 H46 C42 108 38 106 36 102 L26 68Z" fill="#2c312e"/>
        <ellipse cx="68" cy="68" rx="40" ry="12" fill="#f59e0b"/>
        <ellipse cx="68" cy="66" rx="34" ry="9" fill="#fde047" class="anim-melt"/>
        <circle cx="54" cy="66" r="3" fill="${isPickled ? '#16a34a' : '#dc2626'}" class="anim-pop"/>
        <circle cx="76" cy="64" r="2.8" fill="#dc2626" class="anim-pop-d1"/>
        <circle cx="66" cy="69" r="2.3" fill="#16a34a" class="anim-pop"/>
      </svg>`;

      const impacts = [];
      if (isRoux) impacts.push('Maida roux stabilizes melted cheese so it stays silky and dip-like without turning rubbery.');
      if (isMw) impacts.push('2-Minute Microwave method: skips butter/onion sautéing and heats in short bursts.');
      if (isMayo) impacts.push('Mayo / Fresh Cream hack: stays soft and creamy at room temperature without hardening.');
      if (hasCheddar) impacts.push('50/50 Amul + Cheddar blend delivers sharp flavor with smooth emulsifier melt.');
      if (isPickled) impacts.push('Pickled jalapeños & red paprika fold in OFF-HEAT at the end so vinegar never curdles milk.');
      if (hasOnion) impacts.push('Finely diced onion is sautéed 1–2 min until translucent before adding maida.');

      const equipment = [];
      if (isMw) {
        equipment.push({ id: 'mb', text: 'Microwave-safe mixing bowl', adapted: true });
      } else if (isMayo) {
        equipment.push({ id: 'bw', text: 'Heat-safe mixing bowl + wire whisk', adapted: true });
      } else {
        equipment.push({ id: 'pn', text: `Small non-stick pan or saucepan (${scale >= 2 ? '20 cm' : '16 cm'})`, adapted: false });
        equipment.push({ id: 'ws', text: 'Wire whisk + silicone spatula', adapted: false });
      }
      equipment.push({ id: 'gr', text: 'Fine box grater (for cheese)', adapted: false });
      if (!isMw && !isMayo) equipment.push({ id: 'kn', text: 'Knife + cutting board (for garlic, chilies, onion)', adapted: false });

      const ingredients = [
        hasCheddar
          ? { id: 'ch', metric: s => `${fmtNum(100 * s)} g + ${fmtNum(100 * s)} g`, us: s => `${fmtNum(0.5 * s)} block + ${fmtNum(0.5 * s)} cup`, text: 'Amul cheese block + Cheddar cheese (both finely grated)', adapted: true }
          : { id: 'ch', metric: s => `${fmtNum(200 * s)} g`, us: s => `${fmtNum(1 * s)} block`, text: 'Amul processed cheese block (finely grated)', adapted: false }
      ];

      if (isMayo) {
        ingredients.push({ id: 'my', metric: s => `${fmtNum(35 * s)} g`, us: s => `${fmtNum(2.5 * s)} tbsp`, text: 'Mayonnaise OR Amul Fresh Cream', adapted: true });
        ingredients.push({ id: 'lq', metric: s => `${fmtNum(30 * s)} ml`, us: s => `${fmtNum(2 * s)} tbsp`, text: 'Very hot water or hot milk', adapted: true });
      } else {
        ingredients.push({ id: 'lq', metric: s => `${fmtNum(60 * s)} ml`, us: s => `${fmtNum(0.25 * s)} cup`, text: 'Milk (plus 1 tbsp extra if needed)', adapted: false });
      }

      if (!isMw && !isMayo) {
        ingredients.push({ id: 'bt', metric: s => `${fmtNum(14 * s)} g`, us: s => `${fmtNum(1 * s)} tbsp`, text: 'Amul butter (or Garlic & Herbs butter)', adapted: false });
        if (isRoux) ingredients.push({ id: 'md', metric: s => `${fmtNum(2 * s)} g`, us: s => `${fmtNum(0.5 * s)} tsp`, text: 'Maida (all-purpose flour) for roux', adapted: false });
        ingredients.push({ id: 'gr', fixed: `${Math.max(2, Math.round(3 * scale))}–${Math.max(3, Math.round(4 * scale))} cloves`, text: 'Fresh garlic (finely minced)', adapted: false });
        if (hasOnion) ingredients.push({ id: 'on', fixed: `${fmtNum(0.25 * scale)} small`, text: 'Onion (finely diced)', adapted: true });
      }

      if (isPickled) {
        ingredients.push({ id: 'gc', fixed: `${Math.max(1, Math.round(1 * scale))}`, text: 'Green chili (finely chopped)', adapted: false });
        ingredients.push({ id: 'pk', fixed: `${fmtNum(2 * scale)} tbsp each`, text: 'Pickled jalapeños & red paprika (drained & chopped)', adapted: true });
        ingredients.push({ id: 'cf', fixed: `${Math.max(1, Math.round(scale))} pinch`, text: 'Red chili flakes', adapted: false });
      } else if (isFreshRed) {
        ingredients.push({ id: 'gc', fixed: `${Math.max(1, Math.round(1 * scale))} + ${fmtNum(0.5 * scale)}`, text: 'Fresh green chili + fresh red chili (finely chopped)', adapted: true });
      } else {
        ingredients.push({ id: 'sp', fixed: `${Math.max(1, Math.round(scale))} pinch`, text: 'Chili flakes, black pepper, or garlic powder', adapted: true });
      }

      const prepSteps = [
        { id: 'p1', deps: ['cheese'], title: 'Finely Grate the Cheese', setting: 'Fine Grater', seconds: 90, adapted: hasCheddar, desc: `Grate ${hasCheddar ? 'both the Amul cheese and Cheddar into a single bowl' : 'the entire Amul cheese block into a bowl'}. Never chop into cubes.`, aid: AIDS.grate, checks: ['Finely grated evenly', 'Zero large cubes'], verify: 'Fluffy shredded cheese ready to melt.' }
      ];
      if (!isMw && !isMayo) {
        prepSteps.push({ id: 'p2', deps: ['heat', 'onion'], title: 'Mince Garlic, Chilies & Prep Toppings', setting: 'Knife & Towel', seconds: 120, adapted: isPickled || hasOnion, desc: `Mince garlic and green chili${hasOnion ? ', and finely dice the onion' : ''}. ${isPickled ? 'Pat pickled jalapeños and paprika dry on a paper towel so vinegar does not curdle the milk.' : ''}`, aid: isPickled ? AIDS.acidTiming : null, checks: ['Garlic finely minced', isPickled ? 'Pickled toppings patted dry' : 'Chilies finely chopped'], verify: 'Aromatics prepped; zero extra salt needed.' });
      }

      const cookSteps = [];
      if (isMw) {
        cookSteps.push({ id: 'c1', deps: ['method'], title: 'First Microwave Burst & Stir', setting: 'High · 30s', seconds: 30, adapted: true, desc: 'Pour milk over grated cheese in microwave-safe bowl. Heat 30 s on high, then stir vigorously (it will look clumpy at first).', checks: ['30 s burst complete', 'Stirred vigorously'], verify: 'Cheese softened into clumps.' });
        cookSteps.push({ id: 'c2', deps: ['method', 'heat'], title: 'Second Burst, Glossy Stir & Season', setting: 'High · 25s', seconds: 45, adapted: true, desc: 'Microwave another 20–30 s. Stop as soon as mostly melted and stir until smooth and glossy (add 1 tbsp warm milk if thick). Stir in seasonings.', checks: ['Stopped before overcooking', 'Smooth & glossy'], verify: 'Silky dip ready for chips.' });
      } else if (isMayo) {
        cookSteps.push({ id: 'c1', deps: ['method'], title: 'Soften with Hot Liquid & Whisk Smooth', setting: 'Rest 30s + Whisk', seconds: 60, adapted: true, desc: 'Combine grated cheese with mayo or fresh cream in a bowl. Pour hot water/milk over top, let sit 30 s, then whisk vigorously into a thick paste (warm 1 min on low if needed).', checks: ['Rested 30 s', 'Whisked smooth'], verify: 'Rich, spreadable dip that stays soft.' });
      } else {
        cookSteps.push({ id: 'c1', deps: ['method', 'onion', 'heat'], title: hasOnion ? 'Sauté Onion, Garlic & Fresh Heat' : 'Sauté Garlic & Fresh Heat in Butter', setting: 'Med-Low · 30–90s', seconds: hasOnion ? 90 : 30, adapted: hasOnion || isFreshRed, desc: `Melt Amul butter over medium-low heat. Sauté garlic and green chili${isFreshRed ? ' + fresh red chili' : ''}${hasOnion ? ' + diced onion for 1–2 min until onion is translucent' : ' for 30 s until fragrant'}. Do NOT brown garlic.`, checks: ['Butter melted gently', 'Garlic fragrant, not browned'], verify: 'Aromatic butter base ready.' });
        if (isRoux) {
          cookSteps.push({ id: 'c2', deps: ['method'], title: 'Cook Maida Roux & Whisk in Milk', setting: 'Med-Low · 60s', seconds: 60, adapted: false, desc: 'Sprinkle 1/2 tsp maida over sizzling butter/aromatics and stir 30 s. Slowly pour in milk while whisking continuously until smooth and slightly thickened.', aid: AIDS.roux, checks: ['Maida cooked 30 s', 'Milk whisked lump-free'], verify: 'Creamy, lightly thickened white base.' });
        } else {
          cookSteps.push({ id: 'c2', deps: ['method'], title: 'Warm Milk Base', setting: 'Lowest Heat · 30s', seconds: 30, adapted: true, desc: 'Drop heat to lowest setting and add 1/4 cup milk, stirring to combine with butter.', checks: ['Heat on minimum', 'Milk warmed'], verify: 'Warm liquid base ready.' });
        }
        cookSteps.push({ id: 'c3', deps: ['cheese', 'heat'], title: 'Melt Cheese on Lowest Heat & Fold Pickles', setting: 'Min Heat → OFF', seconds: 120, adapted: isPickled || hasCheddar, desc: `Add grated cheese and stir continuously until smooth and glossy. Turn heat OFF${isPickled ? ' and fold in drained pickled jalapeños, red paprika, and chili flakes' : ' and finish with chili flakes'}.`, checks: ['Cheese melted smoothly', isPickled ? 'Pickles folded OFF-HEAT' : 'Seasoned to taste'], verify: 'Velvety, lump-free cheese dip—serve immediately!' });
      }

      const cleanup = [
        { id: 'cl1', text: 'Soak pan/bowl in warm soapy water immediately before cheese cools and sets.' },
        { id: 'cl2', text: 'Wash fine grater under hot running water with a brush.' }
      ];

      return {
        kicker: 'Guide 01 · Party Dip', title: 'Spicy Garlic Amul Cheese Dip',
        subtitle: 'Emulsifier-rich Amul cheese stabilized with a quick roux and layered aromatics.',
        yieldText: `${Math.round(250 * scale)} ml dip`, heroSvg, impacts, equipment, ingredients, prepSteps, cookSteps, cleanup,
        tip: 'Do not add extra salt—Amul cheese, butter, and pickled jalapeños already bring plenty. Always fold pickled toppings in off-heat.',
        disabledGroups: isMw || isMayo ? ['onion'] : []
      };
    }

    // -------------------------------------------------------
    // 02 · ELEVATED PINK SAUCE (PARMA ROSA) PASTA
    // -------------------------------------------------------
    if (id === 'r2') {
      const isFreshChili = sel.chili === 'fresh_chilies', isMozz = sel.cheese === 'amul_mozz', hasBasil = sel.herbs === 'fresh_basil';
      const heroSvg = `<svg width="136" height="136" viewBox="0 0 136 136" fill="none" class="anim-float">
        <circle cx="68" cy="68" r="56" stroke="rgba(190,18,60,0.2)" stroke-width="1.3" stroke-dasharray="4 5" class="anim-orbit"/>
        <path d="M52 38 Q48 29 53 20" stroke="#be123c" stroke-width="2.2" stroke-linecap="round" class="anim-steam"/>
        <path d="M80 36 Q85 27 79 18" stroke="#fb7185" stroke-width="2.2" stroke-linecap="round" class="anim-steam-d1"/>
        <ellipse cx="68" cy="82" rx="44" ry="22" fill="#f1efe9" stroke="#cfc9bc" stroke-width="2"/>
        <ellipse cx="68" cy="79" rx="36" ry="15" fill="#fb7185"/>
        <rect x="44" y="72" width="16" height="7" rx="3.5" transform="rotate(-18 44 72)" fill="#fef08a" stroke="#ca8a04" stroke-width="1.2" class="anim-pop"/>
        <rect x="65" y="74" width="17" height="7" rx="3.5" transform="rotate(14 65 74)" fill="#fef08a" stroke="#ca8a04" stroke-width="1.2" class="anim-pop-d1"/>
        <rect x="55" y="81" width="16" height="7" rx="3.5" transform="rotate(-4 55 81)" fill="#fef08a" stroke="#ca8a04" stroke-width="1.2" class="anim-pop"/>
        ${hasBasil ? '<path d="M74 67 C78 58, 88 59, 87 67 C82 70, 77 70, 74 67Z" fill="#16a34a"/>' : ''}
      </svg>`;

      const impacts = [];
      if (isFreshChili) impacts.push('Fresh green & red chilies replace dried flakes for a brighter, punchier heat.');
      if (isMozz) impacts.push('Amul + Mozzarella finish adds stretchy restaurant pull alongside creamy richness.');
      if (hasBasil) impacts.push('Fresh basil/parsley stirred in at the end lifts the rich butter-dairy sauce.');

      const equipment = [
        { id: 'pt', text: 'Medium pot (for boiling pasta)', adapted: false },
        { id: 'pn', text: 'Large sauté pan / skillet (for veggies + pink sauce)', adapted: false },
        { id: 'ws', text: 'Wire whisk + silicone spatula', adapted: false },
        { id: 'cp', text: 'Heatproof measuring cup (to save 1/4 cup pasta water)', adapted: false },
        { id: 'gr', text: 'Fine grater (for Amul cheese)', adapted: false }
      ];

      const ingredients = [
        { id: 'ps', metric: s => `${fmtNum(160 * s)} g`, us: s => `${fmtNum(1.75 * s)} cups`, text: 'Dry pasta (penne or fusilli)', adapted: false },
        { id: 'pw', metric: s => `${fmtNum(60 * s)} ml`, us: s => `${fmtNum(0.25 * s)} cup`, text: 'Reserved starchy pasta water ("Liquid Gold")', adapted: false },
        { id: 'bt1', metric: s => `${fmtNum(14 * s)} g`, us: s => `${fmtNum(1 * s)} tbsp`, text: 'Amul butter (for sautéing veggies)', adapted: false },
        { id: 'gr', metric: s => `${fmtNum(22 * s)} ml`, us: s => `${fmtNum(1.5 * s)} tbsp`, text: 'Fresh garlic (finely minced)', adapted: false },
        isFreshChili
          ? { id: 'ch', fixed: `${Math.max(1, Math.round(scale))} green + ${fmtNum(0.5 * scale)} red`, text: 'Fresh green & red chilies (finely chopped)', adapted: false }
          : { id: 'ch', metric: s => `${fmtNum(3.75 * s)} ml`, us: s => `${fmtNum(0.75 * s)} tsp`, text: 'Dried red chili flakes', adapted: true },
        { id: 'on', fixed: `${Math.max(1, Math.round(scale))} small`, text: 'Onion (finely chopped)', adapted: false },
        { id: 'bp', metric: s => `${fmtNum(75 * s)} g`, us: s => `${fmtNum(0.5 * s)} cup`, text: 'Bell pepper / capsicum (chopped)', adapted: false },
        { id: 'pp', metric: s => `${fmtNum(2.5 * s)} ml`, us: s => `${fmtNum(0.5 * s)} tsp`, text: 'Black pepper powder', adapted: false },
        { id: 'bt2', metric: s => `${fmtNum(28 * s)} g`, us: s => `${fmtNum(2 * s)} tbsp`, text: 'Amul butter (for pink sauce roux)', adapted: false },
        { id: 'md', metric: s => `${fmtNum(12 * s)} g`, us: s => `${fmtNum(1.5 * s)} tbsp`, text: 'Refined flour (maida)', adapted: false },
        { id: 'ts', metric: s => `${fmtNum(60 * s)} ml`, us: s => `${fmtNum(4 * s)} tbsp`, text: 'Pasta / Pizza tomato sauce', adapted: false },
        { id: 'mk', metric: s => `${fmtNum(240 * s)} ml`, us: s => `${fmtNum(1 * s)} cup`, text: 'Milk (room temp or slightly warm)', adapted: false },
        { id: 'or', metric: s => `${fmtNum(5 * s)} ml`, us: s => `${fmtNum(1 * s)} tsp`, text: 'Oregano / pasta seasoning', adapted: false },
        isMozz
          ? { id: 'az', metric: s => `${fmtNum(45 * s)} g`, us: s => `${fmtNum(0.38 * s)} cup`, text: 'Grated Amul cheese + Mozzarella blend', adapted: true }
          : { id: 'az', metric: s => `${fmtNum(40 * s)} g`, us: s => `${fmtNum(0.33 * s)} cup`, text: 'Amul cheese block (freshly grated)', adapted: false }
      ];
      if (hasBasil) ingredients.push({ id: 'bs', fixed: `${Math.max(1, Math.round(scale))} handful`, text: 'Fresh basil or parsley (chopped, finish)', adapted: false });

      const prepSteps = [
        { id: 'p1', deps: ['chili'], title: 'Mince Garlic, Chilies & Dice Veggies', setting: 'Prep Station', seconds: 180, adapted: isFreshChili, desc: 'Finely mince garlic, chop onion and bell pepper, and finely chop fresh green/red chilies (if using). Grate Amul cheese into a small bowl.', checks: ['Garlic & onion prepped', 'Cheese grated ready'], verify: 'All aromatics staged beside stove.' }
      ];

      const cookSteps = [
        { id: 'c1', deps: [], title: 'Boil Pasta Al Dente & Save Pasta Water', setting: 'Salted Water', seconds: 540, adapted: false, desc: 'Boil pasta until al dente. CRUCIAL: Scoop out 1/4 cup cloudy, starchy pasta water BEFORE draining.', aid: AIDS.pastaWater, checks: ['1/4 cup pasta water saved', 'Pasta drained al dente'], verify: 'Pasta has a slight firm bite.' },
        { id: 'c2', deps: ['chili'], title: 'Sauté Veggies & Set Aside', setting: 'Medium Heat', seconds: 180, adapted: isFreshChili, desc: 'Melt 1 tbsp butter. Sauté garlic & chilies 30 s, add onion until translucent, then add capsicum, black pepper, and a pinch of salt for 2 min (keep a slight crunch). Transfer to a plate.', checks: ['Veggies crisp-tender', 'Transferred to plate'], verify: 'Pan clear for the roux.' },
        { id: 'c3', deps: [], title: 'Cook Maida Roux & Caramelize Tomato Sauce', setting: 'Med-Low · 90s', seconds: 90, adapted: false, desc: 'Melt 2 tbsp butter in same pan, add 1.5 tbsp maida and stir 1 min until bubbly (not brown). Add 4 tbsp pasta/pizza sauce directly into the roux and cook 30 s BEFORE milk to deepen tomato flavor.', aid: AIDS.roux, checks: ['Roux cooked 1 min', 'Tomato sauce caramelized 30 s'], verify: 'Deep brick-red bubbling paste.' },
        { id: 'c4', deps: [], title: 'Whisk in Milk & Simmer Thick', setting: 'Lowest Heat', seconds: 180, adapted: false, desc: 'Lower heat to minimum. Slowly pour in 1 cup milk while whisking constantly until lump-free. Simmer 2–3 min until creamy.', checks: ['Zero flour lumps', 'Thickened smoothly'], verify: 'Glossy pink sauce coats spoon.' },
        { id: 'c5', deps: ['cheese', 'herbs'], title: 'Combine Veggies, Melt Cheese & Toss Pasta', setting: 'Heat OFF', seconds: 90, adapted: isMozz || hasBasil, desc: `Return veggies + 1 tsp oregano. Turn heat OFF, stir in grated cheese until melted, then toss in pasta + splash of reserved pasta water${hasBasil ? ' and fresh basil/parsley' : ''}.`, checks: ['Heat OFF before cheese', 'Emulsified with pasta water'], verify: 'Every noodle coated in glossy pink sauce.' }
      ];

      const cleanup = [
        { id: 'cl1', text: 'Soak sauté pan in warm water immediately.' },
        { id: 'cl2', text: 'Rinse pasta colander and grater.' }
      ];

      return {
        kicker: 'Guide 02 · Main Pasta', title: 'Elevated Pink Sauce (Parma Rosa) Pasta',
        subtitle: 'Caramelized tomato-roux base finished with grated Amul cheese and starchy pasta water.',
        yieldText: `${Math.round(2 * scale)} generous bowls`, heroSvg, impacts, equipment, ingredients, prepSteps, cookSteps, cleanup,
        tip: 'Always cook the 4 tbsp pasta/pizza sauce in the hot butter-flour roux for 30 s BEFORE adding milk—it removes raw acidity and deepens flavor.',
        disabledGroups: []
      };
    }

    // -------------------------------------------------------
    // 03 · ULTIMATE VEGGIE GARLIC-CHILLI CHEESE TOAST
    // -------------------------------------------------------
    if (id === 'r3') {
      const isGrilled = sel.style === 'grilled_cheese', isAir = sel.cook === 'air_fryer', isSaute = sel.aromatics === 'flash_saute', hasGHerb = sel.butter === 'garlic_herb';

      const heroSvg = `<svg width="136" height="136" viewBox="0 0 136 136" fill="none" class="anim-float">
        <circle cx="68" cy="68" r="56" stroke="rgba(180,83,9,0.2)" stroke-width="1.3" stroke-dasharray="4 5" class="anim-orbit"/>
        <path d="M52 34 Q48 25 53 16" stroke="#b45309" stroke-width="2.2" stroke-linecap="round" class="anim-steam"/>
        <path d="M80 32 Q85 23 79 14" stroke="#d97706" stroke-width="2.2" stroke-linecap="round" class="anim-steam-d1"/>
        <rect x="26" y="44" width="84" height="62" rx="10" fill="#d97706" stroke="#78350f" stroke-width="2.2"/>
        <rect x="33" y="50" width="70" height="48" rx="6" fill="#fde047" class="anim-melt"/>
        <rect x="44" y="60" width="8" height="8" rx="2" fill="#dc2626" class="anim-pop"/>
        <rect x="74" y="66" width="8" height="8" rx="2" fill="#16a34a" class="anim-pop-d1"/>
        <circle cx="62" cy="80" r="3.5" fill="#15803d" class="anim-pop"/>
        <circle cx="84" cy="58" r="3" fill="#dc2626" class="anim-pop-d1"/>
      </svg>`;

      const impacts = [];
      if (isGrilled) impacts.push('Grilled Cheese mode: filling sandwiched between slices with garlic-herb butter on the outside.');
      if (isAir) impacts.push('Air Fryer / Oven 180°C: 4–5 min bake for bubbly golden-brown cheese spots.');
      if (isSaute) impacts.push('60-second flash-sauté removes harsh raw garlic bite and excess veggie moisture.');
      if (hasGHerb) impacts.push('Microwave garlic-herb butter blooms pantry spices without burning on the tawa.');

      const equipment = [
        { id: 'tw', text: isAir ? 'Air fryer basket / oven tray' : 'Wide flat tawa or skillet + tight-fitting lid', adapted: isAir },
        { id: 'bw', text: '2 small bowls (1 for filling, 1 for crust butter)', adapted: false },
        { id: 'gr', text: 'Fine grater (for garlic & Amul cheese)', adapted: false },
        { id: 'pt', text: 'Paper towels (to pat pickled jalapeños dry)', adapted: false },
        { id: 'br', text: 'Pastry brush or spoon (for crust butter)', adapted: false }
      ];

      const ingredients = [
        { id: 'br', fixed: `${Math.max(2, Math.round(4 * scale))} slices`, text: 'Thick-cut bread (white, multigrain, or sourdough)', adapted: false },
        { id: 'am', fixed: `${Math.max(1, Math.round(2 * scale))} cubes`, text: 'Amul processed cheese (grated — creamy binder)', adapted: false },
        { id: 'cm', metric: s => `${fmtNum(90 * s)} g`, us: s => `${fmtNum(0.75 * s)} cup`, text: 'Diced cheddar-mozzarella blend (golden crust)', adapted: false },
        { id: 'on', metric: s => `${fmtNum(40 * s)} g`, us: s => `${fmtNum(0.25 * s)} cup`, text: 'Onion (finely diced)', adapted: false },
        { id: 'cp', metric: s => `${fmtNum(40 * s)} g`, us: s => `${fmtNum(0.25 * s)} cup`, text: 'Green capsicum (finely diced)', adapted: false },
        { id: 'jp', metric: s => `${fmtNum(35 * s)} g`, us: s => `${fmtNum(2.5 * s)} tbsp`, text: 'Pickled jalapeños (patted bone-dry & chopped)', adapted: false },
        { id: 'gc', fixed: `${Math.max(1, Math.round(1 * scale))}–${Math.max(2, Math.round(2 * scale))}`, text: 'Green chillies (finely chopped)', adapted: false },
        { id: 'gr', fixed: `${Math.max(2, Math.round(4 * scale))}–${Math.max(3, Math.round(5 * scale))} cloves`, text: 'Garlic (finely grated, split filling & butter)', adapted: false },
        { id: 'pk', metric: s => `${fmtNum(2.5 * s)} ml`, us: s => `${fmtNum(0.5 * s)} tsp`, text: 'Red paprika (+ extra for dusting)', adapted: false },
        { id: 'bt', metric: s => `${fmtNum(28 * s)} g`, us: s => `${fmtNum(2 * s)} tbsp`, text: 'Salted butter (softened)', adapted: false }
      ];
      if (hasGHerb) {
        ingredients.push({ id: 'hb', metric: s => `${fmtNum(2.5 * s)} ml + ${fmtNum(1.25 * s)} ml`, us: s => `${fmtNum(0.5 * s)} tsp + ${fmtNum(0.25 * s)} tsp`, text: 'Dried oregano + paprika/chili flakes + 1/8 tsp black pepper (+ coriander)', adapted: false });
      }

      const prepSteps = [
        { id: 'p1', deps: [], title: 'Fine-Dice Veggies, Dry Jalapeños & Grate Cheese', setting: 'Paper Towel', seconds: 150, adapted: false, desc: 'Finely dice onion, capsicum, and green chillies. Pat pickled jalapeños completely dry on a paper towel before chopping. Grate all garlic and the 2 Amul cubes.', checks: ['Jalapeños patted dry', 'Uniform small veggie dice'], verify: 'Zero brine left on jalapeños.' }
      ];
      if (hasGHerb) {
        prepSteps.push({ id: 'p2', deps: ['butter'], title: 'Bloom Garlic-Herb Crust Butter', setting: 'Microwave 8–10s', seconds: 30, adapted: false, desc: 'Microwave 2 tbsp butter + half the grated garlic for 8–10 s until mostly melted and fragrant. Whisk in oregano, 1/4 tsp paprika, chili flakes, black pepper, and coriander.', checks: ['Microwaved 8–10 s only', 'Spices whisked smooth'], verify: 'Aromatic golden herb butter ready.' });
      }
      if (isSaute) {
        prepSteps.push({ id: 'p3', deps: ['aromatics'], title: 'Flash-Sauté Aromatics (60 Seconds)', setting: 'Medium Heat · 60s', seconds: 60, adapted: false, desc: 'Toss onions, capsicum, green chillies, and remaining garlic in a dab of butter for 60 s to drive off excess moisture while keeping crunch. Cool 1 min.', checks: ['Sautéed 60 s only', 'Still crunchy'], verify: 'No harsh raw garlic bite.' });
      }
      prepSteps.push({ id: 'p4', deps: [], title: 'Mix Creamy Amul-Veggie Binder Paste', setting: 'Mixing Bowl', seconds: 60, adapted: false, desc: 'Combine grated Amul cheese, veggies, dried jalapeños, HALF the cheddar-mozzarella, and 1/2 tsp paprika. Mix into a thick spreadable paste (skip extra salt).', checks: ['Half cheddar-mozzarella reserved for top', 'Zero extra salt added'], verify: 'Cohesive, spreadable cheese-veggie paste.' });

      const cookSteps = [];
      if (!isGrilled) {
        cookSteps.push({ id: 'c1', deps: ['style'], title: 'Pre-Toast Top Side & Layer Toppings', setting: 'Med-Low · 1–2m', seconds: 90, adapted: false, desc: 'Lightly butter one side of bread and toast butter-side down 1–2 min until lightly golden. Spread filling on the TOASTED side, then top with remaining cheddar-mozzarella + paprika.', aid: AIDS.preToast, checks: ['Top side golden crisp', 'Filling on toasted side'], verify: 'Moisture barrier prevents soggy bread.' });
      } else {
        cookSteps.push({ id: 'c1', deps: ['style'], title: 'Assemble Grilled Cheese Sandwich', setting: 'Butter Outside', seconds: 60, adapted: true, desc: 'Spread filling + remaining cheddar-mozzarella between bread slices. Brush garlic-herb butter on the outside surfaces.', checks: ['Cheese packed evenly', 'Outside buttered'], verify: 'Ready for low-heat griddling.' });
      }
      cookSteps.push(isAir
        ? { id: 'c2', deps: ['cook'], title: 'Air Fry / Bake Until Bubbly Golden', setting: '180°C · 4–5m', seconds: 270, adapted: true, desc: 'Cook at 180°C for 4–5 minutes until cheddar-mozzarella bubbles with golden-brown spots.', checks: ['180°C preheated', 'Bubbly golden spots'], verify: 'Crisp crust and molten center.' }
        : { id: 'c2', deps: ['cook'], title: 'Low-Heat Covered Melt + 1m Crispy Finish', setting: 'Low + Lid · 4–5m', seconds: 270, adapted: false, desc: 'Cook untoasted-side down on LOW heat covered with a tight lid for 3–4 min until cheese melts completely. Remove lid and cook 1 min uncovered for maximum crunch.', aid: AIDS.lidSteam, checks: ['Covered 3–4 min', '1 min uncovered crisp finish'], verify: 'Crunchy bottom and fully melted top.' });
      cookSteps.push({ id: 'c3', deps: ['butter'], title: 'Brush Crust Edges & Rest 60 Seconds', setting: 'Cutting Board', seconds: 60, adapted: false, desc: 'Brush remaining garlic-herb butter along exposed crust edges off-heat so garlic stays golden. Rest 60 s before slicing diagonally.', checks: ['Crusts brushed', 'Rested 60 s'], verify: 'Molten Amul binder holds without sliding.' });

      const cleanup = [
        { id: 'cl1', text: 'Wipe tawa/skillet with dry paper towel once warm.' },
        { id: 'cl2', text: 'Wash grater and cutting board.' }
      ];

      return {
        kicker: 'Guide 03 · Café Toast', title: 'Ultimate Veggie Garlic-Chilli Cheese Toast',
        subtitle: 'Amul processed cheese acts as a creamy veggie binder beneath a stretchy cheddar-mozzarella crust.',
        yieldText: `${Math.round((isGrilled ? 2 : 4) * scale)} ${isGrilled ? 'sandwiches' : 'toasts'}`, heroSvg, impacts, equipment, ingredients, prepSteps, cookSteps, cleanup,
        tip: 'Pat pickled jalapeños dry and pre-toast the topping side for 1–2 min—those two steps eliminate soggy bread completely.',
        disabledGroups: []
      };
    }

    // -------------------------------------------------------
    // 04 · ULTIMATE CRISPY STUFFED CHEESY POTATO RÖSTI
    // -------------------------------------------------------
    if (id === 'r4') {
    const isParboiled = sel.potato === 'parboiled', isMozzCore = sel.core === 'amul_mozz', isMaida = sel.binder === 'maida', isOil = sel.fat === 'oil';
    const heroSvg = `<svg width="136" height="136" viewBox="0 0 136 136" fill="none" class="anim-float">
      <circle cx="68" cy="68" r="56" stroke="rgba(21,128,61,0.2)" stroke-width="1.3" stroke-dasharray="4 5" class="anim-orbit"/>
      <path d="M52 38 Q48 29 53 20" stroke="#15803d" stroke-width="2.2" stroke-linecap="round" class="anim-steam"/>
      <path d="M82 36 Q87 27 81 18" stroke="#d97706" stroke-width="2.2" stroke-linecap="round" class="anim-steam-d1"/>
      <ellipse cx="68" cy="76" rx="44" ry="22" fill="#b45309" stroke="#78350f" stroke-width="2.4"/>
      <ellipse cx="68" cy="74" rx="38" ry="17" fill="#d97706"/>
      <ellipse cx="68" cy="74" rx="22" ry="9" fill="#fde047" class="anim-melt"/>
      <line x1="28" y1="74" x2="108" y2="74" stroke="#78350f" stroke-width="1.3" stroke-dasharray="3 3"/>
      <circle cx="56" cy="72" r="2.2" fill="#16a34a" class="anim-pop"/>
      <circle cx="78" cy="76" r="2.2" fill="#dc2626" class="anim-pop-d1"/>
    </svg>`;

    const impacts = [];
    if (!isParboiled) impacts.push('Step 1 Osmosis Salt-Squeeze draws maximum water from raw potato + onion for hash-brown crunch.');
    if (isParboiled) impacts.push('Par-boiled method (8–10 min + chill) yields a fluffier, softer potato interior.');
    if (isMozzCore) impacts.push('Amul + Mozzarella core gives dramatic stretchy cheese pull alongside salty richness.');
    if (isMaida) impacts.push('Maida replaces cornstarch for a slightly softer, cohesive crust.');
    if (!isOil) impacts.push('50/50 Butter + Ghee mix delivers rich butter flavor with high heat tolerance (no burning).');

    const equipment = [
      { id: 'pn', text: 'Small-to-medium non-stick pan + tight lid', adapted: false },
      { id: 'gr', text: 'Box grater (large holes)', adapted: false },
      { id: 'tw', text: 'Clean kitchen towel or cheesecloth (for squeezing)', adapted: isParboiled },
      { id: 'pl', text: 'Flat plate (larger than pan, for flipping)', adapted: false },
      { id: 'sp', text: 'Silicone spatula + cutting board', adapted: false }
    ];

    const ingredients = [
      { id: 'pt', fixed: `${Math.max(1, Math.round(2 * scale))} large`, text: 'Starchy / baking potatoes (Russet or Yukon Gold)', adapted: false },
      { id: 'on', fixed: `${Math.max(1, Math.round(1 * scale))} small`, text: 'Onion (finely chopped or coarsely grated)', adapted: false },
      { id: 'sl', metric: s => `${fmtNum(1.25 * s)} ml`, us: s => `${fmtNum(0.25 * s)} tsp`, text: 'Salt (used in Step 1 to draw water—add ZERO later!)', adapted: false },
      { id: 'bn', metric: s => `${fmtNum(8 * s)} g`, us: s => `${fmtNum(1 * s)} tbsp`, text: isMaida ? 'Maida (all-purpose flour)' : 'Cornstarch (for shatter-crisp crust)', adapted: isMaida },
      { id: 'gr', fixed: `${Math.max(1, Math.round(2 * scale))} cloves`, text: 'Garlic (finely grated)', adapted: false },
      { id: 'bp', metric: s => `${fmtNum(1.25 * s)} ml`, us: s => `${fmtNum(0.25 * s)} tsp`, text: 'Freshly ground black pepper', adapted: false },
      isMozzCore
        ? { id: 'am', fixed: `${Math.max(1, Math.round(2 * scale))} cubes + ${fmtNum(0.25 * scale)} cup`, text: 'Grated Amul cheese + shredded Mozzarella', adapted: true }
        : { id: 'am', fixed: `${Math.max(1, Math.round(2 * scale))} cubes`, text: 'Amul processed cheese (grated)', adapted: false },
      { id: 'gc', fixed: `${Math.max(1, Math.round(1 * scale))}`, text: 'Green chilli (finely chopped)', adapted: false },
      { id: 'sp', metric: s => `${fmtNum(2.5 * s)} ml each`, us: s => `${fmtNum(0.5 * s)} tsp each`, text: 'Red chilli flakes/paprika + dried oregano', adapted: false },
      isOil
        ? { id: 'ft', metric: s => `${fmtNum(30 * s)} ml`, us: s => `${fmtNum(2 * s)} tbsp`, text: 'Cooking oil (split 1 tbsp per side)', adapted: true }
        : { id: 'ft', metric: s => `${fmtNum(14 * s)} g + ${fmtNum(14 * s)} g`, us: s => `${fmtNum(1 * s)} tbsp + ${fmtNum(1 * s)} tbsp`, text: 'Butter + Ghee (split 50/50 per side)', adapted: false }
    ];

    const prepSteps = [
      isParboiled
        ? { id: 'p1', deps: ['potato'], title: 'Par-Boil 8–10 Min, Chill & Grate', setting: 'Boil + Fridge', seconds: 600, adapted: true, desc: 'Par-boil whole potatoes 8–10 min, cool completely in fridge, then peel and coarsely grate with onion.', checks: ['Cooled completely before grating', 'Coarsely grated'], verify: 'Fluffy grated strands ready.' }
        : { id: 'p1', deps: ['potato'], title: 'Salt, Draw Water & Squeeze Bone-Dry', setting: 'Step 1 Osmosis · 3m', seconds: 180, adapted: false, desc: 'Peel & coarsely grate potatoes. Toss with chopped onion + 1/4 tsp salt and let sit 2 min. Wrap in clean kitchen towel and squeeze out every drop of water.', aid: AIDS.saltSqueeze, checks: ['Sat 2 min with 1/4 tsp salt', 'Twisted dry in kitchen towel'], verify: 'Dry, loose potato-onion strands.' },
      { id: 'p2', deps: ['binder'], title: 'Season the Dry Potato-Onion Base', setting: 'No Extra Salt', seconds: 120, adapted: isMaida, desc: `Toss dry strands lightly by hand with 1 tbsp ${isMaida ? 'maida' : 'cornstarch'}, grated garlic, and black pepper. Do NOT add extra salt.`, checks: ['Starch coated evenly', 'Zero extra salt added'], verify: 'Lightly coated strands.' },
      { id: 'p3', deps: ['core'], title: 'Mix the Amul Cheese Core', setting: 'Small Bowl', seconds: 60, adapted: isMozzCore, desc: `Combine grated Amul cheese${isMozzCore ? ' + mozzarella' : ''}, green chilli, red chilli flakes, and dried oregano.`, checks: ['Evenly mixed'], verify: 'Ready to stuff.' }
    ];

    const cookSteps = [
      { id: 'c1', deps: ['fat'], title: 'Assemble Sealed Rösti in Pan', setting: 'Low-Med Heat', seconds: 180, adapted: isOil, desc: `Melt ${isOil ? '1 tbsp oil' : '1/2 tbsp butter + 1/2 tbsp ghee'}. Press half the potato mix into a neat disc. Scatter cheese core leaving a 1-inch border, cover with remaining potato, and tuck edges down.`, aid: AIDS.rostiSeal, checks: ['1-inch border clear', 'Edges tucked to seal cheese'], verify: 'Compact, sealed potato pancake.' },
      { id: 'c2', deps: [], title: 'Steam (4m) & Crisp Bottom (3–4m)', setting: 'Lid 4m → Open 4m', seconds: 420, adapted: false, desc: 'Cover with lid on medium-low for 4 min (steams raw potato/onion soft). Remove lid and fry 3–4 min uncovered until bottom edges turn dark golden-brown.', checks: ['Covered 4 min', 'Uncovered until dark golden'], verify: 'Bottom edges crispy and browned.' },
      { id: 'c3', deps: ['fat'], title: 'Plate-Flip & Crisp Second Side', setting: 'Med-Low · 6–7m', seconds: 420, adapted: isOil, desc: `Invert onto a flat plate. Melt remaining ${isOil ? '1 tbsp oil' : '1/2 tbsp butter + 1/2 tbsp ghee'}, slide uncooked side back in, and cook uncovered 6–7 min until golden. Rest 60 s before slicing into 4 triangles.`, checks: ['Clean plate flip', 'Rested 60 s before slicing'], verify: 'Shatter-crisp crust, molten Amul core.' }
    ];

    const cleanup = [
      { id: 'cl1', text: 'Wipe pan and wash cutting board + box grater.' },
      { id: 'cl2', text: 'Rinse kitchen towel in cold water to remove potato starch before laundering.' }
    ];

    return {
      kicker: 'Guide 04 · Crispy Skillet', title: 'Ultimate Crispy Stuffed Cheesy Rösti',
      subtitle: 'Osmosis-dried raw potato and onion crust stuffed with a seasoned Amul cheese core.',
      yieldText: `${Math.round(1 * scale)} large rösti (${Math.round(4 * scale)} wedges)`, heroSvg, impacts, equipment, ingredients, prepSteps, cookSteps, cleanup,
      tip: 'Adding the 1/4 tsp salt in Step 1 draws out hidden water—just remember to add ZERO extra salt in Step 2!',
      disabledGroups: []
    };
    }

    // -------------------------------------------------------
    // 05 · SPICED CITRUS-CRANBERRY COMPOTE
    // -------------------------------------------------------
    if (id === 'g1') {
      const isDried = sel.berry === 'dried', isWater = sel.liquid === 'water_lemon', isBrown = sel.sweetener === 'brown', isSpice = sel.aromatic === 'whole_spice';
      const sauceCol = isBrown ? '#6a1b29' : '#9e1b32', berryCol = isBrown ? '#801323' : '#c81e3a', peelCol = sel.peel === 'mosambi_strip' ? '#7cb518' : '#e8751a';
      const peelEl = sel.peel === 'none' ? '' : (sel.peel === 'grated_zest'
        ? `<circle cx="52" cy="64" r="1.9" fill="#e8751a"/><circle cx="68" cy="62" r="1.9" fill="#e8751a"/><circle cx="76" cy="67" r="1.9" fill="#e8751a"/>`
        : `<path d="M52 58 C60 48, 74 49, 78 59" stroke="${peelCol}" stroke-width="4" stroke-linecap="round"/>`);
      const spiceEl = isSpice ? `<rect x="44" y="49" width="32" height="5" rx="2.5" transform="rotate(-12 44 49)" fill="#7f4f24"/>` : '';
      const heroSvg = `<svg width="136" height="136" viewBox="0 0 136 136" fill="none" class="anim-float">
        <circle cx="68" cy="68" r="56" stroke="rgba(143,29,44,0.16)" stroke-width="1.3" stroke-dasharray="4 5" class="anim-orbit"/>
        <path d="M46 42 Q42 33 47 24" stroke="#8f1d2c" stroke-width="2.2" stroke-linecap="round" class="anim-steam"/>
        <path d="M65 38 Q70 29 64 20" stroke="#e8751a" stroke-width="2.2" stroke-linecap="round" class="anim-steam-d1"/>
        <path d="M84 42 Q80 33 85 24" stroke="#8f1d2c" stroke-width="2.2" stroke-linecap="round" class="anim-steam-d2"/>
        <rect x="24" y="64" width="80" height="38" rx="10" fill="#2c312e"/>
        <rect x="100" y="71" width="24" height="7" rx="3.5" fill="#575c58"/>
        <ellipse cx="64" cy="64" rx="37" ry="10" fill="${sauceCol}"/>
        <circle cx="50" cy="63" r="${isDried ? 5 : 6.5}" fill="${berryCol}" class="anim-pop"/>
        <circle cx="66" cy="65" r="${isDried ? 5.5 : 7}" fill="${sauceCol}" stroke="${berryCol}" stroke-width="1.5" class="anim-pop-d1"/>
        <circle cx="80" cy="62" r="${isDried ? 4.8 : 6}" fill="${berryCol}" class="anim-pop"/>
        ${peelEl}${spiceEl}
        <circle cx="56" cy="56" r="2.2" fill="#ff758f" class="anim-bubble"/>
        <circle cx="74" cy="55" r="1.8" fill="#ffccd5" class="anim-bubble-d1"/>
      </svg>`;

      const impacts = [];
      if (isDried) impacts.push('Dried cranberries: sugar reduced 75%, liquid +50%, simmer shortened to 6 min.');
      if (isWater) impacts.push('Water + Lemon base: skips Kuvings juicer; sharper cranberry finish.');
      if (sel.peel === 'grated_zest') impacts.push('Grated zest stays in sauce (no peel fishing required).');
      if (sel.peel === 'mosambi_strip') impacts.push('Mosambi peel imparts a milder floral citrus aroma.');
      if (sel.peel === 'none') impacts.push('Citrus peel omitted; peel-shaving step removed.');
      if (isBrown) impacts.push('Brown sugar / jaggery adds deep mahogany color and caramel notes.');
      if (isSpice) impacts.push('Whole spice simmered directly with berries and removed off-heat.');

      const equipment = [];
      equipment.push(isWater ? { id: 'sq', text: 'Manual lemon squeezer (replaces Kuvings)', adapted: true } : { id: 'kv', text: 'Kuvings cold press slow juicer', adapted: false });
      equipment.push({ id: 'pan', text: `Heavy-bottom saucepan (${scale >= 2 ? '18–20 cm' : '14–16 cm'})`, adapted: scale >= 2 });
      if (sel.peel === 'orange_strip' || sel.peel === 'mosambi_strip') equipment.push({ id: 'pl', text: 'Sharp vegetable peeler', adapted: false });
      if (sel.peel === 'grated_zest') equipment.push({ id: 'gr', text: 'Fine grater / microplane', adapted: true });
      equipment.push({ id: 'sp', text: 'Wooden spoon or silicone spatula', adapted: false });
      if (!isDried) equipment.push({ id: 'cl', text: 'Fine-mesh colander', adapted: false });
      equipment.push({ id: 'bw', text: 'Dry ceramic serving bowl', adapted: false });

      const ingredients = [
        { id: 'berry', metric: s => `${fmtNum((isDried ? 75 : 100) * s)} g`, us: s => `${fmtNum((isDried ? 0.75 : 1) * s)} cup`, text: isDried ? 'Sweetened dried cranberries' : 'Fresh or frozen cranberries', adapted: isDried },
        { id: 'liq', metric: s => isWater ? `${fmtNum((isDried ? 120 : 80) * s)} ml + ${fmtNum(15 * s)} ml` : `${fmtNum((isDried ? 120 : 80) * s)} ml`, us: s => isWater ? `${fmtNum((isDried ? 0.5 : 0.33) * s)} cup + ${fmtNum(1 * s)} tbsp` : `${fmtNum((isDried ? 0.5 : 0.33) * s)} cup`, text: isWater ? 'Water + fresh lemon juice' : 'Cold-pressed orange / mosambi juice', adapted: isWater || isDried },
        { id: 'sug', metric: s => `${fmtNum((isDried ? 20 : 75) * s)} g`, us: s => isDried ? `${fmtNum(1.5 * s)} tbsp` : `${fmtNum(0.38 * s)} cup`, text: isBrown ? 'Brown sugar or jaggery' : 'Granulated white sugar', adapted: isBrown || isDried }
      ];
      if (sel.peel === 'orange_strip' || sel.peel === 'mosambi_strip') {
        ingredients.push({ id: 'pl', fixed: `${Math.max(1, Math.round(scale))}–${Math.max(2, Math.round(2 * scale))} strips`, text: `Fresh ${sel.peel === 'mosambi_strip' ? 'mosambi' : 'orange'} outer peel (no white pith)`, adapted: sel.peel === 'mosambi_strip' });
      } else if (sel.peel === 'grated_zest') {
        ingredients.push({ id: 'pl', metric: s => `${fmtNum(2.5 * s)} ml`, us: s => `${fmtNum(0.5 * s)} tsp`, text: 'Finely grated citrus zest', adapted: true });
      }
      ingredients.push({ id: 'aro', metric: isSpice ? null : s => `${fmtNum(2.5 * s)} ml`, us: isSpice ? null : s => `${fmtNum(0.5 * s)} tsp`, fixed: isSpice ? `${Math.max(1, Math.round(scale))} stick / ${Math.max(2, Math.round(2 * scale))} pods` : null, text: isSpice ? 'Whole cinnamon stick or crushed cardamom' : 'Pure vanilla extract (off heat)', adapted: isSpice });
      ingredients.push({ id: 'slt', fixed: `${Math.max(1, Math.round(scale))} pinch`, text: 'Fine salt', adapted: false });

      const prepSteps = [];
      prepSteps.push(isDried
        ? { id: 'p1', deps: ['berry'], title: 'Measure & Separate Dried Cranberries', setting: 'Countertop', seconds: 30, adapted: true, desc: 'Weigh dried cranberries and break apart any clumped berries with fingers.', checks: ['Exact weight measured', 'Clumps separated'], verify: 'Berries are loose and ready to hydrate.' }
        : { id: 'p1', deps: ['berry'], title: 'Wash, Sort & Drain Cranberries', setting: 'Cold Water', seconds: 60, adapted: false, desc: 'Rinse in colander 20 s; inspect and discard any shriveled or mushy berries.', checks: ['Rinsed & shaken dry', 'Zero soft berries remaining'], verify: 'Every berry is firm and clean (do not thaw frozen berries).' });
      if (sel.peel !== 'none') {
        prepSteps.push({ id: 'p2', deps: ['peel'], title: sel.peel === 'grated_zest' ? 'Grate Pith-Free Citrus Zest' : 'Shave Pith-Free Citrus Peel Strip', setting: sel.peel === 'grated_zest' ? 'Fine Grater' : 'Vegetable Peeler', seconds: sel.peel === 'grated_zest' ? 45 : 60, adapted: sel.peel !== 'orange_strip', desc: 'Wash and towel-dry citrus BEFORE juicing. Remove only the thin colored outer layer.', aid: AIDS.pith, checks: ['Inspected underside of peel', 'Zero thick white pith included'], verify: 'Bright, oil-rich outer skin with zero bitterness.' });
      }
      prepSteps.push(isWater
        ? { id: 'p3', deps: ['liquid', 'berry'], title: 'Measure Water & Squeeze Fresh Lemon', setting: 'Manual Squeezer', seconds: 45, adapted: true, desc: 'Measure water and squeeze fresh lemon juice into it, straining out all seeds.', checks: ['Exact volume measured', 'Zero seeds'], verify: 'Clear, tart base ready.' }
        : { id: 'p3', deps: ['liquid', 'berry'], title: 'Cold-Press Citrus in Kuvings Juicer', setting: 'Kuvings · Cap Closed', seconds: 120, adapted: isDried, desc: 'Peel oranges/mosambis cleanly and cold-press. Measure exact juice volume and reserve 1 tbsp clean pulp for waffle batter.', checks: ['Exact juice measured', '1 tbsp clean citrus pulp reserved'], verify: 'Smooth, bright, seed-free citrus juice.' });

      const cookSteps = [
        { id: 'c1', deps: ['liquid', 'sweetener', 'berry'], title: 'Dissolve Sweetener in Liquid Base', setting: 'Medium Heat 5/10', seconds: 120, adapted: isWater || isBrown || isDried, desc: 'Combine liquid, sweetener, and salt. Stir steadily until every crystal dissolves and edge bubbles form.', checks: ['Zero grit on pan bottom', 'Gentle edge simmer'], verify: 'Clear, syrupy base without violent boiling.' },
        { id: 'c2', deps: ['berry', 'aromatic', 'peel'], title: isDried ? 'Plump Dried Cranberries Gently' : 'Simmer Cranberries Until Popped', setting: 'Med-Low 3/10', seconds: isDried ? 360 : 540, adapted: isDried || isSpice, desc: isDried ? 'Add dried cranberries, peel/zest, and whole spice if using. Simmer gently 6 min until swollen and glossy.' : 'Add cranberries, peel/zest, and whole spice if using. Simmer gently 9 min, stirring every 90 s as berries audibly pop.', aid: AIDS.simmer, checks: ['Gentle 3/10 simmer maintained', isDried ? 'Berries swollen & glossy' : '70–80% of berries popped'], verify: `Deep ${isBrown ? 'mahogany' : 'ruby-red'} glaze.` },
        { id: 'c3', deps: ['aromatic', 'peel'], title: 'Mash Half & Finish Off-Heat', setting: 'Heat OFF', seconds: 90, adapted: isSpice || sel.peel !== 'orange_strip', desc: `Press half the berries against the pan wall. Turn burner OFF, remove any whole peel strips or spices, and ${isSpice ? 'taste-test balance.' : 'stir in vanilla extract.'}`, aid: AIDS.nappe, checks: ['Burner switched OFF', 'Peel strips / whole spices removed'], verify: 'Coats spoon back cleanly with intact berry bursts.' },
        { id: 'c4', deps: ['berry'], title: 'Rest & Pectin-Set in Ceramic Bowl', setting: 'Room Temp', seconds: isDried ? 300 : 600, adapted: isDried, desc: 'Transfer to dry ceramic bowl and let rest undisturbed so pectin thickens before topping crisp waffles.', checks: ['Transferred out of hot pan', 'Rested until glossy'], verify: 'Holds a gentle mound on a spoon.' }
      ];

      const cleanup = [
        { id: 'cl1', text: 'Soak saucepan in warm soapy water for 2 min immediately.' },
        { id: 'cl2', text: 'Wipe stovetop splashes before fruit sugars harden.' },
        { id: 'cl3', text: 'Store cooled leftovers in an airtight glass jar (7–10 days refrigerated).' }
      ];
      if (!isWater) cleanup.unshift({ id: 'cl0', text: 'Flush Kuvings juicer with 1 cup plain water immediately.' });

      return {
        kicker: 'Guide 05 · Fruit Compote', title: 'Spiced Citrus-Cranberry Compote',
        subtitle: 'Tart, glossy berry compote balanced with cold-pressed citrus and controlled pectin set.',
        yieldText: `${Math.round(180 * scale)} ml`, heroSvg, impacts, equipment, ingredients, prepSteps, cookSteps, cleanup,
        tip: isDried ? 'Dried cranberries will not pop—stop simmering at 6 min once plumped so the syrup stays pourable.' : 'Keep simmer gentle (3/10) and keep all white pith out of the pan to prevent bitterness.',
        disabledGroups: []
      };
    }

    // -------------------------------------------------------
    // 06 · WARM CARAMELIZED APPLE-CINNAMON SAUCE
    // -------------------------------------------------------
    if (id === 'g2') {
      const isPear = sel.fruit === 'pear', isBanana = sel.fruit === 'banana', isSlurry = !isBanana && sel.liquid === 'water_slurry', isSalted = sel.fat === 'salted_butter', isCoconut = sel.fat === 'coconut_oil', isLiquidSweet = sel.sweetener === 'maple_honey';
      const pieces = isBanana
        ? `<ellipse cx="46" cy="68" rx="9" ry="5.5" fill="#ffd43b" stroke="#a65c00" stroke-width="1.5" class="anim-pop"/><ellipse cx="66" cy="66" rx="9.5" ry="6" fill="#ffe066" stroke="#a65c00" stroke-width="1.5" class="anim-pop-d1"/><ellipse cx="85" cy="69" rx="8.5" ry="5" fill="#ffd43b" stroke="#a65c00" stroke-width="1.5" class="anim-pop"/>`
        : `<rect x="40" y="60" width="14" height="13" rx="3" fill="${isPear ? '#c9e47c' : '#e9a95c'}" stroke="#a65c00" stroke-width="1.4" class="anim-pop"/><rect x="59" y="58" width="15" height="14" rx="3" fill="${isPear ? '#b5d96a' : '#e9c46a'}" stroke="#a65c00" stroke-width="1.4" class="anim-pop-d1"/><rect x="78" y="61" width="13" height="12" rx="3" fill="${isPear ? '#c9e47c' : '#e9a95c'}" stroke="#a65c00" stroke-width="1.4" class="anim-pop"/>`;
      const heroSvg = `<svg width="136" height="136" viewBox="0 0 136 136" fill="none" class="anim-float">
        <circle cx="68" cy="68" r="56" stroke="rgba(180,93,24,0.18)" stroke-width="1.3" stroke-dasharray="4 5" class="anim-orbit"/>
        <path d="M52 40 Q48 31 53 22" stroke="#b45d18" stroke-width="2.2" stroke-linecap="round" class="anim-steam"/>
        <path d="M78 38 Q83 29 77 20" stroke="#d99b26" stroke-width="2.2" stroke-linecap="round" class="anim-steam-d1"/>
        <path d="M24 72 H104 L97 96 C96 100 92 102 88 102 H40 C36 102 32 100 31 96 L24 72Z" fill="#36394c"/>
        <rect x="102" y="75" width="22" height="6" rx="3" fill="#575c58"/>
        <path d="M28 72 Q47 67 64 72 T100 72" stroke="#d99b26" stroke-width="4" stroke-linecap="round"/>
        ${pieces}
        <circle cx="54" cy="54" r="2" fill="#e9c46a" class="anim-bubble"/>
        <circle cx="76" cy="55" r="1.8" fill="#f4a261" class="anim-bubble-d1"/>
        <rect x="48" y="46" width="34" height="5" rx="2.5" transform="rotate(-11 48 46)" fill="#7f4f24"/>
      </svg>`;

      const impacts = [];
      if (isPear) impacts.push('Ripe pear: simmer shortened to 4 min for a soft, jammy texture.');
      if (isBanana) impacts.push('Firm banana: skips liquid simmering; single-layer caramel pan-sear (2.5 min).');
      if (isSlurry) impacts.push('Water + Cornstarch slurry replaces Kuvings apple juice; whisk in during final 60 s.');
      if (isSalted) impacts.push('Salted butter adds a salted-caramel edge (skip extra salt).');
      if (isCoconut) impacts.push('Coconut oil makes the glaze dairy-free with subtle tropical aroma.');
      if (isLiquidSweet) impacts.push('Maple / honey dissolves immediately (caramel base step halved to 1 min).');

      const equipment = [];
      if (!isBanana && !isSlurry) equipment.push({ id: 'kv', text: 'Kuvings cold press slow juicer', adapted: false });
      if (isSlurry) equipment.push({ id: 'sc', text: 'Small cup + fork (for cornstarch slurry)', adapted: true });
      equipment.push({ id: 'kn', text: 'Sharp chef\'s knife + cutting board', adapted: false });
      if (!isBanana) equipment.push({ id: 'pl', text: 'Vegetable peeler', adapted: false });
      equipment.push({ id: 'pan', text: `Saucepan / sauté pan (${scale >= 2 ? '20–22 cm' : '16–18 cm'}) with lid`, adapted: scale >= 2 });
      equipment.push({ id: 'sp', text: 'Silicone spatula', adapted: false });

      const ingredients = [];
      if (!isBanana && !isSlurry) ingredients.push({ id: 'ja', metric: s => `${fmtNum(150 * s)} g`, us: s => `${fmtNum(1 * s)} med`, text: 'Crisp apple (for Kuvings juice)', adapted: false });
      ingredients.push({ id: 'fr', metric: s => `${fmtNum(150 * s)} g`, us: s => `${fmtNum(1 * s)} med`, text: isBanana ? 'Firm banana (sliced into 8 mm coins)' : (isPear ? 'Ripe firm pear (6 mm dice)' : 'Crisp apple (6 mm dice)'), adapted: isBanana || isPear });
      if (!isBanana) {
        ingredients.push(isSlurry
          ? { id: 'lq', metric: s => `${fmtNum(120 * s)} ml + ${fmtNum(3 * s)} g`, us: s => `${fmtNum(0.5 * s)} cup + ${fmtNum(1 * s)} tsp`, text: 'Water + cornstarch (in cold water)', adapted: true }
          : { id: 'lq', metric: s => `${fmtNum(120 * s)} ml`, us: s => `${fmtNum(0.5 * s)} cup`, text: 'Fresh cold-pressed apple juice', adapted: false });
      }
      ingredients.push({ id: 'ft', metric: s => `${fmtNum(14 * s)} g`, us: s => `${fmtNum(1 * s)} tbsp`, text: isCoconut ? 'Virgin coconut oil' : (isSalted ? 'Salted butter' : 'Unsalted butter'), adapted: isCoconut || isSalted });
      ingredients.push({ id: 'sw', metric: s => isLiquidSweet ? `${fmtNum(30 * s)} ml` : `${fmtNum(25 * s)} g`, us: s => `${fmtNum(2 * s)} tbsp`, text: isLiquidSweet ? 'Maple syrup or honey' : 'Packed brown sugar', adapted: isLiquidSweet });
      ingredients.push({ id: 'cn', metric: s => `${fmtNum(1.25 * s)} ml`, us: s => `${fmtNum(0.25 * s)} tsp`, text: 'Ground cinnamon', adapted: false });
      ingredients.push({ id: 'lm', metric: s => `${fmtNum(2.5 * s)} ml`, us: s => `${fmtNum(0.5 * s)} tsp`, text: 'Fresh lemon juice (off heat)', adapted: false });

      const prepSteps = [];
      if (!isBanana && !isSlurry) {
        prepSteps.push({ id: 'p1', deps: ['fruit', 'liquid'], title: 'Core & Cold-Press Apple in Kuvings', setting: 'Kuvings · Cap Closed', seconds: 90, adapted: false, desc: 'Quarter juicing apple, remove seeds, cold-press, and measure exact juice.', checks: ['Seeds removed', 'Exact juice volume measured'], verify: 'Fresh golden juice ready before browning.' });
      } else if (isSlurry) {
        prepSteps.push({ id: 'p1', deps: ['fruit', 'liquid'], title: 'Whisk Lump-Free Cornstarch Slurry', setting: 'Cold Water Only', seconds: 45, adapted: true, desc: 'Whisk cornstarch into 1 tbsp COLD water per 1× batch until milky-smooth.', checks: ['Simmering water measured', 'Slurry completely smooth'], verify: 'Zero settled powder or lumps.' });
      }
      prepSteps.push(isBanana
        ? { id: 'p2', deps: ['fruit'], title: 'Slice Firm Banana into 8 mm Coins', setting: '8 mm Thickness', seconds: 60, adapted: true, desc: 'Peel and cut uniform 8 mm coins so pieces hold their shape during searing.', checks: ['Strings removed', 'Uniform 8 mm coins'], verify: 'Intact firm coins ready.' }
        : { id: 'p2', deps: ['fruit'], title: `Peel, Core & 6 mm Dice ${isPear ? 'Pear' : 'Apple'}`, setting: '6 mm Cubes', seconds: 150, adapted: isPear, desc: 'Peel cleanly, slice 4 cheeks off core, cut 6 mm strips, then cross-cut into 6 mm cubes.', aid: AIDS.dice6mm, checks: ['Peel & core removed', 'Uniform 6 mm dice'], verify: 'Zero oversized chunks remaining.' });

      const cookSteps = [
        { id: 'c1', deps: ['fat', 'sweetener'], title: isLiquidSweet ? 'Warm Fat, Cinnamon & Syrup' : 'Melt Fat & Bloom Cinnamon-Caramel', setting: 'Medium Heat 5/10', seconds: isLiquidSweet ? 60 : 120, adapted: isCoconut || isLiquidSweet || isSalted, desc: 'Warm fat, then stir in sweetener and cinnamon until fragrant and bubbling evenly.', checks: ['Fat melted without scorching', 'Even bubbling'], verify: 'Warm cinnamon aroma rises.' },
        isBanana
          ? { id: 'c2', deps: ['fruit'], title: 'Single-Layer Caramel Pan-Sear', setting: 'Med-Low 4/10', seconds: 150, adapted: true, desc: 'Lay banana coins in a single layer. Sear 75 s undisturbed until golden, flip gently once, sear 75 s more.', checks: ['Single layer without crowding', 'Flipped once gently'], verify: 'Golden caramelized edges, creamy center.' }
          : { id: 'c2', deps: ['fruit', 'liquid'], title: `Simmer ${isPear ? 'Pear' : 'Apple'} Cubes Until Glazed`, setting: 'Medium 5/10 · Uncovered', seconds: isPear ? 240 : 360, adapted: isPear || isSlurry, desc: `Add fruit and liquid. Simmer uncovered, stirring every 60 s.${isSlurry ? ' Re-stir slurry and whisk in during final 60 s until glossy.' : ' Reduce juice by ~60% into syrup.'}`, aid: AIDS.panTrail, checks: ['Stirred every 60 s', 'Fork-tender with gentle resistance'], verify: 'Spatula leaves a 1-second clear trail on pan bottom.' },
        { id: 'c3', deps: [], title: 'Brighten with Lemon & Hold Warm', setting: 'Heat OFF · Lid ON', seconds: 30, adapted: false, desc: 'Turn burner OFF, fold in fresh lemon juice, and cover with lid until plating.', checks: ['Burner OFF', 'Lemon folded in', 'Lid on'], verify: 'Balanced sweet-tart warm fruit glaze.' }
      ];

      const cleanup = [
        { id: 'cl1', text: 'Rinse saucepan with hot water immediately before caramel hardens.' },
        { id: 'cl2', text: 'Wash and dry knife and cutting board.' },
        { id: 'cl3', text: 'Refrigerate cooled leftovers in glass jar (4–5 days for apple/pear).' }
      ];
      if (!isBanana && !isSlurry) cleanup.unshift({ id: 'cl0', text: 'Flush Kuvings juicer with 1 cup plain water immediately.' });

      return {
        kicker: 'Guide 06 · Warm Fruit Glaze', title: 'Warm Caramelized Apple-Cinnamon Sauce',
        subtitle: 'Precision-diced fruit reduced in cold-pressed juice, brown butter, and cinnamon.',
        yieldText: `${Math.round(180 * scale)} ml`, heroSvg, impacts, equipment, ingredients, prepSteps, cookSteps, cleanup,
        tip: isBanana ? 'Never simmer bananas in liquid—single-layer caramel searing preserves shape and color.' : 'Keep every cube at 6 mm so fruit softens at the exact minute the liquid glazes.',
        disabledGroups: isBanana ? ['liquid'] : []
      };
    }

    // -------------------------------------------------------
    // 07 · CRISP BELGIAN WAFFLES
    // -------------------------------------------------------
    if (id === 'g3') {
      const isBm = sel.liquid === 'buttermilk', isWater = sel.liquid === 'water', isOat = sel.liquid === 'oat_milk', isOil = sel.fat === 'oil', isGhee = sel.fat === 'ghee', isCs = sel.crisp === 'cornstarch', hasPulp = sel.aroma === 'citrus_pulp';
      const crust = isWater ? '#e6bf72' : (isCs ? '#cc7c16' : '#d9932c');
      const heroSvg = `<svg width="136" height="136" viewBox="0 0 136 136" fill="none" class="anim-float">
        <circle cx="68" cy="68" r="56" stroke="rgba(163,104,16,0.20)" stroke-width="1.3" stroke-dasharray="4 5" class="anim-orbit"/>
        <path d="M48 34 Q44 25 49 16" stroke="#a36810" stroke-width="2.2" stroke-linecap="round" class="anim-steam"/>
        <path d="M68 30 Q73 21 67 12" stroke="#d99b26" stroke-width="2.2" stroke-linecap="round" class="anim-steam-d1"/>
        <path d="M88 34 Q84 25 89 16" stroke="#a36810" stroke-width="2.2" stroke-linecap="round" class="anim-steam-d2"/>
        <rect x="28" y="38" width="80" height="72" rx="12" fill="${crust}" stroke="#8a520a" stroke-width="2.4"/>
        <g fill="#9e620b">
          <rect x="37" y="46" width="16" height="14" rx="3"/><rect x="60" y="46" width="16" height="14" rx="3"/><rect x="83" y="46" width="16" height="14" rx="3"/>
          <rect x="37" y="67" width="16" height="14" rx="3"/><rect x="60" y="67" width="16" height="14" rx="3"/><rect x="83" y="67" width="16" height="14" rx="3"/>
          <rect x="37" y="88" width="16" height="14" rx="3"/><rect x="60" y="88" width="16" height="14" rx="3"/><rect x="83" y="88" width="16" height="14" rx="3"/>
        </g>
        <rect x="56" y="62" width="24" height="17" rx="4" fill="#fff2b2" stroke="#d99b26" stroke-width="1.5" class="anim-melt"/>
      </svg>`;

      const impacts = [];
      if (isBm) impacts.push('Buttermilk reacts with leaveners for a noticeably airier, fluffier interior.');
      if (isWater) impacts.push('Plain water gives a lighter crust with paler browning (+30 s bake time).');
      if (isOat) impacts.push('Oat / almond milk keeps batter dairy-free with close dairy browning.');
      if (isOil) impacts.push('Neutral oil has zero water content, keeping crusts crisp longer (skips fat melting).');
      if (isGhee) impacts.push('Melted ghee delivers maximum crunch with a toasted nutty aroma.');
      if (isCs) impacts.push('+1 tbsp cornstarch replaces 8 g mix per 1× batch for extra-shattery crunch.');
      if (!hasPulp) impacts.push('Vanilla only: classic profile without citrus pulp.');

      const equipment = [
        { id: 'ir', text: 'Belgian waffle maker (clean non-stick plates)', adapted: false },
        { id: 'bw', text: `Dry mixing bowl (${scale >= 2 ? 'large' : 'medium'})`, adapted: scale >= 2 },
        { id: 'ws', text: 'Wire whisk + silicone spatula', adapted: false },
        { id: 'br', text: 'Silicone pastry brush + 1/3-cup scoop', adapted: false },
        { id: 'rk', text: 'Wire cooling rack (MANDATORY)', adapted: false },
        { id: 'tg', text: 'Silicone tongs (scratch-free lifting)', adapted: false }
      ];

      const ingredients = [
        { id: 'mx', metric: s => `${fmtNum((isCs ? 117 : 125) * s)} g`, us: s => isCs ? `${fmtNum(15 * s)} tbsp` : `${fmtNum(1 * s)} cup`, text: 'Belgian Waffle Co. mix (leveled)', adapted: isCs }
      ];
      if (isCs) ingredients.push({ id: 'cs', metric: s => `${fmtNum(8 * s)} g`, us: s => `${fmtNum(1 * s)} tbsp`, text: 'Cornstarch (whisked into dry mix)', adapted: true });
      ingredients.push({ id: 'lq', metric: s => `${fmtNum(180 * s)} ml`, us: s => `${fmtNum(0.75 * s)} cup`, text: isBm ? 'Room-temp buttermilk (or milk + 1 tsp vinegar)' : (isWater ? 'Room-temp water' : (isOat ? 'Room-temp oat/almond milk' : 'Room-temp whole milk')), adapted: sel.liquid !== 'whole_milk' });
      ingredients.push({ id: 'ft', metric: s => `${fmtNum(28 * s)} g`, us: s => `${fmtNum(2 * s)} tbsp`, text: isOil ? 'Neutral oil (+ extra for iron)' : (isGhee ? 'Melted warm ghee (+ extra for iron)' : 'Melted unsalted butter, lukewarm (+ extra for iron)'), adapted: sel.fat !== 'butter' });
      if (hasPulp) ingredients.push({ id: 'pp', metric: s => `${fmtNum(12 * s)} g`, us: s => `${fmtNum(1 * s)} tbsp`, text: 'Reserved fresh citrus pulp from Kuvings', adapted: false });
      ingredients.push({ id: 'vn', metric: s => `${fmtNum(1.25 * s)} ml`, us: s => `${fmtNum(0.25 * s)} tsp`, text: 'Pure vanilla extract', adapted: false });

      const prepSteps = [
        isOil
          ? { id: 'p1', deps: ['fat', 'liquid'], title: isBm ? 'Measure Oil & Acidify Milk' : 'Measure Oil & Room-Temp Liquid', setting: 'No Melting', seconds: isBm ? 90 : 45, adapted: true, desc: isBm ? 'Measure oil. Stir vinegar into room-temp milk and wait 60 s.' : 'Measure neutral oil and room-temp liquid.', checks: ['Oil measured', 'Liquid at room temp'], verify: 'Wet base ready.' }
          : { id: 'p1', deps: ['fat', 'liquid'], title: `Melt ${isGhee ? 'Ghee' : 'Butter'} & Temper Liquid`, setting: 'Lukewarm ~24°C', seconds: 90, adapted: isGhee || isBm, desc: `Melt ${isGhee ? 'ghee' : 'butter'} and cool 60 s to lukewarm. Confirm liquid is room temp so fat blends smoothly.`, checks: ['Fat lukewarm', 'Liquid room temp'], verify: 'No fat clumping when whisked.' },
        { id: 'p2', deps: ['crisp', 'aroma'], title: 'Whisk Wet Base & Gently Fold Dry Mix', setting: 'Max 12–15 Folds', seconds: 90, adapted: isCs || !hasPulp, desc: `${isCs ? 'Whisk cornstarch through dry mix first. ' : ''}Whisk wet ingredients, switch to silicone spatula, and fold dry mix ONLY 12–15 times.`, aid: AIDS.lumps, checks: ['Switched to spatula', 'Small pea-sized lumps preserved'], verify: 'Thick, pourable, slightly lumpy batter.' },
        { id: 'p3', deps: [], title: 'Rest Batter & Preheat Waffle Iron', setting: 'Medium-High', seconds: 300, adapted: false, desc: 'Let batter rest untouched 5 min while the Belgian waffle maker reaches its ready light.', checks: ['Batter rested 5 min', 'Ready light ON', 'Wire rack beside iron'], verify: 'Tiny bubbles visible on batter surface.' }
      ];

      const cookSteps = [
        { id: 'c1', deps: [], title: 'Brush Hot Plates & Pour 80% Grid', setting: 'Hot Iron', seconds: 30, adapted: false, desc: 'Brush both plates lightly. Pour batter into the center covering ~80% of the grid.', aid: AIDS.pour80, checks: ['Both plates brushed', '20% border clear'], verify: 'Immediate gentle sizzle on contact.' },
        { id: 'c2', deps: ['liquid', 'crisp'], title: 'No-Peek Crisp Bake (Steam-Drop)', setting: 'Lid CLOSED', seconds: isWater ? 270 : 240, adapted: isWater || isCs, desc: `Close lid firmly and do NOT open for at least 3 minutes. Bake ${isWater ? '4.5 min' : '4 min'} until side steam drops to a thin wisp.`, aid: AIDS.steamCurve, checks: ['Lid closed first 3 min', 'Side steam dropped ~80%'], verify: 'Deep golden-brown crust releasing cleanly.' },
        { id: 'c3', deps: [], title: 'Ventilate Single-Layer on Wire Rack', setting: 'Wire Rack', seconds: 60, adapted: false, desc: 'Lift onto wire cooling rack for 60 s so bottom steam escapes instead of softening the crust.', aid: AIDS.wireRack, checks: ['Single layer on wire rack', 'Never stacked on flat plate'], verify: 'Crisp, hollow sound when tapped with a fork.' }
      ];

      const cleanup = [
        { id: 'cl1', text: 'Unplug waffle maker immediately and leave lid open 10 min to cool.' },
        { id: 'cl2', text: 'Wipe warm plates with damp paper towel (zero metal scrubbers).' },
        { id: 'cl3', text: 'Rinse batter bowl with COLD water first, then wash with warm soapy water.' }
      ];

      return {
        kicker: 'Guide 07 · Main Base', title: 'Crisp Belgian Waffles',
        subtitle: 'Belgian Waffle Co. mix engineered for light interiors and shattery, deep-pocket crusts.',
        yieldText: `${Math.max(1, Math.round(3 * scale))}–${Math.max(2, Math.round(4 * scale))} waffles`, heroSvg, impacts, equipment, ingredients, prepSteps, cookSteps, cleanup,
        tip: 'Two rules guarantee crispness: stop folding while small lumps remain, and always ventilate hot waffles on a wire rack.',
        disabledGroups: []
      };
    }

    // -------------------------------------------------------
    // 08 · WATERMELON, LIME & MINT COOLER
    // -------------------------------------------------------
    const isCuke = sel.base === 'wm_cucumber', isLemon = sel.citrus === 'lemon', isMosambi = sel.citrus === 'mosambi', isBasil = sel.herb === 'basil', isGinger = sel.herb === 'ginger';
    const jFill = isCuke ? '#e86f82' : '#d94862', cRim = isLemon ? '#f2c14e' : (isMosambi ? '#8fb339' : '#40916c'), cIn = isLemon ? '#fff3b0' : (isMosambi ? '#e9f5db' : '#b7e4c7');
    const heroSvg = `<svg width="136" height="136" viewBox="0 0 136 136" fill="none" class="anim-float">
      <circle cx="68" cy="68" r="56" stroke="rgba(26,116,80,0.20)" stroke-width="1.3" stroke-dasharray="4 5" class="anim-orbit"/>
      <path d="M81 18 L73 60" stroke="#2a9d8f" stroke-width="4" stroke-linecap="round"/>
      ${isCuke ? '<circle cx="89" cy="46" r="10" fill="#74c69d" stroke="#1a7450" stroke-width="1.5"/>' : ''}
      <path d="M47 41 H89 L84 109 C83 112 81 114 78 114 H58 C55 114 53 112 52 109 L47 41Z" fill="rgba(255,255,255,0.82)" stroke="#1a7450" stroke-width="2.2"/>
      <path d="M49 57 H87 L82 108 C82 110 80 112 77 112 H59 C56 112 54 110 54 108 L49 57Z" fill="${jFill}"/>
      <rect x="55" y="63" width="11" height="11" rx="2.5" transform="rotate(-10 55 63)" fill="rgba(255,255,255,0.65)" class="anim-glint"/>
      <rect x="70" y="68" width="10" height="10" rx="2.5" transform="rotate(14 70 68)" fill="rgba(255,255,255,0.65)" class="anim-glint"/>
      <circle cx="63" cy="100" r="2" fill="#ffd6e0" class="anim-bubble"/>
      <circle cx="74" cy="96" r="1.7" fill="#ffffff" class="anim-bubble-d1"/>
      <circle cx="47" cy="43" r="11" fill="${cRim}" stroke="#1a7450" stroke-width="1.8"/><circle cx="47" cy="43" r="7.5" fill="${cIn}"/>
      ${isGinger ? '<ellipse cx="73" cy="37" rx="7" ry="4.5" fill="#d4a373" stroke="#9c6644" stroke-width="1.4"/>' : '<path d="M67 41 C67 30, 81 29, 82 38 C76 42, 71 42, 67 41Z" fill="#1a7450" class="anim-sway"/>'}
    </svg>`;

    const impacts = [];
    if (isCuke) impacts.push('50/50 Watermelon-Cucumber lowers sugar for a crisp spa-style refresher.');
    if (isLemon) impacts.push('Fresh lemon delivers a sharper citrus bite.');
    if (isMosambi) impacts.push('Mosambi makes the drink noticeably sweeter and milder.');
    if (isBasil) impacts.push('Fresh basil shifts the aroma into an herbaceous mocktail.');
    if (isGinger) impacts.push('Fresh ginger adds a warm throat zing; fed early so watery chunks flush it through.');
    if (sel.finish !== 'black_salt') impacts.push(`Glass finish adapted to: ${sel.finish.replace('_', ' ')}.`);

    const equipment = [
      { id: 'kv', text: 'Kuvings cold press slow juicer (fine strainer + pitcher)', adapted: false },
      { id: 'kn', text: 'Chef\'s knife + cutting board', adapted: false },
      isCuke ? { id: 'pl', text: 'Vegetable peeler (for cucumber)', adapted: true } : null,
      isGinger ? { id: 'sp', text: 'Metal teaspoon (for scraping ginger)', adapted: true } : { id: 'bw', text: 'Small bowl of cold water (washing leaves)', adapted: false },
      { id: 'gl', text: `${Math.max(1, Math.round(2 * scale))} chilled tall glasses`, adapted: scale !== 1 },
      { id: 'fl', text: '240 ml plain water (ready for immediate flush)', adapted: false }
    ].filter(Boolean);

    const ingredients = [];
    if (isCuke) {
      ingredients.push({ id: 'wm', metric: s => `${fmtNum(225 * s)} g`, us: s => `${fmtNum(1.5 * s)} cups`, text: 'Chilled watermelon chunks (4–5 cm)', adapted: true });
      ingredients.push({ id: 'ck', metric: s => `${fmtNum(225 * s)} g`, us: s => `${fmtNum(1.5 * s)} cups`, text: 'Peeled cucumber sticks (5 cm)', adapted: true });
    } else {
      ingredients.push({ id: 'wm', metric: s => `${fmtNum(450 * s)} g`, us: s => `${fmtNum(3 * s)} cups`, text: 'Chilled seedless watermelon chunks (4–5 cm)', adapted: false });
    }
    ingredients.push({ id: 'ct', fixed: isMosambi ? `${Math.max(0.5, scale)} whole` : `${fmtNum(0.75 * scale)} whole`, text: `${isMosambi ? 'Mosambi' : (isLemon ? 'Lemon' : 'Lime')} (all peel & white pith removed)`, adapted: sel.citrus !== 'lime' });
    ingredients.push({ id: 'hb', metric: isGinger ? s => `${fmtNum(5 * s)} g` : null, us: isGinger ? s => `${fmtNum(1 * s)} cm` : null, fixed: isGinger ? null : `${Math.max(4, Math.round((isBasil ? 8 : 10) * scale))} leaves`, text: isGinger ? 'Fresh ginger (scraped)' : `Fresh ${isBasil ? 'basil' : 'mint'} leaves (stemmed)`, adapted: sel.herb !== 'mint' });
    if (sel.finish !== 'none') ingredients.push({ id: 'sl', fixed: `${Math.max(1, Math.round(scale))} pinch`, text: sel.finish === 'chaat' ? 'Chaat masala' : (sel.finish === 'sea_salt' ? 'Fine sea salt' : 'Black salt (kala namak)'), adapted: sel.finish !== 'black_salt' });
    ingredients.push({ id: 'ic', fixed: `${Math.max(2, Math.round(5 * scale))} cubes`, text: 'Clear ice cubes', adapted: false });

    const prepSteps = [
      { id: 'p1', deps: ['base'], title: isCuke ? 'Cube Watermelon & Peel Cucumber' : 'Cube Chilled Watermelon', setting: '4–5 cm Pieces', seconds: isCuke ? 120 : 90, adapted: isCuke, desc: isCuke ? 'Trim rind and cube watermelon; peel cucumber and cut into 5 cm sticks.' : 'Trim all green/white rind and cut red flesh into uniform 4–5 cm chunks.', checks: ['Rind & black seeds removed', 'Sized cleanly for feed chute'], verify: 'Drops smoothly into chute without forcing.' },
      { id: 'p2', deps: ['citrus'], title: `Carve Pith-Free ${isMosambi ? 'Mosambi' : (isLemon ? 'Lemon' : 'Lime')}`, setting: 'Zero White Pith', seconds: 60, adapted: sel.citrus !== 'lime', desc: 'Slice off top & bottom, stand upright, and trim downward along curve removing both outer peel and white pith.', aid: AIDS.pith, checks: ['Zero peel left', 'Zero white pith left', 'Seeds removed'], verify: 'Only clean translucent citrus flesh remains.' },
      { id: 'p3', deps: ['herb'], title: isGinger ? 'Scrape Ginger & Check Smart Cap' : `Wash ${isBasil ? 'Basil' : 'Mint'} & Check Smart Cap`, setting: 'Smart Cap CLOSED', seconds: 60, adapted: sel.herb !== 'mint', desc: `${isGinger ? 'Scrape skin off ginger with a teaspoon edge.' : 'Swish leaves in cold water and remove woody stems.'} Verify bottom silicone flap is sealed and front Smart Cap is CLOSED.`, checks: [isGinger ? 'Ginger scraped' : 'Leaves washed & stemmed', 'Bottom plug & Smart Cap closed'], verify: 'Pitcher and pulp cup aligned.' }
    ];

    const cookSteps = [
      { id: 'c1', deps: ['base', 'herb'], title: isGinger ? 'Cold-Press Watermelon, Ginger & Citrus' : `Cold-Press with Sandwiched ${isBasil ? 'Basil' : 'Mint'}`, setting: 'Kuvings ON', seconds: 120, adapted: isCuke || isGinger || isBasil, desc: isGinger ? 'Feed 2 base chunks, drop in ginger early, then feed citrus and remaining base chunks to flush ginger through.' : 'Feed 2 chunks, drop leaves immediately followed by 2 firm chunks, then citrus and remaining base.', aid: isGinger ? null : AIDS.sandwich, checks: [isGinger ? 'Ginger fed early' : 'Leaves sandwiched between chunks', 'Waited 10 s before opening Smart Cap'], verify: 'Vibrant, aromatic cold-pressed juice dispenses cleanly.' },
      { id: 'c2', deps: [], title: 'Immediate 240 ml Water Flush', setting: 'Smart Cap CLOSED', seconds: 60, adapted: false, desc: 'Move juice pitcher aside. Close Smart Cap, pour 240 ml plain water into running juicer 15 s, then open to flush.', checks: ['Pitcher moved safely', '240 ml water flushed through'], verify: 'Strainer stays moist and easy to brush.' },
      { id: 'c3', deps: ['finish'], title: 'Chill, Stir, Season & Serve', setting: 'Over Clear Ice', seconds: 60, adapted: sel.finish !== 'black_salt', desc: `Refrigerate until plated. Stir 5 s to recombine natural separation, pour over ice${sel.finish === 'none' ? '.' : ', and finish with a pinch of seasoning.'}`, checks: ['Stirred briskly', 'Served icy-cold'], verify: 'Crisp, bright, zero bitterness.' }
    ];

    const cleanup = [
      { id: 'cl1', text: 'Disassemble Kuvings drum, auger, and strainer immediately after water flush.' },
      { id: 'cl2', text: 'Brush strainer mesh under cool running water (< 90 s).' },
      { id: 'cl3', text: 'Air-dry all parts on a clean dish towel.' }
    ];

    return {
      kicker: 'Guide 08 · Cold-Pressed Pairing', title: 'Watermelon, Lime & Mint Cooler',
      subtitle: 'Bright, non-oxidized cold-pressed cooler engineered for zero pith bitterness.',
      yieldText: `${Math.round(500 * scale)} ml`, heroSvg, impacts, equipment, ingredients, prepSteps, cookSteps, cleanup,
      tip: isGinger ? 'Feed ginger early so high-water watermelon chunks flush every drop of ginger zing through the drum.' : 'Always drop lightweight herb leaves right before a firm fruit chunk so the slow auger presses them cleanly.',
      disabledGroups: []
    };
  }

  function scaleQtyString(qtyStr, scale) {
    if (!qtyStr || scale === 1) return qtyStr || 'To taste';
    const m = qtyStr.trim().match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)(.*)$/);
    if (m) {
      const val = (parseFloat(m[1]) / parseFloat(m[2])) * scale;
      return `${fmtNum(val)}${m[3]}`;
    }
    const n = qtyStr.trim().match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (n) {
      return `${fmtNum(parseFloat(n[1]) * scale)}${n[2]}`;
    }
    return qtyStr;
  }

  function buildCustomRecipe(customObj, scale) {
    const heroSvg = `<svg width="136" height="136" viewBox="0 0 136 136" fill="none" class="anim-float">
      <circle cx="68" cy="68" r="56" stroke="${customObj.accent}33" stroke-width="1.3" stroke-dasharray="4 5" class="anim-orbit"/>
      <rect x="34" y="34" width="68" height="68" rx="14" fill="${customObj.accent}18" stroke="${customObj.accent}" stroke-width="2.2"/>
      <path d="M52 60 H84 M52 72 H76 M52 84 H68" stroke="${customObj.accent}" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
    return {
      kicker: customObj.kicker || 'Custom Recipe',
      title: customObj.title,
      subtitle: customObj.subtitle || 'Custom user recipe saved in your Comfort Kitchen Studio.',
      yieldText: customObj.yieldText ? scaleQtyString(customObj.yieldText, scale) : `${scale}× batch`,
      heroSvg,
      impacts: [],
      equipment: [{ id: 'eq1', text: 'Standard kitchen cookware & prep tools', adapted: false }],
      ingredients: (customObj.ingredients || []).map((ing, i) => ({
        id: 'ci' + i, fixed: scaleQtyString(ing.qty || 'To taste', scale), text: ing.text, adapted: false
      })),
      prepSteps: (customObj.prepSteps || []).map((s, i) => ({
        id: 'cp' + i, deps: [], title: s.title, setting: 'Prep', seconds: s.seconds || 120, adapted: false,
        desc: s.desc, checks: ['Step complete'], verify: 'Ready for next step.'
      })),
      cookSteps: (customObj.cookSteps || []).map((s, i) => ({
        id: 'cc' + i, deps: [], title: s.title, setting: 'Execute', seconds: s.seconds || 180, adapted: false,
        desc: s.desc, checks: ['Step complete'], verify: 'Verified.'
      })),
      cleanup: [{ id: 'cl1', text: 'Clean cookware and reset workstation.' }],
      tip: customObj.tip || 'Enjoy your custom recipe!',
      disabledGroups: [],
      isCustom: true,
      specs: {
        device: {
          defaultDevice: 'Standard Stovetop Pan, Prep Knife & Measuring Tools',
          deviceCue: 'Preheat evenly and verify step readiness cues before plating.',
          whenDefault: 'Custom user recipe configured for your standard kitchen workflow.',
          alternatives: [
            { name: 'Oven / Air Fryer Conversion', when: 'Hands-off baking instead of stovetop', adjustment: 'Lower target temperature by ~15°C in an Air Fryer and check 25% earlier.' }
          ]
        },
        choices: []
      }
    };
  }


  const RECIPE_META = {
    r1: { cat: 'savory', num: '01', tab: '01 · Party Dip', title: 'Spicy Garlic Amul Cheese Dip', desc: 'Emulsifier-rich Amul cheese stabilized with a quick maida roux, 2-min microwave, or cream hack.', color: '#d97706' },
    r2: { cat: 'savory', num: '02', tab: '02 · Main Pasta', title: 'Elevated Pink Sauce Pasta', desc: 'Caramelized tomato-roux base finished with grated Amul cheese and starchy pasta water.', color: '#be123c' },
    r3: { cat: 'savory', num: '03', tab: '03 · Café Toast', title: 'Ultimate Veggie Cheese Toast', desc: 'Anti-soggy pre-toast barrier, Amul creamy binder, cheddar-mozzarella crust & garlic-herb butter.', color: '#b45309' },
    r4: { cat: 'savory', num: '04', tab: '04 · Crispy Skillet', title: 'Stuffed Cheesy Potato Rösti', desc: 'Step 1 osmosis salt-squeeze raw potato crust stuffed with a seasoned molten Amul cheese core.', color: '#15803d' },
    g1: { cat: 'waffle', num: '05', tab: '05 · Compote', title: 'Spiced Citrus-Cranberry Compote', desc: 'Tart, glossy berry compote balanced with cold-pressed citrus and controlled pectin set.', color: '#8f1d2c' },
    g2: { cat: 'waffle', num: '06', tab: '06 · Warm Glaze', title: 'Caramelized Apple-Cinnamon Sauce', desc: 'Precision 6 mm diced fruit reduced in cold-pressed juice, brown butter, and cinnamon.', color: '#b45d18' },
    g3: { cat: 'waffle', num: '07', tab: '07 · Main Base', title: 'Crisp Belgian Waffles', desc: 'Light interiors and shattery deep-pocket crusts using lump preservation and wire-rack cooling.', color: '#a36810' },
    g4: { cat: 'waffle', num: '08', tab: '08 · Pairing', title: 'Watermelon, Lime & Mint Cooler', desc: 'Bright, non-oxidized cold-pressed cooler engineered for zero pith bitterness.', color: '#1a7450' }
  };

  return { AIDS, BUILTIN_VIEWS, RECIPE_META, DEFAULT_SELECTIONS, BUILTIN_PRESETS, OPTION_GROUPS, OPTION_DETAILS, EQUIPMENT_GUIDE, fmtNum, buildBuiltinRecipe, buildCustomRecipe };
})();
