export type SpeakerId = "kirito" | "asuna" | "system" | "narrator";

export type PromptPlatform = "universal" | "runway" | "kling" | "sora";

export type SceneRenderMode =
  | "image"
  | "canvas_market"
  | "canvas_forest"
  | "canvas_montage";

export type MusicMood =
  | "wonder"
  | "market"
  | "hunt"
  | "boss"
  | "montage"
  | "pastoral"
  | "proposal"
  | "wedding"
  | "cliffhanger";

export interface DialogueLine {
  id: string;
  speaker: SpeakerId;
  speakerLabel: string;
  text: string;
  startOffset: number; // seconds relative to scene start
  duration: number; // seconds
  voiceStyle: string;
  emotion: string;
  cameraCue?: string;
}

export interface CameraShotSpec {
  id: string;
  label: string;
  timeRange: string;
  angle: string;
  lens: string;
  movement: string;
  composition: string;
  aiPrompt: string;
  motionVector: string;
}

export interface ColorSwatch {
  role: string;
  name: string;
  hex: string;
}

export interface SceneData {
  id: number;
  code: string;
  titleRu: string;
  titleEn: string;
  timeLabel: string;
  startTime: number; // seconds from 0
  endTime: number; // seconds up to 630
  duration: number;
  renderMode: SceneRenderMode;
  imageUrl?: string;
  imageAlt: string;
  mood: MusicMood;
  levelRange: string;
  locationRu: string;
  summaryRu: string;
  summaryEn: string;
  lightingNotes: string;
  styleGuide: string;
  colorGradeNotes: string;
  negativePrompt: string;
  masterPrompt: string;
  platformModifiers: Record<PromptPlatform, string>;
  swatches: ColorSwatch[];
  shots: CameraShotSpec[];
  dialogue: DialogueLine[];
  rpgHighlights: string[];
  accentHex: string;
  sfxEvents: Array<{ offset: number; type: "chime" | "coin" | "slash" | "impact" | "levelup" | "chest" | "ring" | "alarm" | "thunder" }>;
}

export interface CharacterProfile {
  id: string;
  name: string;
  nameRu: string;
  role: string;
  imageUrl: string;
  cropPosition: string;
  summary: string;
  physicalAnchors: string[];
  wardrobeSpec: string;
  weaponSpec: string;
  colorPalette: ColorSwatch[];
  voiceProfile: string;
  consistencyToken: string;
  negativeGuard: string;
}

export const TOTAL_DURATION_SECONDS = 630; // 10:30

export const GLOBAL_STYLE_PREFIX =
  "High-budget Japanese theatrical anime feature film, 16:9 widescreen, 24fps, crisp cel-shading with fine variable-width dark ink linework, hand-painted atmospheric backgrounds inspired by Makoto Shinkai and A-1 Pictures fantasy cinema, volumetric god rays, subtle 35mm theatrical film grain, rich cinematic depth of field, zero text, zero watermarks, zero UI artifacts";

export const GLOBAL_NEGATIVE_PROMPT =
  "photorealistic 3D CGI plastic skin, Western cartoon style, inconsistent hair color, deformed hands, extra fingers, distorted eyes, changing outfits mid-shot, blurry low-res smear, flickering linework, floating subtitles, embedded watermarks, duplicate characters, jittery morphing faces";

export const KIRITO_TOKEN =
  "Kirito (17-year-old Japanese male swordsman, slim athletic build, slightly messy jet-black medium-short hair with soft bangs framing the forehead, sharp determined dark grey-black eyes, wearing a long matte-black high-collar trench coat with subtle silver trim, black inner shirt, diagonal leather chest strap, fitted dark trousers and laced black boots; sleek obsidian-and-silver single-edged sword)";

export const ASUNA_TOKEN =
  "Asuna (17-year-old Japanese female knight, graceful posture, long silky chestnut-brown hair cascading past her waist with two thin braided side strands framing her face, bright warm hazel-amber eyes, wearing a crisp white-and-crimson armored knight tunic with fine gold piping, white pleated skirt, knee-high white-and-red boots; slender gleaming silver rapier)";

export const CHARACTER_PROFILES: CharacterProfile[] = [
  {
    id: "kirito",
    name: "Kirito",
    nameRu: "Кирито",
    role: "Lead Swordsman · Solo Strategist",
    imageUrl: "/src/assets/images/scene1_aincrad_plaza_1798129434433.jpg",
    cropPosition: "64% 48%",
    summary:
      "Resolute young swordsman dressed in matte black. Calm under pressure, sharp tactician, fiercely protective of Asuna from Floor 1 through the hidden Floor 101 crisis.",
    physicalAnchors: [
      "Age ~17, slender athletic proportions (~172 cm)",
      "Slightly messy jet-black hair with parted soft forehead bangs",
      "Narrow dark grey-black eyes (#1F242D) with crisp single highlight",
      "Consistent nose-bridge/jawline sharpness across close-ups and profiles",
    ],
    wardrobeSpec:
      "Combat: Long matte-black high-collar trench coat with dark silver edge piping, diagonal leather strap, fingerless dark gloves, black combat boots. Wedding (Scene 8): Tailored black formal suit, crisp ivory shirt, silver cravat.",
    weaponSpec:
      "Obsidian-and-silver straight sword (Scene 1–4); twin luminous cyan-and-steel blades during boss climax (Scene 4) and drawn silhouette blade in Scene 9.",
    colorPalette: [
      { role: "Coat Base", name: "Obsidian Matte", hex: "#14171F" },
      { role: "Hair", name: "Jet Charcoal", hex: "#0F1117" },
      { role: "Trim", name: "Brushed Silver", hex: "#9AA5B4" },
      { role: "Blade Glow", name: "Elucidator Cyan", hex: "#38BDF8" },
    ],
    voiceProfile: "Russian · Calm determined baritone (Charon / ru-RU male)",
    consistencyToken: KIRITO_TOKEN,
    negativeGuard:
      "blue hair, brown eyes, bulky heavy armor, beard, short buzzcut, neon cape",
  },
  {
    id: "asuna",
    name: "Asuna",
    nameRu: "Асуна",
    role: "Knight · Rapier Duelist",
    imageUrl: "/src/assets/images/scene7_sunset_proposal_1798129436407.jpg",
    cropPosition: "76% 34%",
    summary:
      "Courageous, compassionate knight wielding a gleaming silver rapier. Her visual warmth and bright crimson-white silhouette anchor the emotional core of the film.",
    physicalAnchors: [
      "Age ~17, poised slender build (~168 cm)",
      "Long silky chestnut-brown hair (#8E5637) past waist with twin thin side braids",
      "Warm hazel-amber eyes (#9E622B) with bright double specular catchlights",
      "Expressive brow geometry shifting from fierce focus (Scene 4) to gentle tears (Scene 7)",
    ],
    wardrobeSpec:
      "Combat: Crisp ivory-white and crimson-red armored knight tunic with fine gold piping, white pleated skirt, matching knee-high white-and-red boots. Wedding (Scene 8): Flowing ivory silk-lace gown with sheer cathedral veil and delicate floral pins.",
    weaponSpec:
      "Slender silver knight rapier with sculpted rose-gold guard; emits pale rose-and-silver thrust ribbons during high-speed lunges.",
    colorPalette: [
      { role: "Hair", name: "Chestnut Silk", hex: "#8E5637" },
      { role: "Tunic", name: "Ivory Knight", hex: "#F3EFEA" },
      { role: "Accent", name: "Crimson Trim", hex: "#9F1D2B" },
      { role: "Piping", name: "Warm Gold", hex: "#D6A34A" },
    ],
    voiceProfile: "Russian · Warm expressive soprano (Kore / ru-RU female)",
    consistencyToken: ASUNA_TOKEN,
    negativeGuard:
      "blonde hair, short bob cut, black dress outside wedding, giant greatsword, red eyes",
  },
  {
    id: "guild_cast",
    name: "Guilds & Townsfolk",
    nameRu: "Гильдии и жители",
    role: "Merchants · Blacksmiths · Allies",
    imageUrl: "/src/assets/images/scene8_wedding_ceremony_1798129438144.jpg",
    cropPosition: "22% 55%",
    summary:
      "Background players, market traders, smiths, and loyal wedding guests populating Aincrad to sell scale and living MMORPG atmosphere.",
    physicalAnchors: [
      "Varied medieval-fantasy silhouettes kept lower contrast than heroes",
      "Muted earth-tone tunics, leather aprons, steel pauldrons",
      "Soft depth-of-field separation behind Kirito and Asuna",
    ],
    wardrobeSpec:
      "Linen merchant shirts, canvas cloaks, guild tabards in muted slate, olive, ochre, and umber.",
    weaponSpec:
      "Simple iron blades, smith hammers, wooden spears, and shields worn on backs.",
    colorPalette: [
      { role: "Linen", name: "Warm Parchment", hex: "#D8CEBE" },
      { role: "Leather", name: "Saddle Umber", hex: "#6B4E37" },
      { role: "Cloak", name: "Slate Moss", hex: "#4D5D5A" },
      { role: "Lantern", name: "Market Amber", hex: "#E59D3E" },
    ],
    voiceProfile: "Ambient market chatter, applause, distant sword-clang echoes",
    consistencyToken:
      "diverse medieval fantasy anime townsfolk, merchants in leather aprons, distant guild warriors in muted slate and ochre tunics, naturally scaled to emphasize the monumental plaza and chapel",
    negativeGuard:
      "modern street clothes, smartphones, distracting bright neon crowds stealing focus from leads",
  },
  {
    id: "floor101_figure",
    name: "The Summit Figure",
    nameRu: "Тёмная фигура 101-го этажа",
    role: "Hidden Antagonist · Cliffhanger Silhouette",
    imageUrl: "/src/assets/images/scene9_floor101_reveal_1798129438024.jpg",
    cropPosition: "50% 18%",
    summary:
      "Unrevealed entity standing atop the newly manifested obsidian pinnacle above Floor 100, framed against a blood-red eclipse.",
    physicalAnchors: [
      "Strictly obscured facial features inside deep hood shadow",
      "Tall motionless silhouette with wind-whipped tattered midnight cloak",
      "Pair of sharp glowing crimson-scarlet eyes (#FF2B3A) piercing the haze",
    ],
    wardrobeSpec:
      "Long tattered midnight-black cloak with jagged lower hem catching sharp crimson rim light.",
    weaponSpec: "Unseen — menace conveyed entirely through scale, posture, and eclipse backlight.",
    colorPalette: [
      { role: "Cloak", name: "Abyss Black", hex: "#09090D" },
      { role: "Eclipse", name: "Blood Crimson", hex: "#DC2626" },
      { role: "Eyes", name: "Laser Scarlet", hex: "#FF3B47" },
      { role: "Storm", name: "Ash Violet", hex: "#2A1B24" },
    ],
    voiceProfile: "Deep metallic system override warning & sub-bass resonance",
    consistencyToken:
      "mysterious towering hooded figure standing silhouetted atop an obsidian spire against a giant crimson eclipse halo, tattered dark cloak billowing in gale wind, face completely hidden except two piercing glowing scarlet eyes",
    negativeGuard:
      "visible smiling face, bright pastel armor, cartoonish demon wings, comic grin",
  },
];

export const SCENES: SceneData[] = [
  {
    id: 1,
    code: "01",
    titleRu: "Начало игры",
    titleEn: "Beginning of the Game",
    timeLabel: "0:00 – 1:00",
    startTime: 0,
    endTime: 60,
    duration: 60,
    renderMode: "image",
    imageUrl: "/src/assets/images/scene1_aincrad_plaza_1798129434433.jpg",
    imageAlt: "Парящий город Айнкрад утром и встреча Кирито и Асуны на центральной площади",
    mood: "wonder",
    levelRange: "Уровень 1",
    locationRu: "Айнкрад · Этаж 1 · Центральная площадь",
    summaryRu:
      "Камера парит над огромным городом Айнкрад, открывая башню из 100 этажей, сотни игроков и торговые кварталы. На площади встречаются Кирито и Асуна.",
    summaryEn:
      "A sweeping aerial reveal glides over the floating citadel of Aincrad above morning clouds before settling onto the stone plaza where Kirito and Asuna form their vow to climb all 100 floors.",
    lightingNotes:
      "Cool cerulean sky fill balanced with crisp golden-morning directional key light from upper-right (38° elevation). Long soft shadows stretch across the carved plaza flagstones.",
    styleGuide:
      "Architectural grandeur first: thin clean linework on distant towers for atmospheric fade, richer ink weight on Kirito & Asuna in the foreground. Gentle drifting cloud parallax and floating sunlit dust motes.",
    colorGradeNotes:
      "Split-tone morning wonder grade: lift sky highlights toward pale ivory-gold (#F6E9C8), keep midtone stone cool slate-blue, deepen hero silhouettes without crushing black coat trim detail.",
    negativePrompt: GLOBAL_NEGATIVE_PROMPT + ", night sky, dark horror mood, empty ghost town",
    masterPrompt: `${GLOBAL_STYLE_PREFIX}. Wide establishing aerial crane shot gliding slowly above a colossal medieval floating castle city suspended over sunlit cumulus clouds, towering 100-tier ivory-and-slate stone spire rising into a cerulean morning sky with golden god rays and hundreds of tiny player silhouettes across stone bridges and market canopies. Descend smoothly to midground behind ${KIRITO_TOKEN} and ${ASUNA_TOKEN} standing on the grand central plaza looking up toward the spire before turning toward each other. 24mm wide cinema lens, smooth stabilized aerial drift, golden-azure color grading.`,
    platformModifiers: {
      universal: "Aspect 16:9 · 24fps · Smooth stabilized aerial crane transitioning into subtle push-in.",
      runway: "[Camera: Crane down + slow forward dolly, speed 2/10] Maintain sharp cel-shaded facial lock on both characters in lower-right rule-of-thirds.",
      kling: "High motion consistency, natural hair/coat breeze from right to left, crisp cloud drift parallax, realistic 24fps anime timing.",
      sora: "Single unbroken 10-second theatrical anime opening master shot, volumetric sunbeams sweeping diagonally over stone banners and spire.",
    },
    swatches: [
      { role: "Sky Zenith", name: "Cerulean Dawn", hex: "#1B5598" },
      { role: "Sun Shafts", name: "Morning Gold", hex: "#EED6A3" },
      { role: "Stone Spire", name: "Warm Ivory", hex: "#E4DEC9" },
      { role: "Hero Coat", name: "Slate Obsidian", hex: "#181C24" },
    ],
    shots: [
      {
        id: "s1-1",
        label: "Aerial Castle Reveal",
        timeRange: "0:00 – 0:22",
        angle: "Extreme high-angle bird's-eye descending",
        lens: "18mm ultra-wide",
        movement: "Slow forward crane glide through clouds toward central plaza",
        composition: "100-floor spire centered vertically; sunlit banners guide the eye down to players.",
        aiPrompt: "Sweeping anime aerial shot emerging through sunlit white clouds to reveal the monumental floating castle of Aincrad, layered stone districts, arched skybridges, and towering 100-tier ivory spire.",
        motionVector: "Z+ forward push, gentle Y- descent, subtle wind sway on flags.",
      },
      {
        id: "s1-2",
        label: "Meeting on the Plaza",
        timeRange: "0:22 – 0:42",
        angle: "Eye-level two-shot over stone balustrade",
        lens: "35mm cinematic",
        movement: "Gentle lateral dolly left-to-right",
        composition: "Kirito left-center, Asuna right; towering spire framed softly between their silhouettes.",
        aiPrompt: `${KIRITO_TOKEN} turns slightly toward ${ASUNA_TOKEN} on a sunlit cobblestone plaza while distant guilds walk below; soft morning breeze lifts her long chestnut hair and his matte-black coat hem.`,
        motionVector: "X+ gentle arc track, subtle hair physics, breathing rhythm.",
      },
      {
        id: "s1-3",
        label: "Vow to the Summit",
        timeRange: "0:42 – 1:00",
        angle: "Low-angle hero medium close-up",
        lens: "50mm shallow DOF",
        movement: "Subtle upward tilt following their gaze to Floor 100",
        composition: "Faces lit softly in gold; distant tower peaks softly out of focus.",
        aiPrompt: "Emotional anime medium close-up of Kirito and Asuna side-by-side smiling with quiet determination as sunlight catches their eyes, tilting upward toward the gleaming sky spire.",
        motionVector: "Slow tilt-up, subtle push-in 3%, golden flare drift.",
      },
    ],
    dialogue: [
      {
        id: "d1-1",
        speaker: "narrator",
        speakerLabel: "Рассказчик",
        text: "Небо раскололось над облаками — и открылся Айнкрад: сто этажей стали, света и испытаний.",
        startOffset: 3,
        duration: 9,
        voiceStyle: "Calm awe-struck Russian cinematic narrator, slow theatrical pacing",
        emotion: "Величие",
        cameraCue: "Пролёт камеры над облаками",
      },
      {
        id: "d1-2",
        speaker: "kirito",
        speakerLabel: "Кирито",
        text: "Добро пожаловать в Айнкрад. Здесь каждый наш выбор имеет цену. Если мы хотим выжить, нам придётся стать сильнее.",
        startOffset: 24,
        duration: 14,
        voiceStyle: "Resolute young male hero speaking Russian, calm steady determination",
        emotion: "Решимость",
        cameraCue: "Средний план на площади",
      },
      {
        id: "d1-3",
        speaker: "asuna",
        speakerLabel: "Асуна",
        text: "Тогда давай поднимемся на самый последний этаж. Я хочу увидеть, что находится за пределами этого мира.",
        startOffset: 41,
        duration: 14,
        voiceStyle: "Warm brave young female knight speaking Russian, hopeful uplifting tone",
        emotion: "Надежда",
        cameraCue: "Наклон камеры к вершине башни",
      },
    ],
    rpgHighlights: ["Мир: Айнкрад", "100 этажей", "Уровень 1 · Старт"],
    accentHex: "#38BDF8",
    sfxEvents: [{ offset: 1, type: "chime" }, { offset: 22, type: "chime" }],
  },
  {
    id: 2,
    code: "02",
    titleRu: "Игровая экономика",
    titleEn: "Game Economy & Market",
    timeLabel: "1:00 – 2:00",
    startTime: 60,
    endTime: 120,
    duration: 60,
    renderMode: "canvas_market",
    imageAlt: "Торговая площадь Айнкрада с прилавками, кузнецами и игровым интерфейсом уровня 1 и золота",
    mood: "market",
    levelRange: "Уровень 1 · 500 зол.",
    locationRu: "Торговый квартал · Лавка кузнеца",
    summaryRu:
      "Демонстрация игрового интерфейса (Уровень 1, HP, MP, EXP, золото, инвентарь и характеристики). Кирито и Асуна обсуждают бюджет и торгуются за экипировку.",
    summaryEn:
      "Inside the bustling sunlit market street, translucent RPG windows show Level 1 stats and a tight 500-gold balance as Kirito and Asuna weigh gear upgrades against their dream of owning a home.",
    lightingNotes:
      "Warm late-morning sunlight diffusing through striped canvas market awnings, dappled bounce light off timber stalls, glowing amber forge highlights in the background.",
    styleGuide:
      "Crisp diegetic translucent interface glass rendered cleanly alongside painterly medieval market architecture. Rich foreground/midground depth separation with bustling silhouettes.",
    colorGradeNotes:
      "Warm amber-teal commerce palette: sunny honey awnings (#E09F3E), cool slate shadow alleys (#243240), bright crystalline blue highlights for menu glyphs and gold coins.",
    negativePrompt: GLOBAL_NEGATIVE_PROMPT + ", sterile sci-fi hallway, dark dungeon, empty stalls",
    masterPrompt: `${GLOBAL_STYLE_PREFIX}. Bustling medieval fantasy anime market street inside Aincrad filled with wooden merchant stalls, striped crimson-and-ochre canvas awnings, glowing blacksmith forge smoke, hanging brass lanterns, and trading players. Midground two-shot of ${KIRITO_TOKEN} and ${ASUNA_TOKEN} standing beside an open stall inspecting potions and steel weapons with floating translucent blue holographic trade sparkles nearby. 35mm tracking shot sliding gently past merchant displays, warm honey-and-slate color grading.`,
    platformModifiers: {
      universal: "Aspect 16:9 · 24fps · Smooth lateral steadicam tracking along market stalls.",
      runway: "[Camera: Pan right-to-left along awning shadows] Keep background crowds soft in motion blur while heroes remain sharp.",
      kling: "Expressive hand gestures, floating warm dust motes, gentle banner motion, cohesive daylight warmth.",
      sora: "Lively living MMORPG town atmosphere with blacksmith hammer sparks in deep background and clean foreground dialogue framing.",
    },
    swatches: [
      { role: "Awning Gold", name: "Honey Market", hex: "#E09F3E" },
      { role: "Forge Glow", name: "Amber Ember", hex: "#C85A27" },
      { role: "Alley Shadow", name: "Cool Slate", hex: "#22303D" },
      { role: "HUD Accent", name: "Crystal Sky", hex: "#38BDF8" },
    ],
    shots: [
      {
        id: "s2-1",
        label: "Status Window Open",
        timeRange: "1:00 – 1:18",
        angle: "Over-the-shoulder close-up",
        lens: "50mm",
        movement: "Slow rack-focus from coin pouch to floating interface",
        composition: "Translucent stat card balanced cleanly right of frame.",
        aiPrompt: "Close-up of Kirito opening a glowing virtual menu ring in a sunlit fantasy bazaar, golden coins glinting on a wooden counter.",
        motionVector: "Gentle push-in, subtle sparkle particle drift.",
      },
      {
        id: "s2-2",
        label: "Budget Debate",
        timeRange: "1:18 – 1:42",
        angle: "Alternating medium two-shot",
        lens: "40mm",
        movement: "Smooth lateral tracking shot across market stalls",
        composition: "Warm lanterns & blacksmith silhouettes frame both leads.",
        aiPrompt: `${ASUNA_TOKEN} and ${KIRITO_TOKEN} thoughtfully discussing prices at a fantasy merchant stall, gesturing toward potions and iron blades while players browse behind them.`,
        motionVector: "Slow X- lateral track, ambient lantern sway.",
      },
      {
        id: "s2-3",
        label: "Blacksmith Deal",
        timeRange: "1:42 – 2:00",
        angle: "Low-angle dynamic cut",
        lens: "28mm",
        movement: "Arc pan around gleaming blades and resource trade",
        composition: "Sparks rise from anvil behind glowing gold coin counter.",
        aiPrompt: "Anime blacksmith inspecting shining raw monster hides and placing a steel blade on a timber counter as golden sparks drift upward.",
        motionVector: "Slow orbital arc clockwise.",
      },
    ],
    dialogue: [
      {
        id: "d2-1",
        speaker: "asuna",
        speakerLabel: "Асуна",
        text: "Кирито, сколько у нас осталось золотых монет?",
        startOffset: 10,
        duration: 7,
        voiceStyle: "Curious thoughtful young female voice speaking Russian",
        emotion: "Забота",
        cameraCue: "Открытие окна инвентаря",
      },
      {
        id: "d2-2",
        speaker: "kirito",
        speakerLabel: "Кирито",
        text: "Всего 500 золотых. Нам нужно купить новое оружие, броню и лечебные зелья.",
        startOffset: 19,
        duration: 10,
        voiceStyle: "Pragmatic calm young male voice speaking Russian",
        emotion: "Расчёт",
        cameraCue: "План у лавки кузнеца",
      },
      {
        id: "d2-3",
        speaker: "asuna",
        speakerLabel: "Асуна",
        text: "Но если мы будем тратить всё золото, нам никогда не накопить на собственный дом.",
        startOffset: 31,
        duration: 11,
        voiceStyle: "Gentle wistful young female voice speaking Russian",
        emotion: "Мечта",
        cameraCue: "Мягкий акцент на глазах Асуны",
      },
      {
        id: "d2-4",
        speaker: "kirito",
        speakerLabel: "Кирито",
        text: "Тогда будем зарабатывать. Здесь деньги — это не просто цифры. Это возможность стать сильнее.",
        startOffset: 44,
        duration: 13,
        voiceStyle: "Confident reassuring young male voice speaking Russian",
        emotion: "Уверенность",
        cameraCue: "Панорама живого рынка",
      },
    ],
    rpgHighlights: ["HP 250 / 250", "MP 100 / 100", "Золото: 500 Col", "Торговля и кузня"],
    accentHex: "#E5A93C",
    sfxEvents: [{ offset: 2, type: "chime" }, { offset: 18, type: "coin" }, { offset: 48, type: "coin" }],
  },
  {
    id: 3,
    code: "03",
    titleRu: "Первая охота",
    titleEn: "First Hunt in the Forest",
    timeLabel: "2:00 – 3:00",
    startTime: 120,
    endTime: 180,
    duration: 60,
    renderMode: "canvas_forest",
    imageAlt: "Динамичное сражение в изумрудном лесу с волками, гоблинами и пауками",
    mood: "hunt",
    levelRange: "Уровень 1 → 10",
    locationRu: "Шепчущий лес · Этаж 1",
    summaryRu:
      "Кирито и Асуна выходят в лес на охоту: сражения с волками, гоблинами и гигантскими пауками приносят опыт и монеты. Уровень растёт от 1 до 10.",
    summaryEn:
      "Energetic kinetic forest skirmishes pit the duo against shadow wolves, goblin raiders, and a towering forest spider as glowing cyan and rose-gold blade arcs drive them rapidly from Level 1 to Level 10.",
    lightingNotes:
      "Piercing emerald canopy god rays cutting across deep moss shadows, brief cyan and rose-gold blade emission flashes illuminating bark textures on every hit.",
    styleGuide:
      "Kinetic sakuga action framing: snappy smear frames on weapon swings, multi-plane tree trunk parallax streaking horizontally, crisp particle bursts when enemies dissolve into digital shards.",
    colorGradeNotes:
      "Vibrant emerald-and-steel adventure grade: luminous fern greens (#3D9970), cool forest teal shadows (#0D2421), high-energy electric cyan (#38BDF8) and rose-gold (#FB7185) slash ribbons.",
    negativePrompt: GLOBAL_NEGATIVE_PROMPT + ", static stiff poses, blurry dark mud, gore blood splatters",
    masterPrompt: `${GLOBAL_STYLE_PREFIX}. High-speed kinetic anime combat scene inside a sunlit emerald ancient pine forest with dramatic diagonal god rays. ${KIRITO_TOKEN} slashes through leaping dark shadow wolves with a glowing cyan blade arc while ${ASUNA_TOKEN} darts between mossy trunks delivering blinding rose-gold rapier thrusts against nimble goblin scouts and a massive silhouetted forest spider. Dynamic handheld tracking camera, speed lines, flying leaves and translucent pixel shatter sparks.`,
    platformModifiers: {
      universal: "Aspect 16:9 · 24fps · Kinetic tracking camera with snappy motion-blur swings.",
      runway: "[Camera: Fast horizontal whip-pan + slight shake on impact] Crisp anime slash arcs and leaf debris.",
      kling: "High energy action choreography, rapid lunge timing, vibrant glowing particle bursts, clean cel linework.",
      sora: "Multi-beat sakuga forest battle transitioning from shadow wolves to goblin ambushes to giant spider ambush with rising light shafts.",
    },
    swatches: [
      { role: "Canopy Light", name: "Sunlit Emerald", hex: "#4CAF6E" },
      { role: "Deep Woods", name: "Pine Shadow", hex: "#0D2621" },
      { role: "Kirito Arc", name: "Steel Cyan", hex: "#38BDF8" },
      { role: "Asuna Arc", name: "Rose Flash", hex: "#FB7185" },
    ],
    shots: [
      {
        id: "s3-1",
        label: "Wolf Pack Ambush",
        timeRange: "2:00 – 2:20",
        angle: "Low-angle dynamic action",
        lens: "24mm wide",
        movement: "Rapid sideways tracking pan across tree trunks",
        composition: "Diagonal leap line from wolves meets Kirito's horizontal parry.",
        aiPrompt: `${KIRITO_TOKEN} deflects two leaping shadowy forest wolves with glowing cyan sword sparks beneath towering sunlit pines.`,
        motionVector: "Fast X+ track, brief impact freeze-frame.",
      },
      {
        id: "s3-2",
        label: "Goblin Raid & Rapier Combo",
        timeRange: "2:20 – 2:40",
        angle: "Dutch-angle mid-air tracking",
        lens: "35mm",
        movement: "Whip-pan following Asuna's thrust trail",
        composition: "Spiral rose-gold light streak cuts cleanly across center.",
        aiPrompt: `${ASUNA_TOKEN} dashes gracefully across mossy stones executing a dazzling silver-and-rose-gold rapier combo against goblin raiders shattering into glowing blue polygons.`,
        motionVector: "Whip-pan left-to-right, speed lines.",
      },
      {
        id: "s3-3",
        label: "Giant Spider Finish",
        timeRange: "2:40 – 3:00",
        angle: "Wide rising crane",
        lens: "28mm",
        movement: "Arc zoom out capturing twin synchronized slash",
        composition: "Explosive XP crystal shimmer fills the canopy clearing.",
        aiPrompt: "Twin anime heroes leap back-to-back in a forest clearing finishing a giant shadowy spider with synchronized cyan and rose blade arcs as golden light shards burst outward.",
        motionVector: "Arc zoom out, rising ember swirl.",
      },
    ],
    dialogue: [
      {
        id: "d3-1",
        speaker: "kirito",
        speakerLabel: "Кирито",
        text: "Каждый монстр приближает нас к следующему уровню.",
        startOffset: 16,
        duration: 8,
        voiceStyle: "Energetic focused young male voice speaking Russian mid-battle",
        emotion: "Азарт",
        cameraCue: "Серия ударов по волкам",
      },
      {
        id: "d3-2",
        speaker: "asuna",
        speakerLabel: "Асуна",
        text: "Только не забывай, что я тоже хочу получать опыт!",
        startOffset: 30,
        duration: 9,
        voiceStyle: "Playful determined young female voice speaking Russian with slight smile",
        emotion: "Радость и соперничество",
        cameraCue: "Рывок рапирой сквозь листву",
      },
      {
        id: "d3-3",
        speaker: "narrator",
        speakerLabel: "Система",
        text: "Волки, гоблины и гигантские пауки повержены. Уровень героев стремительно вырос с первого до десятого.",
        startOffset: 43,
        duration: 13,
        voiceStyle: "Crisp energetic Russian narrator",
        emotion: "Прогресс",
        cameraCue: "Световые частицы опыта",
      },
    ],
    rpgHighlights: ["Ур. 1 → 3 → 5 → 8 → 10", "Опыт и монеты", "Волки · Гоблины · Пауки"],
    accentHex: "#34D399",
    sfxEvents: [
      { offset: 4, type: "slash" },
      { offset: 12, type: "levelup" },
      { offset: 21, type: "slash" },
      { offset: 29, type: "levelup" },
      { offset: 38, type: "slash" },
      { offset: 45, type: "impact" },
      { offset: 51, type: "levelup" },
    ],
  },
  {
    id: 4,
    code: "04",
    titleRu: "Первое подземелье",
    titleEn: "First Dungeon & Boss Raid",
    timeLabel: "3:00 – 4:30",
    startTime: 180,
    endTime: 270,
    duration: 90,
    renderMode: "image",
    imageUrl: "/src/assets/images/scene4_dungeon_boss_1798129435794.jpg",
    imageAlt: "Битва Кирито и Асуны с огромным бронированным боссом подземелья",
    mood: "boss",
    levelRange: "Уровень 10 · Босс-рейд",
    locationRu: "Древнее подземелье · Зал Стража",
    summaryRu:
      "Ловушки, сундуки, редкие ресурсы и финальная битва с колоссальным боссом. Кирито отвлекает удар, Асуна наносит решающий выпад. Награда: легендарный меч, редкая броня, 10 000 золотых и кристалл опыта.",
    summaryEn:
      "A high-stakes gothic boss raid illuminated by amber braziers and cyan ceiling shafts. Kirito parries the crimson giant's greatsword while Asuna lands the decisive aerial thrust, unlocking a treasure chest of legendary loot.",
    lightingNotes:
      "Dramatic high-contrast chiaroscuro: flickering warm amber brazier fire from floor level colliding with piercing cool cyan shaft light from vaulted ceiling breach.",
    styleGuide:
      "Theatrical boss-fight peak: sharp Dutch-angle framing, floating stone rubble, electric spark cross-lighting on wet stone flags, and crisp luminous blade trails contrasting against heavy dark armor.",
    colorGradeNotes:
      "Classic blockbuster teal-and-amber anime climax grade: deep midnight gothic slate (#0F1B24), blazing torch amber (#F59E0B), crimson boss plates (#991B1B), cyan/rose weapon spikes.",
    negativePrompt: GLOBAL_NEGATIVE_PROMPT + ", flat daylight, goofy smiling boss, stiff standing poses",
    masterPrompt: `${GLOBAL_STYLE_PREFIX}. Dramatic dutch-angle cinematic action frame inside a colossal gothic ancient stone dungeon boss hall lit by flickering amber braziers and cool cyan light shafts from vaulted ruins. ${KIRITO_TOKEN} clashes head-on deflecting a gigantic crimson-armored horned dungeon boss wielding an enormous iron blade while dual cyan sparks explode across cracked stone tiles. Simultaneously from left midair, ${ASUNA_TOKEN} lunges diagonally in a blinding silver-and-rose-gold rapier thrust aimed straight at the boss chest core. High-contrast teal-and-amber color grading, flying embers and stone debris.`,
    platformModifiers: {
      universal: "Aspect 16:9 · 24fps · Dramatic slow-motion parry bursting into rapid strike impact.",
      runway: "[Camera: Dutch tilt push-in + impact micro-shake] Heavy flying sparks and billowing coat physics.",
      kling: "Extreme combat choreography, glowing dual sword trails, flying stone rubble, dramatic anime hit-flash.",
      sora: "Two-phase cinematic raid shot: sweeping parry shockwave followed by Asuna's aerial lunge through floating torch embers.",
    },
    swatches: [
      { role: "Vault Shadow", name: "Gothic Teal", hex: "#0E202B" },
      { role: "Boss Armor", name: "Crimson Iron", hex: "#8B1D24" },
      { role: "Brazier Fire", name: "Torch Amber", hex: "#F59E0B" },
      { role: "Core Clash", name: "Azure Flash", hex: "#38BDF8" },
    ],
    shots: [
      {
        id: "s4-1",
        label: "Dungeon Traps & Entry",
        timeRange: "3:00 – 3:25",
        angle: "Low-angle tracking dolly",
        lens: "24mm",
        movement: "Slow ominous push through heavy stone archway",
        composition: "Torch rows converge directly toward towering boss silhouette.",
        aiPrompt: "Kirito and Asuna step cautiously past ancient stone dungeon traps and glowing floor runes into a cavernous vaulted boss hall lit by towering braziers.",
        motionVector: "Z+ slow push, flickering torchlight.",
      },
      {
        id: "s4-2",
        label: "Parry & Decisive Thrust",
        timeRange: "3:25 – 4:02",
        angle: "Extreme Dutch-angle battle keyframe",
        lens: "28mm wide",
        movement: "Dynamic orbital arc + impact micro-shake",
        composition: "X-shaped collision vector linking Asuna's lunge, boss core, and Kirito's parry.",
        aiPrompt: `${KIRITO_TOKEN} holds back a colossal crimson horned boss's heavy blade while ${ASUNA_TOKEN} rockets diagonally through the air with a blazing rose-gold rapier thrust straight at the glowing weak point.`,
        motionVector: "Clockwise dynamic arc + crisp hitstop.",
      },
      {
        id: "s4-3",
        label: "Legendary Loot Chest",
        timeRange: "4:02 – 4:30",
        angle: "Elevated three-quarter reveal",
        lens: "35mm",
        movement: "Gentle pull-back as golden chest beam rises",
        composition: "Shining treasure aura bathes both weary heroes.",
        aiPrompt: "After defeating the dungeon boss, an ornate gilded treasure chest opens in a beam of golden light revealing a legendary sword, rare armor glow, gold coins, and a radiant crystal.",
        motionVector: "Slow vertical tilt up with drifting gold dust.",
      },
    ],
    dialogue: [
      {
        id: "d4-1",
        speaker: "kirito",
        speakerLabel: "Кирито",
        text: "Осторожно, ловушки! Держись рядом — впереди зал главного стража.",
        startOffset: 8,
        duration: 9,
        voiceStyle: "Tense alert young male voice speaking Russian",
        emotion: "Напряжение",
        cameraCue: "Вход в древний зал",
      },
      {
        id: "d4-2",
        speaker: "asuna",
        speakerLabel: "Асуна",
        text: "Он огромный… Кирито, я готова! Дай мне одно мгновение!",
        startOffset: 28,
        duration: 10,
        voiceStyle: "Focused breathless young female voice speaking Russian",
        emotion: "Отвага",
        cameraCue: "Появление босса",
      },
      {
        id: "d4-3",
        speaker: "kirito",
        speakerLabel: "Кирито",
        text: "Сейчас! Я беру удар на себя — Асуна, бей прямо в ядро!",
        startOffset: 44,
        duration: 10,
        voiceStyle: "Intense heroic shouting Russian voice",
        emotion: "Кульминация",
        cameraCue: "Столкновение клинков",
      },
      {
        id: "d4-4",
        speaker: "system",
        speakerLabel: "Система",
        text: "Босс подземелья повержен. Получен сундук наград: легендарный меч, редкая броня, десять тысяч золотых монет и редкий кристалл опыта.",
        startOffset: 63,
        duration: 16,
        voiceStyle: "Authoritative triumphant system announcement in Russian",
        emotion: "Триумф",
        cameraCue: "Сияние сундука с наградами",
      },
    ],
    rpgHighlights: ["Легендарный меч", "Редкая броня", "10 000 золотых", "Кристалл опыта"],
    accentHex: "#F59E0B",
    sfxEvents: [
      { offset: 4, type: "thunder" },
      { offset: 24, type: "impact" },
      { offset: 38, type: "slash" },
      { offset: 46, type: "impact" },
      { offset: 53, type: "slash" },
      { offset: 60, type: "chest" },
      { offset: 66, type: "levelup" },
    ],
  },
  {
    id: 5,
    code: "05",
    titleRu: "Путь к 100 уровню",
    titleEn: "Road to Level 100",
    timeLabel: "4:30 – 6:00",
    startTime: 270,
    endTime: 360,
    duration: 90,
    renderMode: "canvas_montage",
    imageAlt: "Динамичный монтаж сражений на разных этажах Айнкрада и прокачка до 100 уровня",
    mood: "montage",
    levelRange: "Уровень 10 → 100",
    locationRu: "Этажи 15 – 99 · Сквозной монтаж",
    summaryRu:
      "Красивый динамичный монтаж путешествия героев через разные этажи Айнкрада: ледяные пики, каньоны, вулканы и небесные мосты. Прокачка: 10 → 20 → 35 → 50 → 70 → 85 → 99 → 100.",
    summaryEn:
      "A rhythmic high-energy montage sweeping across seven drastically distinct biomes of Aincrad—from crimson canyons to glacial citadels—with diagonal slash wipes driving the heroes from Level 10 straight to Level 100.",
    lightingNotes:
      "Rapid alternating color keys per floor beat: blazing volcanic orange, crystalline glacial cyan, twilight sakura violet, golden zenith sunrise.",
    styleGuide:
      "Rhythmic theatrical anime OP/montage pacing: diagonal blade-wipe transitions, rising silhouette energy rings, speed-line velocity bursts, zero static holds.",
    colorGradeNotes:
      "Each floor chapter shifts its primary wash cleanly across the spectrum before uniting in radiant champagne gold (#F6D365) at Level 100.",
    negativePrompt: GLOBAL_NEGATIVE_PROMPT + ", repetitive static background, drab flat gray",
    masterPrompt: `${GLOBAL_STYLE_PREFIX}. Sweeping high-energy anime montage showcasing ${KIRITO_TOKEN} and ${ASUNA_TOKEN} conquering diverse floors of Aincrad: dashing across glacial ice bridges, battling towering guardians inside crimson volcanic citadels, sprinting through twilight bamboo forests, and standing triumphant atop a golden sky gate at dawn. Diagonal luminous slash wipes transition seamlessly between environments, radiant golden level-up shockwaves spiraling outward.`,
    platformModifiers: {
      universal: "Aspect 16:9 · 24fps · Fast rhythmic biome wipes on musical downbeats.",
      runway: "[Camera: Rapid forward dolly match-cut across changing horizons] Heroes remain center-locked during background morphs.",
      kling: "Dynamic flowing capes, shimmering armor gleams, sweeping parallax skies, explosive golden aura rings.",
      sora: "Seamless match-cut progression across 4 distinct fantasy biomes following Kirito and Asuna advancing forward toward the horizon.",
    },
    swatches: [
      { role: "Glacier Floor", name: "Frost Sapphire", hex: "#38BDF8" },
      { role: "Volcano Floor", name: "Magma Amber", hex: "#EA580C" },
      { role: "Twilight Grove", name: "Dusk Violet", hex: "#818CF8" },
      { role: "Lv 100 Zenith", name: "Sovereign Gold", hex: "#FBBF24" },
    ],
    shots: [
      {
        id: "s5-1",
        label: "Canyon & Glacier Run",
        timeRange: "4:30 – 5:00",
        angle: "Low-angle tracking silhouette",
        lens: "24mm",
        movement: "Match-cut forward sprint across changing skies",
        composition: "Diagonal horizons snap from crimson canyon to blue ice ridge.",
        aiPrompt: "Twin anime heroes sprint side-by-side cutting across crimson canyon cliffs transitioning via sword flash into sweeping glacial mountain peaks.",
        motionVector: "Continuous Z+ momentum push.",
      },
      {
        id: "s5-2",
        label: "Volcanic & Sky Ruin Bosses",
        timeRange: "5:00 – 5:35",
        angle: "Rapid arc cuts",
        lens: "35mm",
        movement: "Spinning orbit through embers and lightning",
        composition: "Radial energy bursts frame escalating level milestones.",
        aiPrompt: "Fast theatrical anime battle montage: luminous cyan and rose-gold blade arcs flashing across volcanic lava caverns and floating marble sky ruins.",
        motionVector: "Dynamic 360° whip arcs.",
      },
      {
        id: "s5-3",
        label: "Level 100 Horizon",
        timeRange: "5:35 – 6:00",
        angle: "Wide heroic pull-back",
        lens: "24mm",
        movement: "Slow crane rise revealing golden dawn sea",
        composition: "Twin silhouettes bathed in Level 100 light crest.",
        aiPrompt: "Kirito and Asuna stand together overlooking an endless golden cloud ocean as radiant level-up rings shimmer gently outward.",
        motionVector: "Slow graceful rise Y+.",
      },
    ],
    dialogue: [
      {
        id: "d5-1",
        speaker: "narrator",
        speakerLabel: "Рассказчик",
        text: "Этаж за этажом. Ледяные вершины, каньоны огня, небесные руины — их клинки звучали в унисон.",
        startOffset: 10,
        duration: 14,
        voiceStyle: "Inspiring dynamic Russian narrator",
        emotion: "Восхождение",
        cameraCue: "Смена биомов под ритм музыки",
      },
      {
        id: "d5-2",
        speaker: "kirito",
        speakerLabel: "Кирито",
        text: "Мы начинали практически с нуля. Посмотри, как далеко мы зашли.",
        startOffset: 44,
        duration: 11,
        voiceStyle: "Warm proud reflective young male voice speaking Russian",
        emotion: "Гордость",
        cameraCue: "Замедление на отметке 99 → 100",
      },
      {
        id: "d5-3",
        speaker: "asuna",
        speakerLabel: "Асуна",
        text: "Самое главное — мы прошли этот путь вместе.",
        startOffset: 58,
        duration: 10,
        voiceStyle: "Deeply affectionate warm young female voice speaking Russian",
        emotion: "Единство",
        cameraCue: "Золотой рассвет 100-го уровня",
      },
    ],
    rpgHighlights: ["Ур. 10 → 20 → 35 → 50", "→ 70 → 85 → 99 → 100", "Максимальная экипировка"],
    accentHex: "#A78BFA",
    sfxEvents: [
      { offset: 8, type: "levelup" },
      { offset: 18, type: "slash" },
      { offset: 26, type: "levelup" },
      { offset: 36, type: "slash" },
      { offset: 48, type: "levelup" },
      { offset: 72, type: "chime" },
      { offset: 78, type: "levelup" },
    ],
  },
  {
    id: 6,
    code: "06",
    titleRu: "Двадцать второй этаж",
    titleEn: "The Twenty-Second Floor",
    timeLabel: "6:00 – 7:30",
    startTime: 360,
    endTime: 450,
    duration: 90,
    renderMode: "image",
    imageUrl: "/src/assets/images/scene6_floor22_lakehouse_1798129434875.jpg",
    imageAlt: "Уютный деревянный дом Кирито и Асуны возле спокойного озера на 22-м этаже",
    mood: "pastoral",
    levelRange: "Уровень 100 · Мир",
    locationRu: "Айнкрад · Этаж 22 · Озерный дом",
    summaryRu:
      "Живописный лес, прозрачное озеро, солнечные лучи и уютный деревянный дом в цветах. Кирито и Асуна впервые останавливаются и смотрят на жизнь, о которой мечтали.",
    summaryEn:
      "A breathtaking breath of stillness after ninety floors of battle. Warm afternoon light filters through emerald canopy onto a turquoise mountain lake and their handcrafted timber cabin surrounded by wildflowers.",
    lightingNotes:
      "Soft dappled golden-hour-adjacent afternoon light (32° elevation), creamy haze over distant peaks, warm glowing interior hearth lamps flickering through wooden windows.",
    styleGuide:
      "Pastoral healing cinema aesthetic: painterly gouache-style foliage textures, mirror-like turquoise water ripples, drifting luminous pollen motes, relaxed unarmored posture.",
    colorGradeNotes:
      "Lush natural Kodachrome-inspired anime grade: fresh meadow greens (#6FB04E), glassy turquoise water (#2BA5B5), warm honey pine wood (#A87643), soft ivory cloud tops.",
    negativePrompt: GLOBAL_NEGATIVE_PROMPT + ", combat weapons drawn, storm clouds, dark dungeon, city crowd",
    masterPrompt: `${GLOBAL_STYLE_PREFIX}. Serene pastoral afternoon establishing shot beside a crystal-clear turquoise mountain lake surrounded by lush emerald pine woods, wildflowers, wooden pier, and soft rolling hills. Right along the shore stands a cozy handcrafted two-story timber log cabin with glowing amber windows and chimney smoke. Along the flower-lined wooden path stand ${KIRITO_TOKEN} and ${ASUNA_TOKEN} close together in peaceful affection overlooking the shimmering lake. Gentle god rays, floating pollen motes, painterly watercolor-meets-anime skies.`,
    platformModifiers: {
      universal: "Aspect 16:9 · 24fps · Ultra-smooth slow lateral glide with drifting pollen motes.",
      runway: "[Camera: Gentle slow push-in, speed 1/10] Subtle rippling water reflections and softly swaying wildflowers.",
      kling: "Peaceful ambient wind across hair and foliage, chimney smoke rising slowly, serene natural light.",
      sora: "Long poetic resting shot establishing emotional sanctuary—sunlight shifts delicately across the lake surface and timber cabin porch.",
    },
    swatches: [
      { role: "Lake Glass", name: "Alpine Turquoise", hex: "#2FA8B5" },
      { role: "Forest Leaf", name: "Sunlit Meadow", hex: "#76B64E" },
      { role: "Cabin Timber", name: "Warm Cedar", hex: "#9E6D3B" },
      { role: "Window Lamp", name: "Hearth Amber", hex: "#F4C25B" },
    ],
    shots: [
      {
        id: "s6-1",
        label: "Forest Canopy Drift",
        timeRange: "6:00 – 6:30",
        angle: "Wide landscape glide",
        lens: "35mm",
        movement: "Slow floating track emerging from trees toward lake",
        composition: "Sunbeams open up revealing the wooden cabin and flower garden.",
        aiPrompt: "Sunlight beams through towering green pine trees parting onto a tranquil turquoise alpine lake and cozy wooden cabin nestled among wildflowers.",
        motionVector: "Gentle X- drift, swaying leaves.",
      },
      {
        id: "s6-2",
        label: "By the Timber Cabin",
        timeRange: "6:30 – 7:05",
        angle: "Medium wide romantic frame",
        lens: "50mm",
        movement: "Soft creeping push-in toward couple on walkway",
        composition: "Warm house windows balance cool lake expanse across golden ratio.",
        aiPrompt: `${KIRITO_TOKEN} and ${ASUNA_TOKEN} standing gently side by side outside their timber lake house, smiling softly toward the sparkling turquoise water as dandelion motes drift around them.`,
        motionVector: "Subtle Z+ push 4%, water shimmer.",
      },
      {
        id: "s6-3",
        label: "Quiet Longing Glance",
        timeRange: "7:05 – 7:30",
        angle: "Intimate over-the-shoulder",
        lens: "85mm shallow DOF",
        movement: "Hold gently as sunlight shifts warmer toward evening",
        composition: "Kirito glances quietly toward Asuna while lake reflects amber sky.",
        aiPrompt: "Soft anime close-up of Kirito looking thoughtfully at Asuna beside a sunlit wooden pier, warm golden breeze gently brushing her chestnut hair.",
        motionVector: "Almost static poetic breath.",
      },
    ],
    dialogue: [
      {
        id: "d6-1",
        speaker: "kirito",
        speakerLabel: "Кирито",
        text: "Асуна, помнишь, как мы мечтали о собственном доме?",
        startOffset: 16,
        duration: 10,
        voiceStyle: "Soft tender relaxed young male voice speaking Russian",
        emotion: "Тепло",
        cameraCue: "Плавное приближение к дому",
      },
      {
        id: "d6-2",
        speaker: "asuna",
        speakerLabel: "Асуна",
        text: "Конечно. Я думала, что мы никогда сюда не доберёмся.",
        startOffset: 34,
        duration: 11,
        voiceStyle: "Gentle nostalgic happy young female voice speaking Russian",
        emotion: "Нежность",
        cameraCue: "Блики солнца на озере",
      },
      {
        id: "d6-3",
        speaker: "kirito",
        speakerLabel: "Кирито",
        text: "Теперь у нас есть всё, о чём мы мечтали. Но мне кажется, чего-то всё ещё не хватает.",
        startOffset: 54,
        duration: 15,
        voiceStyle: "Thoughtful sincere young male voice speaking Russian, soft pause before final words",
        emotion: "Интрига чувств",
        cameraCue: "Медленный наезд перед закатом",
      },
    ],
    rpgHighlights: ["Этаж 22 · Тихий лес", "Собственный дом", "Золотой покой"],
    accentHex: "#2DD4BF",
    sfxEvents: [{ offset: 4, type: "chime" }],
  },
  {
    id: 7,
    code: "07",
    titleRu: "Предложение",
    titleEn: "The Sunset Proposal",
    timeLabel: "7:30 – 8:30",
    startTime: 450,
    endTime: 510,
    duration: 60,
    renderMode: "image",
    imageUrl: "/src/assets/images/scene7_sunset_proposal_1798129436407.jpg",
    imageAlt: "Кирито делает предложение Асуне на закате у горного озера с кольцом в шкатулке",
    mood: "proposal",
    levelRange: "Уникальный предмет",
    locationRu: "Этаж 22 · Пристань на закате",
    summaryRu:
      "Вечер. Закат над озером. Кирито достаёт редкое кольцо из инвентаря и просит Асуну выйти за него замуж. На глазах Асуны появляются слёзы радости.",
    summaryEn:
      "Deep twilight washes over the wooden pier in violet and burning gold. Kirito kneels with a luminous sapphire ring from his inventory while Asuna clasps her hands to her heart through shimmering tears of joy.",
    lightingNotes:
      "Warm glowing amber horizon backlighting directly between both silhouettes creating glowing golden rim highlights on chestnut hair strands and glistening teardrops.",
    styleGuide:
      "Peak emotional intimacy: delicate soft bloom on the open ring box, refined micro-expression animation on Asuna's eyes and trembling smile, ultra-shallow depth of field across distant mountains.",
    colorGradeNotes:
      "Romantic amber-violet sunset grade: molten horizon gold (#FFAC4C), dusk rose midtones (#C56A78), velvety twilight indigo shadows (#2A2140), crisp sapphire jewel glint (#7DD3FC).",
    negativePrompt: GLOBAL_NEGATIVE_PROMPT + ", harsh midday sun, comedic exaggerated crying, armor fighting",
    masterPrompt: `${GLOBAL_STYLE_PREFIX}. Deeply emotional intimate anime medium close-up at twilight sunset along a quiet wooden pier overlooking a mirror-still alpine lake framed by silhouette pine ridges. On the left, ${KIRITO_TOKEN} kneels earnestly on one knee holding open a dark velvet ring box revealing a glowing sapphire-and-silver ring. On the right, ${ASUNA_TOKEN} presses both hands gently over her heart, her hazel-amber eyes wide and glistening with delicate tears of joy. Amber-rose-violet sunset color grading, glowing rim light, drifting twilight bokeh motes.`,
    platformModifiers: {
      universal: "Aspect 16:9 · 24fps · Ultra-gentle slow push-in toward ring & expressions.",
      runway: "[Camera: Subtle dolly in + shallow DOF focus hold] Sparkling tear glint and soft twilight breeze.",
      kling: "Delicate emotional facial animation, slight natural blush, subtle shimmer inside open sapphire ring box.",
      sora: "Tender unbroken theatrical confession frame as warm sunset ripples shimmer beneath the pier and tiny amber motes drift upward.",
    },
    swatches: [
      { role: "Horizon Core", name: "Sunset Amber", hex: "#F7A64B" },
      { role: "Twilight Sky", name: "Dusk Violet", hex: "#4E3A6E" },
      { role: "Water Rose", name: "Warm Rose", hex: "#C8707D" },
      { role: "Ring Gem", name: "Starlight Sapphire", hex: "#8CE0FF" },
    ],
    shots: [
      {
        id: "s7-1",
        label: "Ring Box Reveal",
        timeRange: "7:30 – 7:48",
        angle: "Extreme close-up insert",
        lens: "85mm macro DOF",
        movement: "Slow reveal tilt from wooden pier up to glowing ring",
        composition: "Sapphire ring centered cleanly against amber sunset bokeh.",
        aiPrompt: "Close-up of Kirito's gloved hands opening a dark velvet box revealing a delicate luminous silver-and-sapphire ring reflecting amber sunset light.",
        motionVector: "Tiny upward tilt, jewel glint bloom.",
      },
      {
        id: "s7-2",
        label: "The Question",
        timeRange: "7:48 – 8:10",
        angle: "Medium two-shot silhouette profile",
        lens: "50mm",
        movement: "Slow creeping push-in",
        composition: "Golden sun rests on horizon exactly bridging the space between them.",
        aiPrompt: `${KIRITO_TOKEN} kneeling earnestly on a sunset wooden pier offering an open ring box to ${ASUNA_TOKEN}, backlit by glowing amber clouds reflected across calm lake ripples.`,
        motionVector: "Slow Z+ push 5%, drifting amber sparks.",
      },
      {
        id: "s7-3",
        label: "Tears of Joy",
        timeRange: "8:10 – 8:30",
        angle: "Tight emotional close-up",
        lens: "85mm shallow DOF",
        movement: "Hold gently with slight soft upward breath",
        composition: "Highlight teardrop catches warm gold rim light on Asuna's cheek.",
        aiPrompt: `Emotional anime close-up of ${ASUNA_TOKEN} smiling through shimmering tears of pure joy at golden twilight, hands pressed lightly against her heart.`,
        motionVector: "Delicate tear fall, hair sway.",
      },
    ],
    dialogue: [
      {
        id: "d7-1",
        speaker: "kirito",
        speakerLabel: "Кирито",
        text: "Асуна, мы вместе прошли сотни испытаний. Мы побеждали монстров, теряли друзей, становились сильнее. Но я понял одну вещь: все эти уровни ничего не значат без тебя. Ты выйдешь за меня замуж?",
        startOffset: 6,
        duration: 28,
        voiceStyle: "Deeply emotional trembling sincere young male voice speaking Russian",
        emotion: "Признание",
        cameraCue: "Медленный наезд на кольцо и глаза",
      },
      {
        id: "d7-2",
        speaker: "asuna",
        speakerLabel: "Асуна",
        text: "Да, Кирито. Я хочу быть с тобой не только в этой игре.",
        startOffset: 38,
        duration: 14,
        voiceStyle: "Tearful radiant joyful young female voice speaking Russian",
        emotion: "Слёзы счастья",
        cameraCue: "Золотая слеза в свете заката",
      },
    ],
    rpgHighlights: ["Кольцо вечной связи", "Редкость: Уникальная", "Слёзы счастья"],
    accentHex: "#FB7185",
    sfxEvents: [{ offset: 4, type: "ring" }, { offset: 36, type: "chime" }],
  },
  {
    id: 8,
    code: "08",
    titleRu: "Свадьба",
    titleEn: "The Wedding Ceremony",
    timeLabel: "8:30 – 9:30",
    startTime: 510,
    endTime: 570,
    duration: 60,
    renderMode: "image",
    imageUrl: "/src/assets/images/scene8_wedding_ceremony_1798129438144.jpg",
    imageAlt: "Свадебная церемония Кирито в чёрном костюме и Асуны в белом платье среди цветов и свечей",
    mood: "wedding",
    levelRange: "Союз сердец",
    locationRu: "Хрустальный собор · Небесные облака",
    summaryRu:
      "Торжественная свадебная церемония: Асуна в белом платье, Кирито в элегантном чёрном костюме, друзья аплодируют среди цветов, свечей и лепестков. Система регистрирует брак.",
    summaryEn:
      "Inside a soaring sunlit glass-and-marble floating chapel, Kirito in a tailored black suit and Asuna in a flowing white bridal gown exchange glowing rings under cascading blossoms and applauding friends.",
    lightingNotes:
      "Radiant diffused skylight streaming symmetrically through stained-glass clerestory windows, reinforced by warm glowing beeswax taper candles lining the floral aisle.",
    styleGuide:
      "Symmetrical fairytale elegance: delicate lace transparency on Asuna's cathedral veil, floating petal parallax across foreground/midground, luminous soft-glow highlights without blowing out white silk.",
    colorGradeNotes:
      "Luminous champagne-ivory wedding grade: pure silk cream (#F9F6EE), soft sunlit sky blue (#93C5FD), warm chandelier gold (#E8C16E), delicate blush blossom accents (#F9C8D3).",
    negativePrompt: GLOBAL_NEGATIVE_PROMPT + ", dark stormy shadows, combat swords, messy crowd blocking couple",
    masterPrompt: `${GLOBAL_STYLE_PREFIX}. Symmetrical wide theatrical anime shot inside an ethereal glass-and-marble floating fantasy chapel glowing with soaring skylight beams, golden chandeliers, taper candles, cascading white roses, and drifting sakura petals. Centered at the flower-adorned altar exchanging glowing wedding rings stand Kirito (same messy jet-black hair, warm dark eyes, now wearing a tailored black formal wedding suit with white shirt and silver cravat) and Asuna (same silky chestnut-brown hair with delicate white floral pins, radiant hazel-amber eyes, wearing a flowing white silk lace bridal gown with sheer cathedral veil). Friends applaud softly in sunlit pews.`,
    platformModifiers: {
      universal: "Aspect 16:9 · 24fps · Slow graceful symmetrical push-in through drifting petals.",
      runway: "[Camera: Symmetrical slow dolly toward altar] Soft glowing sunlight rays and fluttering silk veil.",
      kling: "Delicate blossom snowfall, warm candle flicker, joyful applause animation from friends in pews.",
      sora: "Radiant sweeping anime wedding climax with stained glass god rays shifting across white marble floors as rings touch.",
    },
    swatches: [
      { role: "Bridal Silk", name: "Pure Ivory", hex: "#F7F3EA" },
      { role: "Chandelier", name: "Champagne Gold", hex: "#E5BE6D" },
      { role: "Glass Sky", name: "Celestial Blue", hex: "#8FC3F5" },
      { role: "Petals", name: "Blossom Rose", hex: "#F5C2CF" },
    ],
    shots: [
      {
        id: "s8-1",
        label: "Chapel Symmetry",
        timeRange: "8:30 – 8:48",
        angle: "Symmetrical wide altar shot",
        lens: "24mm",
        movement: "Slow majestic glide down candlelit aisle",
        composition: "Pillars and arches frame both heroes inside bright stained glass halo.",
        aiPrompt: "Grand symmetrical anime fantasy chapel filled with white roses, warm glowing candles, drifting petals, and cheering friends framing Kirito and Asuna at the altar.",
        motionVector: "Straight Z+ cathedral glide.",
      },
      {
        id: "s8-2",
        label: "Exchanging Rings",
        timeRange: "8:48 – 9:10",
        angle: "Medium close-up hands & eyes",
        lens: "50mm",
        movement: "Subtle arc push-in as light blooms from ring",
        composition: "Soft veil billows gently framing their smiling faces.",
        aiPrompt: "Kirito in black formal suit gently slips a glowing wedding ring onto Asuna's hand as she smiles brightly in her white silk lace gown under shimmering petals.",
        motionVector: "Soft upward arc, bloom pulse.",
      },
      {
        id: "s8-3",
        label: "System Marriage Banner",
        timeRange: "9:10 – 9:30",
        angle: "Wide celebratory rise",
        lens: "35mm",
        movement: "Crane lift as blossom shower intensifies",
        composition: "Golden notification banner floats cleanly overhead.",
        aiPrompt: "Friends leap cheering and applauding in warm sunlit chapel pews while thousands of glowing petals swirl upward around Kirito and Asuna holding hands.",
        motionVector: "Graceful Y+ lift and zoom out.",
      },
    ],
    dialogue: [
      {
        id: "d8-1",
        speaker: "system",
        speakerLabel: "Система",
        text: "Поздравляем! Игроки Kirito и Asuna зарегистрировали брак!",
        startOffset: 24,
        duration: 10,
        voiceStyle: "Radiant ceremonial clear Russian system announcer",
        emotion: "Торжество",
        cameraCue: "Обмен кольцами и вспышка света",
      },
      {
        id: "d8-2",
        speaker: "kirito",
        speakerLabel: "Кирито",
        text: "Теперь начинается наша настоящая история.",
        startOffset: 38,
        duration: 10,
        voiceStyle: "Warm happy deeply sincere young male voice speaking Russian",
        emotion: "Счастье",
        cameraCue: "Аплодисменты друзей и лепестки",
      },
    ],
    rpgHighlights: ["Брак зарегистрирован", "Kirito ♥ Asuna", "Церемония друзей"],
    accentHex: "#FBBF24",
    sfxEvents: [{ offset: 4, type: "chime" }, { offset: 22, type: "ring" }, { offset: 25, type: "levelup" }],
  },
  {
    id: 9,
    code: "09",
    titleRu: "Неожиданная концовка",
    titleEn: "Hidden Floor 101 Reveal",
    timeLabel: "9:30 – 10:30",
    startTime: 570,
    endTime: 630,
    duration: 60,
    renderMode: "image",
    imageUrl: "/src/assets/images/scene9_floor101_reveal_1798129438024.jpg",
    imageAlt: "Красное затмение над Айнкрадом, пробуждение 101-го этажа и тёмная фигура с красными глазами",
    mood: "cliffhanger",
    levelRange: "ВНИМАНИЕ · ЭТАЖ 101",
    locationRu: "Вершина Айнкрада · Затмение",
    summaryRu:
      "После свадьбы экран системы мигает красным: обнаружен скрытый 101-й этаж. Кирито достаёт меч. Камера отдаляется к вершине башни, где появляется тёмная фигура с красными глазами.",
    summaryEn:
      "Peace shatters as crimson alerts bleed across the night sky. A hidden 101st floor materializes beneath a blood-red eclipse while a cloaked figure with glowing scarlet eyes watches from the obsidian peak. Cut to black title card.",
    lightingNotes:
      "Stark high-contrast thriller palette: pitch midnight clouds split by jagged crimson lightning bolts and blinding eclipse rim light cutting sharp silhouettes across the heroes.",
    styleGuide:
      "High-voltage thriller cliffhanger: sharp angular lightning strobes, drifting fiery embers, sudden camera pullback accentuating impossible scale, crisp stark serif end card over pure black.",
    colorGradeNotes:
      "Extreme dark-crimson noir grade: near-black abyss sky (#09090D), stormy charcoal cloud tops (#2B1B22), piercing alert crimson (#DC2626), burning scarlet eyes (#FF3B47).",
    negativePrompt: GLOBAL_NEGATIVE_PROMPT + ", cheerful daytime sky, smiling villain, bright rainbow colors",
    masterPrompt: `${GLOBAL_STYLE_PREFIX}. Ominous wide low-angle anime thriller finale at midnight under churning dark storm clouds slashed by jagged crimson lightning. High above a mist-shrouded abyss looms the colossal silhouette of the ancient 100-tier castle Aincrad bathed in eerie blood-red glare from a hidden jagged obsidian 101st pinnacle hovering against a gigantic crimson eclipse halo. Perched silently at the apex stands a tattered dark hooded figure with two piercing glowing scarlet eyes peering downward. In lower-right foreground silhouette on a ridge stand ${KIRITO_TOKEN} drawing his black-and-silver sword and ${ASUNA_TOKEN} gripping her rapier. Drifting red embers, dramatic deep charcoal-and-crimson color grading.`,
    platformModifiers: {
      universal: "Aspect 16:9 · 24fps · Dramatic slow zoom-out with lightning strobe flashes to black.",
      runway: "[Camera: Rapid pull-back + slight tilt-up toward eclipse silhouette] Red embers whipping across foreground.",
      kling: "Crisp storm wind physics on tattered cloak and coats, sharp red lightning forks, tense breathing silence.",
      sora: "Shocking anime season-finale cliffhanger pull-back from drawn swords up past swirling red clouds to the glowing crimson eyes on Floor 101, snapping cleanly to black.",
    },
    swatches: [
      { role: "Abyss Sky", name: "Midnight Void", hex: "#09090D" },
      { role: "Storm Cloud", name: "Ash Maroon", hex: "#2E1920" },
      { role: "Alert Glow", name: "Crimson Eclipse", hex: "#DC2626" },
      { role: "Figure Eyes", name: "Scarlet Piercer", hex: "#FF3B47" },
    ],
    shots: [
      {
        id: "s9-1",
        label: "Red System Breach",
        timeRange: "9:30 – 9:46",
        angle: "Tight shock close-up",
        lens: "50mm",
        movement: "Sudden subtle handheld tremor",
        composition: "Harsh crimson interface glare reflects across heroes' stunned faces.",
        aiPrompt: "Sudden dark thriller beat: red emergency system warning light flashes brightly across the shocked faces of Kirito and Asuna at night.",
        motionVector: "Micro handheld shake, red pulse.",
      },
      {
        id: "s9-2",
        label: "Drawing the Blades",
        timeRange: "9:46 – 10:02",
        angle: "Low-angle dramatic pullback",
        lens: "24mm wide",
        movement: "Sweeping crane retreat revealing giant eclipse tower",
        composition: "Foreground hero silhouettes oppose gigantic crimson spire.",
        aiPrompt: "Kirito draws his sleek black sword and Asuna grips her silver rapier looking upward at the storm-lit tower of Aincrad glowing red overhead.",
        motionVector: "Dramatic Z- pull-back + tilt up.",
      },
      {
        id: "s9-3",
        label: "Summit Figure & Black Card",
        timeRange: "10:02 – 10:30",
        angle: "Telephoto apex lock → hard cut to black",
        lens: "135mm compressed",
        movement: "Slow eerie zoom straight into scarlet eyes",
        composition: "Centered eclipse halo frames dark silhouette; cuts sharply to final typography.",
        aiPrompt: "Dramatic zoom toward a tattered dark hooded figure atop an obsidian pinnacle framed by a massive blood-red eclipse; two glowing scarlet eyes ignite before cutting to pure black.",
        motionVector: "Steady creeping Z+ lock-in.",
      },
    ],
    dialogue: [
      {
        id: "d9-1",
        speaker: "system",
        speakerLabel: "СИСТЕМА",
        text: "ВНИМАНИЕ! ОБНАРУЖЕНА СКРЫТАЯ ЛОКАЦИЯ. ДОСТУПЕН 101-Й ЭТАЖ.",
        startOffset: 3,
        duration: 10,
        voiceStyle: "Urgent ominous cold metallic Russian system alarm announcement",
        emotion: "Тревога",
        cameraCue: "Красное мерцание экрана",
      },
      {
        id: "d9-2",
        speaker: "asuna",
        speakerLabel: "Асуна",
        text: "Кирито… разве не существует только 100 этажей?",
        startOffset: 15,
        duration: 8,
        voiceStyle: "Shocked hushed anxious young female voice speaking Russian",
        emotion: "Шок",
        cameraCue: "Взгляд вверх на башню",
      },
      {
        id: "d9-3",
        speaker: "kirito",
        speakerLabel: "Кирито",
        text: "Похоже, наше приключение ещё не закончилось.",
        startOffset: 25,
        duration: 9,
        voiceStyle: "Steely resolute calm young male voice speaking Russian as blade draws",
        emotion: "Готовность к бою",
        cameraCue: "Кирито обнажает меч",
      },
      {
        id: "d9-4",
        speaker: "narrator",
        speakerLabel: "Финал",
        text: "Они думали, что прошли игру… Но игра только начинается.",
        startOffset: 44,
        duration: 11,
        voiceStyle: "Deep ominous trailer narrator speaking Russian, slow dramatic pause",
        emotion: "Твист",
        cameraCue: "Чёрный экран и титр",
      },
    ],
    rpgHighlights: ["Скрытая локация", "Этаж 101 открыт", "Продолжение следует…"],
    accentHex: "#EF4444",
    sfxEvents: [
      { offset: 1, type: "alarm" },
      { offset: 6, type: "alarm" },
      { offset: 18, type: "thunder" },
      { offset: 24, type: "slash" },
      { offset: 34, type: "thunder" },
      { offset: 43, type: "impact" },
    ],
  },
];

export function formatTimecode(totalSeconds: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_DURATION_SECONDS, Math.floor(totalSeconds)));
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function getSceneAtTime(timeSec: number): SceneData {
  for (const scene of SCENES) {
    if (timeSec >= scene.startTime && timeSec < scene.endTime) {
      return scene;
    }
  }
  return SCENES[SCENES.length - 1];
}

export function getActiveDialogue(scene: SceneData, sceneOffset: number): DialogueLine | null {
  for (const line of scene.dialogue) {
    if (sceneOffset >= line.startOffset && sceneOffset <= line.startOffset + line.duration) {
      return line;
    }
  }
  return null;
}

export function getScenePromptForPlatform(
  scene: SceneData,
  platform: PromptPlatform,
  includeConsistencyPrefix: boolean
): string {
  const base = includeConsistencyPrefix
    ? scene.masterPrompt
    : scene.masterPrompt
        .replace(GLOBAL_STYLE_PREFIX + ". ", "")
        .replace(KIRITO_TOKEN, "Kirito")
        .replace(ASUNA_TOKEN, "Asuna");

  const modifier = scene.platformModifiers[platform];
  return `${base}\n\n[${platform.toUpperCase()} DIRECTIVE] ${modifier}\n[COLOR GRADE] ${scene.colorGradeNotes}\n[LIGHTING] ${scene.lightingNotes}`;
}

export function buildMarkdownProductionBible(): string {
  const lines: string[] = [
    "# Aincrad Chronicle — 10:30 Anime Production & AI Video Prompt Bible",
    "",
    "**Format:** 16:9 Widescreen · Full HD / 4K · 24 FPS · Runtime: 10:30 (630s)",
    "",
    "## Global Style Prefix",
    GLOBAL_STYLE_PREFIX,
    "",
    "## Global Negative Prompt",
    GLOBAL_NEGATIVE_PROMPT,
    "",
    "## Character Consistency Tokens",
    "",
  ];

  for (const char of CHARACTER_PROFILES) {
    lines.push(`### ${char.name} (${char.nameRu}) — ${char.role}`);
    lines.push(`**Token:** ${char.consistencyToken}`);
    lines.push(`**Wardrobe:** ${char.wardrobeSpec}`);
    lines.push(`**Weapon:** ${char.weaponSpec}`);
    lines.push(`**Negative Guard:** ${char.negativeGuard}`);
    lines.push("");
  }

  lines.push("## Scene-by-Scene Script & AI Video Prompts", "");

  for (const scene of SCENES) {
    lines.push(`### Scene ${scene.code}: ${scene.titleRu} (${scene.titleEn}) [${scene.timeLabel}]`);
    lines.push(`**Location:** ${scene.locationRu} | **Progression:** ${scene.levelRange}`);
    lines.push(`**Style Guide:** ${scene.styleGuide}`);
    lines.push(`**Lighting:** ${scene.lightingNotes}`);
    lines.push(`**Color Grading:** ${scene.colorGradeNotes}`);
    lines.push(
      `**Palette:** ${scene.swatches.map((s) => `${s.name} (${s.hex})`).join(" · ")}`
    );
    lines.push("");
    lines.push("**Master Prompt:**");
    lines.push(scene.masterPrompt);
    lines.push("");
    lines.push("**Negative Prompt:**");
    lines.push(scene.negativePrompt);
    lines.push("");
    lines.push("**Shot Breakdown:**");
    for (const shot of scene.shots) {
      lines.push(
        `- **${shot.label}** (${shot.timeRange}) · ${shot.angle} · ${shot.lens} · ${shot.movement}`
      );
      lines.push(`  - Prompt: ${shot.aiPrompt}`);
      lines.push(`  - Motion Vector: ${shot.motionVector}`);
    }
    lines.push("");
    lines.push("**Dialogue (Russian):**");
    for (const d of scene.dialogue) {
      lines.push(`- **${d.speakerLabel}**: «${d.text}»`);
    }
    lines.push("", "---", "");
  }

  return lines.join("\n");
}
