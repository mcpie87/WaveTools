export enum ItemType {
  SHELL_CREDIT = "SHELL_CREDIT",
  COMMON = "COMMON",
  WEAPON = "WEAPON",
  WEEKLY_BOSS = "WEEKLY_BOSS",
  ELITE_BOSS = "ELITE_BOSS",
  SPECIALTY = "SPECIALTY",
  RESONATOR_EXP = "RESONATOR_EXP",
  WEAPON_EXP = "WEAPON_EXP",
  ECHO_EXP = "ECHO_EXP",
}

export type ItemTypeEXP = ItemType.RESONATOR_EXP | ItemType.WEAPON_EXP;

export type SHELL_CREDIT = "Shell Credit";
export const SHELL_CREDIT: SHELL_CREDIT = "Shell Credit";
export const SHELL_CREDIT_ID: number = 2;

export enum ItemEchoEXP {
  RARITY_5 = "Premium Sealed Tube",
  RARITY_4 = "Advanced Sealed Tube",
  RARITY_3 = "Medium Sealed Tube",
  RARITY_2 = "Basic Sealed Tube",
};

export enum ItemTuner {
  RARITY_5 = "Premium Tuner",
  RARITY_4 = "Advanced Tuner",
  RARITY_3 = "Medium Tuner",
};

export enum ItemResonatorEXP {
  RARITY_5 = "Premium Resonance Potion",
  RARITY_4 = "Advanced Resonance Potion",
  RARITY_3 = "Medium Resonance Potion",
  RARITY_2 = "Basic Resonance Potion",
};

export enum ItemWeaponEXP {
  RARITY_5 = "Premium Energy Core",
  RARITY_4 = "Advanced Energy Core",
  RARITY_3 = "Medium Energy Core",
  RARITY_2 = "Basic Energy Core",
};

export enum ItemWeeklyBoss {
  SCAR = "Unending Destruction",
  DREAMLESS = "Dreamless Feather",
  BELL_BORNE = "Monument Bell",
  JUE = "Sentinel's Dagger",
  HECATE = "The Netherworld's Stare",
  FLEURDELYS = "When Irises Bloom",
};
export type WEAPON_MOLD = "Standard Weapon Mold";

export enum ItemEliteBoss {
  MYSTERIOUS_CODE = "Mysterious Code", // Rover material
  TEMPEST_MEPHIS = "Hidden Thunder Tacet Core",
  INFERNO_RIDER = "Rage Tacet Core",
  IMPERMANENCE_HERON = "Gold-Dissolving Feather",
  LAMPYLUMEN_MYRIAD = "Sound-Keeping Tacet Core",
  FEILIAN_BERINGAL = "Roaring Rock Fist",
  MOURNING_AIX = "Elegy Tacet Core",
  CROWNLESS = "Strife Tacet Core",
  MECH_ABOMINATION = "Group Abomination Tacet Core",
  THUNDERING_MEPHIS = "Thundering Tacet Core",
  FALLACY_OF_NO_RETURN = "Topological Confinement",
  LORELEI = "Cleansing Conch",
  SENTRY_CONSTRUCT = "Platinum Core",
  DRAGON_OF_DIRGE = "Blazing Bone",
  UNFADING_GLORY = "Unfading Glory", // 2.4 boss
  TRUTH_IN_LIES = "Truth in Lies", // 2.5 boss
};

export enum ItemSpecialty {
  // 1.0 Huanglong
  IRIS = "Iris",
  TERRASPAWN_FUNGUS = "Terraspawn Fungus",
  LANTERNBERRY = "Lanternberry",
  PECOK_FLOWER = "Pecok Flower",
  BELLE_POPPY = "Belle Poppy",
  CORIOLUS = "Coriolus",
  WINTRY_BELL = "Wintry Bell",
  VIOLET_CORAL = "Violet Coral",
  // 1.1 Mt. Firmament
  LOONGS_PEARL = "Loong's Pearl",
  PAVO_PLUM = "Pavo Plum",
  // 1.3 Black Shores
  NOVA = "Nova",
  // 2.0 Rinascita
  GOLDEN_FLEECE = "Golden Fleece",
  FIRECRACKER_JEWELWEED = "Firecracker Jewelweed",
  SWORD_ACORUS = "Sword Acorus",
  // 2.2 Avinoleum
  SEASIDE_CENDRELIS = "Seaside Cendrelis",
  // 2.4 Septimont
  BAMBOO_IRIS = "Bamboo Iris",
  BLOODLEAF_VIBURNUM = "Bloodleaf Viburnum",
  // 2.5 Fabricatorium
  AFTERLIFE = "\"Afterlife\"",
  // 2.6 Septimont further
  SLIVERGLOW_BLOOM = "Sliverglow Bloom",
  // 2.8 Honami
  SUMMER_FLOWER = "Summer Flower",
  // 3.0 Lahai Roi
  RIMEWISP = "Rimewisp",
  GEMINI_SPORE = "Gemini Spore",
  ARITHMETIC_SHELL = "Arithmetic Shell",
  // 3.1 Frostlands
  MOSS_AMBER = "Moss Amber",
  // 3.3 Dimmr Plains
  REDBELL = "Redbell",
  DREAM_OF_STARS = "Dream of Stars",
  FORGET_ME_NOT = "Forget-Me-Not",
  // 3.4 Night City
  PAST_REVERIES = "Past Reveries",
  // 3.5
  CLOUDPERCH_SEED = "Cloudperch Seed",
  FLOWBORNE_DREAM = "Flowborne Dream",
  // 3.7
  BLOOM_OF_HEARKENING = "Bloom of Hearkening",
  MIASMIC_BRANCH = "Miasmic Branch",
  // 3.8
  REVERIE_LILY = "Reverie Lily",
  // 4.0
  BLOOD_AND_MARROW = '"Blood and Marrow"',
  LUCKY_GOLD = '"Lucky Gold"',
  INVERSE_CRYSTAL = "Inverse Crystal",
}

export enum ItemCasket {
  // 1.0
  SONANCE_CASKET = "Sonance Casket",
  // 1.1
  WINDCHIMER = "Windchimer",
  // 2.0
  SONANCE_RINASCITA = "Sonance Casket: Ragunna",
  // 2.4
  SONANCE_SEPTIMONT = "Sonance Casket: Septimont",
  // 3.0
  LAHAI_TAPE = "Lahai Tape",
  // 3.5
  RAFTER_KITE = "Rafter Kite",
}

export enum ItemOre {
  // 1.0
  FLORAMBER = "Floramber",
  SCARLETTHORN = "Scarletthorn",
  LAMPYLUMEN = "Lampylumen",
  INDIGOITE = "Indigoite",
  // 1.1
  FLUORITE = "Fluorite",
  // 2.0
  FOOLS_GOLD = "Fool's Gold",
  RESONANT_CALCITE = "Resonant Calcite",
  // 3.0
  LUXITE = "Luxite",
  // 3.1
  METEORIC_IRON = "Meteoric Iron",
  // 3.5
  JADE_HEXAHEDRON = "Jade Hexahedron",
}

export enum ItemPlant {
  // 1.0
  LOTUS_SEEDS = "Lotus Seeds",
  CLIMBING_FIG = "Climbing Fig",
  BITTBERRY = "Bittberry",
  PEARL_LEAF = "Pearl Leaf",
  DEWVETCH = "Dewvetch",
  NOCTEMINT = "Noctemint",
  HONEYSUCKLE = "Honeysuckle",
  PERILLA = "Perilla",
  ANGELICA = "Angelica",
  LEMONGRASS = "Lemongrass",
  ERODORCHID = "Erodorchid",
  WATERLAMP = "Waterlamp",
  BUNNYWORT = "Bunnywort",
  CALTROP = "Caltrop",
  CHROMESHELL = "Chromeshell",
  DRIPSNAIL = "Dripsnail",
  CLIFFRECLUSE = "Cliffrecluse",
  UMBRAGRICUS = "Umbragricus",
  GEMBERRY = "Gemberry",
  EDODES = "Edodes",
  VIOLA = "Viola",
  GLOOM_SLOUGH = "Gloom Slough",

  // 1.1
  BIRD_EGG = "Bird Egg",

  // 2.0
  SILVER_LOTUS = "Silver Lotus",

  // 2.2
  MASTIC_NUVOLA = "Mastic Nuvola",
  SEA_FLYTRAP = "Sea Flytrap",

  // 2.4
  VISCUM_BERRY = "Viscum Berry",
  SUNFLARE_EVERLASTING = "Sunflare Everlasting",
  FELICIOUS_OLIVES = "Felicitous Olives",
  LAURUS_SPROUTS = "Laurus Sprouts",

  RAW_MEAT = "Raw Meat",
  FOWL_MEAT = "Fowl Meat",
  HELIOBANE_FUNGIA = "Heliobane Fungia",
  GOLDCREST_SCARAB = "Goldcrest Scarab",
  AMBER_HALITE = "Amber Halite",
  OAKNUT = "Oaknut",
  EDELSCHNEE = "Edelschnee",
  FROSTWORT = "Frostwort",
  STONE_ROSE = "Stone Rose",
  FOXTAIL_KELP = "Foxtail Kelp",
  LUMINOUS_CALENDULA = "Luminous Calendar",
  // 3.5 Mengzhou
  WHITE_JADE_BEAUTY = "White Jade Beauty",
  CLIMBER_SHOOTS = "Climber Shoots",
  UNCRACKED_JADE = "Uncracked Jade",
  LEAFWEAVER = "Leafweaver",
  FLORAL_CREST_JADE = "Floral Crest Jade",
  // 4.0
  ABYSSAL_HORROR = '"Abyssal Horror"',
  ANGEL_MIRAGE = "Angel Mirage",
  BUTTERFRUIT = "Butterfruit",
  CALTROP_URCHIN = "Caltrop Urchin",
  TUMBLEGLOBE = "Tumbleglobe",
  TONGUE_BLOOMSTALK = "Tongue Bloomstalk",
  CORAL_SALT = "Coral Salt",
  NIGHTWATCH_GINSENG = "Nightwatch Ginseng",
}

export enum ItemAnimal {
  PHOENIX_BUTTERFLY = "Phoenix Butterfly",
  RED_FEATHER_BUTTERFLY = "Red Feather Butterfly",
  BLUE_FEATHER_BUTTERFLY = "Blue Feather Butterfly",

  SILVER_BANDED_LIZARD = "Silver-Banded Lizard",
  GREEN_PIT_LIZARD = "Green Pit Lizard",
  AZURE_LIZARD = "Azure Lizard",

  BLACK_STRIPED_FROG = "Black-Striped Frog",
  GOLDENBACK_FROG = "Goldenback Frog",

  CHRYSOPA = "Chrysopa",
  GOLDEN_RINGED_CHRYSOPA = "Golden-ringed Dragonfly",
}

export enum ItemWeapon {
  PISTOL_RARITY_5 = "Flawless Phlogiston",
  PISTOL_RARITY_4 = "Refined Phlogiston",
  PISTOL_RARITY_3 = "Extracted Phlogiston",
  PISTOL_RARITY_2 = "Impure Phlogiston",
  SWORD_RARITY_5 = "Heterized Metallic Drip",
  SWORD_RARITY_4 = "Polarized Metallic Drip",
  SWORD_RARITY_3 = "Reactive Metallic Drip",
  SWORD_RARITY_2 = "Inert Metallic Drip",
  BROADBLADE_RARITY_5 = "Waveworn Residue 239",
  BROADBLADE_RARITY_4 = "Waveworn Residue 235",
  BROADBLADE_RARITY_3 = "Waveworn Residue 226",
  BROADBLADE_RARITY_2 = "Waveworn Residue 210",
  GAUNTLETS_RARITY_5 = "Cadence Blossom",
  GAUNTLETS_RARITY_4 = "Cadence Leaf",
  GAUNTLETS_RARITY_3 = "Cadence Bud",
  GAUNTLETS_RARITY_2 = "Cadence Seed",
  RECTIFIER_RARITY_5 = "Presto Helix",
  RECTIFIER_RARITY_4 = "Andante Helix",
  RECTIFIER_RARITY_3 = "Adagio Helix",
  RECTIFIER_RARITY_2 = "Lento Helix",
};

export enum ItemCommon {
  WHISPERIN_RARITY_5 = "FF Whisperin Core",
  WHISPERIN_RARITY_4 = "HF Whisperin Core",
  WHISPERIN_RARITY_3 = "MF Whisperin Core",
  WHISPERIN_RARITY_2 = "LF Whisperin Core",
  HOWLER_RARITY_5 = "FF Howler Core",
  HOWLER_RARITY_4 = "HF Howler Core",
  HOWLER_RARITY_3 = "MF Howler Core",
  HOWLER_RARITY_2 = "LF Howler Core",
  EXILE_RARITY_5 = "Tailored Ring",
  EXILE_RARITY_4 = "Improved Ring",
  EXILE_RARITY_3 = "Basic Ring",
  EXILE_RARITY_2 = "Crude Ring",
  FRACTSIDUS_RARITY_5 = "Mask of Insanity",
  FRACTSIDUS_RARITY_4 = "Mask of Distortion",
  FRACTSIDUS_RARITY_3 = "Mask of Erosion",
  FRACTSIDUS_RARITY_2 = "Mask of Constraint",
  POLYGON_RARITY_5 = "FF Polygon Core",
  POLYGON_RARITY_4 = "HF Polygon Core",
  POLYGON_RARITY_3 = "MF Polygon Core",
  POLYGON_RARITY_2 = "LF Polygon Core",
  TIDAL_RARITY_5 = "FF Tidal Residuum",
  TIDAL_RARITY_4 = "HF Tidal Residuum",
  TIDAL_RARITY_3 = "MF Tidal Residuum",
  TIDAL_RARITY_2 = "LF Tidal Residuum",
};
