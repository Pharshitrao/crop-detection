export type PathogenType = 'Fungal' | 'Bacterial' | 'Viral' | 'Nematode' | 'Nutrient Deficiency' | 'Environmental';
export type Severity = 'Healthy' | 'Early' | 'Moderate' | 'Severe' | 'Critical';
export type CropType = 'Rice' | 'Wheat' | 'Maize' | 'Tomato' | 'Potato' | 'Cotton' | 'Soybean' | 'Sugarcane';

export interface Disease {
  id: string;
  name: string;
  crop: CropType;
  pathogenType: PathogenType;
  symptoms: string[];
  affectedParts: string[];
  description: string;
  treatment: {
    immediate: string;
    organic: string;
    chemical: string;
    preventive: string;
  };
  spreadRisk: string;
  economicImpact: string;
  matchingKeywords: string[];
}

export const CROPS: CropType[] = ['Rice', 'Wheat', 'Maize', 'Tomato', 'Potato', 'Cotton', 'Soybean', 'Sugarcane'];

export const CROP_ICONS: Record<CropType, string> = {
  Rice: '🌾',
  Wheat: '🌿',
  Maize: '🌽',
  Tomato: '🍅',
  Potato: '🥔',
  Cotton: '☁️',
  Soybean: '🫘',
  Sugarcane: '🎋',
};

export const SEVERITY_COLORS: Record<Severity, string> = {
  Healthy: '#22c55e',
  Early: '#84cc16',
  Moderate: '#eab308',
  Severe: '#f97316',
  Critical: '#ef4444',
};

export const PATHOGEN_COLORS: Record<PathogenType, string> = {
  Fungal: '#a855f7',
  Bacterial: '#3b82f6',
  Viral: '#ec4899',
  Nematode: '#f59e0b',
  'Nutrient Deficiency': '#06b6d4',
  Environmental: '#64748b',
};

export const DISEASES: Disease[] = [
  // RICE
  {
    id: 'rice-blast',
    name: 'Rice Blast',
    crop: 'Rice',
    pathogenType: 'Fungal',
    symptoms: ['Diamond-shaped lesions on leaves', 'Gray-green water-soaked spots', 'Lesions with gray centers and brown margins', 'Wilting of young seedlings', 'Neck rot in panicles'],
    affectedParts: ['Leaves', 'Nodes', 'Panicles', 'Stems'],
    description: 'Caused by Magnaporthe oryzae, one of the most devastating rice diseases worldwide. Spreads rapidly in humid conditions with frequent rain.',
    treatment: {
      immediate: 'Remove and destroy infected plant debris. Apply Tricyclazole 0.1% spray immediately.',
      organic: 'Spray neem oil (2%) or turmeric extract. Apply Pseudomonas fluorescens at 2.5 kg/ha. Use Trichoderma viride as seed treatment.',
      chemical: 'Tricyclazole 75 WP at 0.6 g/L or Isoprothiolane 40 EC at 1.5 mL/L or Carbendazim 50 WP at 1 g/L.',
      preventive: 'Use resistant varieties like IR-64 or Improved Samba Mahsuri. Avoid excessive nitrogen. Maintain proper water management. Treat seeds with Tricyclazole before sowing.',
    },
    spreadRisk: 'High - Spreads rapidly via airborne spores in humid weather',
    economicImpact: 'Severe - Can cause 50-100% yield loss in susceptible varieties',
    matchingKeywords: ['blast', 'diamond', 'lesion', 'gray center', 'brown margin', 'neck rot', 'magnaporthe', 'leaf spot'],
  },
  {
    id: 'rice-blight',
    name: 'Bacterial Leaf Blight',
    crop: 'Rice',
    pathogenType: 'Bacterial',
    symptoms: ['Water-soaked yellow stripes along leaf margins', 'Lesions turn white to yellow as they enlarge', 'Leaves dry out from tip to base', 'Milky bacterial ooze on leaves', 'Kresek phase - wilting of entire plant'],
    affectedParts: ['Leaves', 'Leaf sheaths', 'Whole plant'],
    description: 'Caused by Xanthomonas oryzae pv. oryzae. Most serious bacterial disease of rice, especially during monsoon season in Karnataka.',
    treatment: {
      immediate: 'Drain fields to reduce humidity. Apply Streptocycline at 0.5 g/L + Copper oxychloride at 2.5 g/L.',
      organic: 'Apply Pseudomonas fluorescens spray at 5 g/L. Use cow dung slurry spray. Apply Trichoderma-based formulations.',
      chemical: 'Streptocycline (0.5 g/10L) + Copper oxychloride (2.5 g/L) spray. Bactinol-100 at 1 g/L.',
      preventive: 'Use resistant varieties like Improved Samba Mahsuri or Tellakerala. Avoid clipping of seedling tips during transplanting. Balanced nitrogen application. Ensure proper field drainage.',
    },
    spreadRisk: 'Very High - Spreads through wind-driven rain and irrigation water',
    economicImpact: 'Severe - Can cause 20-80% yield reduction',
    matchingKeywords: ['blight', 'bacterial', 'yellow stripe', 'water-soaked', 'kresek', 'wilting', 'xanthomonas', 'ooze'],
  },
  {
    id: 'rice-sheath-blight',
    name: 'Sheath Blight',
    crop: 'Rice',
    pathogenType: 'Fungal',
    symptoms: ['Greenish-gray elliptical lesions on leaf sheath', 'Lesions with white center and brown margins', 'Lesions coalesce forming larger patches', 'Infected sheaths turn brown and dry', 'Reduced grain filling'],
    affectedParts: ['Leaf sheath', 'Leaf blades', 'Panicles'],
    description: 'Caused by Rhizoctonia solani. Major threat in intensively cultivated rice areas with high nitrogen application.',
    treatment: {
      immediate: 'Reduce nitrogen application. Apply Validamycin 3 L at 2.5 mL/L spray.',
      organic: 'Apply Trichoderma viride at 2.5 kg/ha. Use neem cake as basal application. Spray garlic extract (5%).',
      chemical: 'Validamycin 3L at 2.5 mL/L or Hexaconazole 5 EC at 2 mL/L or Propiconazole 25 EC at 1 mL/L.',
      preventive: 'Avoid close planting. Reduce nitrogen doses. Use recommended spacing (20x15 cm). Apply silicon to strengthen cell walls.',
    },
    spreadRisk: 'Moderate to High - Spreads through contact and irrigation water',
    economicImpact: 'Moderate to Severe - Can cause 25-50% yield loss',
    matchingKeywords: ['sheath', 'elliptical', 'gray-green', 'coalesce', 'rhizoctonia', 'brown margin'],
  },
  {
    id: 'rice-tungro',
    name: 'Rice Tungro Disease',
    crop: 'Rice',
    pathogenType: 'Viral',
    symptoms: ['Yellow-orange discoloration of leaves', 'Stunted growth', 'Reduced tillering', 'Leaves show interveinal chlorosis', 'Mottled yellow-orange leaves'],
    affectedParts: ['Leaves', 'Whole plant'],
    description: 'Caused by Rice tungro bacilliform virus (RTBV) and Rice tungro spherical virus (RTSV), transmitted by green leafhoppers. Endemic in South and Southeast Asia.',
    treatment: {
      immediate: 'Remove infected plants immediately. Control vector (green leafhopper) with insecticide spray.',
      organic: 'Use light traps to monitor leafhopper population. Apply neem-based insecticides. Grow border rows of resistant varieties.',
      chemical: 'Phorate 10 G at 10 kg/ha or Carbofuran 3 G at 25 kg/ha in root zone. Imidacloprid 17.8 SL at 2 mL/L spray for leafhoppers.',
      preventive: 'Use resistant varieties like ARC 11554 or IET 1991. Avoid staggered planting. Maintain clean fallow periods. Grow trap crops on field bunds.',
    },
    spreadRisk: 'High - Rapidly spread by green leafhopper vectors',
    economicImpact: 'Severe - Can cause 70-100% yield loss in severe cases',
    matchingKeywords: ['tungro', 'yellow-orange', 'stunted', 'leafhopper', 'mottled', 'chlorosis', 'viral'],
  },

  // WHEAT
  {
    id: 'wheat-rust',
    name: 'Wheat Stem Rust',
    crop: 'Wheat',
    pathogenType: 'Fungal',
    symptoms: ['Reddish-brown pustules on stems and leaf sheaths', 'Elongated pustules breaking epidermis', 'Rust-colored powder on affected parts', 'Weak stems leading to lodging', 'Shriveled grains'],
    affectedParts: ['Stems', 'Leaf sheaths', 'Leaves', 'Heads'],
    description: 'Caused by Puccinia graminis f. sp. tritici. Historically the most destructive wheat disease. The Ug99 race is a major global threat.',
    treatment: {
      immediate: 'Apply Propiconazole 25 EC at 1 mL/L spray. Destroy volunteer wheat plants.',
      organic: 'Use resistant varieties. Apply Sulphur 80 WP at 3 g/L. Grow mixtures of resistant and susceptible varieties.',
      chemical: 'Propiconazole 25 EC at 1 mL/L, Mancozeb 75 WP at 2.5 g/L, or Tebuconazole 25.9 EC at 1 mL/L.',
      preventive: 'Grow resistant varieties (HD 2967, HD 3086). Avoid late sowing. Timely sowing in November. Remove barberry bushes near fields.',
    },
    spreadRisk: 'Very High - Wind-borne spores can travel hundreds of kilometers',
    economicImpact: 'Severe - Can cause 70-100% yield loss in epidemics',
    matchingKeywords: ['rust', 'stem', 'reddish-brown', 'pustule', 'lodging', 'puccinia', 'powder'],
  },
  {
    id: 'wheat-yellow-rust',
    name: 'Yellow (Stripe) Rust',
    crop: 'Wheat',
    pathogenType: 'Fungal',
    symptoms: ['Yellow-orange pustules in stripes between leaf veins', 'Stripes of yellow powder on upper leaf surface', 'Leaves turn yellow and dry prematurely', 'Reduced grain size', 'Yellow dust on fingers when touched'],
    affectedParts: ['Leaves', 'Leaf sheaths', 'Heads'],
    description: 'Caused by Puccinia striiformis. Favored by cool moist conditions (10-15°C). Major concern in northern Karnataka and hill regions.',
    treatment: {
      immediate: 'Apply Propiconazole or Tebuconazole spray immediately on detecting symptoms.',
      organic: 'Use Sulphur 80 WP at 3 g/L spray. Apply potassium silicate to strengthen cell walls.',
      chemical: 'Propiconazole 25 EC at 1 mL/L or Tebuconazole 25.9 EC at 1 mL/L or Mancozeb 75 WP at 2.5 g/L.',
      preventive: 'Grow resistant varieties (HD 3226, PBW 343). Early sowing to escape disease. Monitor weather for cool humid periods.',
    },
    spreadRisk: 'High - Spreads rapidly in cool humid conditions via wind',
    economicImpact: 'Severe - Can cause 40-100% yield loss',
    matchingKeywords: ['yellow', 'stripe', 'yellow-orange', 'striate', 'cool', 'stripe rust'],
  },
  {
    id: 'wheat-powdery-mildew',
    name: 'Powdery Mildew',
    crop: 'Wheat',
    pathogenType: 'Fungal',
    symptoms: ['White cottony growth on upper leaf surface', 'Powdery white to gray patches', 'Patches turn grayish-brown with age', 'Leaves turn yellow and die', 'Reduced tillering and grain size'],
    affectedParts: ['Leaves', 'Stems', 'Heads'],
    description: 'Caused by Blumeria graminis f. sp. tritici. Favored by dry, cool conditions with dew formation. Common in irrigated wheat.',
    treatment: {
      immediate: 'Apply Sulphur 80 WP at 3 g/L or Propiconazole at first sign of disease.',
      organic: 'Spray Sulphur 80 WP at 3 g/L. Apply neem oil 2%. Use potassium bicarbonate spray (5 g/L).',
      chemical: 'Propiconazole 25 EC at 1 mL/L or Wettable Sulphur at 3 g/L or Diniconazole at 0.1%.',
      preventive: 'Use resistant varieties. Avoid excessive nitrogen. Proper crop rotation. Maintain adequate plant spacing.',
    },
    spreadRisk: 'Moderate - Spreads in dry cool conditions with high humidity at night',
    economicImpact: 'Moderate - Can cause 15-30% yield loss',
    matchingKeywords: ['powdery', 'mildew', 'white cottony', 'white powder', 'gray patches', 'blumeria'],
  },

  // MAIZE
  {
    id: 'maize-blight',
    name: 'Maydis Leaf Blight',
    crop: 'Maize',
    pathogenType: 'Fungal',
    symptoms: ['Large elongated rectangular lesions on leaves', 'Lesions with yellow halo and dark center', 'Lesions run parallel to leaf veins', 'Premature leaf death', 'Gray to tan lesions'],
    affectedParts: ['Leaves', 'Leaf sheaths', 'Husks'],
    description: 'Caused by Bipolaris maydis (formerly Helminthosporium maydis). Significant in warm humid conditions. The T-race caused the 1970 US corn blight epidemic.',
    treatment: {
      immediate: 'Apply Mancozeb 75 WP at 2.5 g/L or Propiconazole spray. Remove infected lower leaves.',
      organic: 'Apply Trichoderma-based formulations. Use neem oil spray (2%). Practice clean cultivation.',
      chemical: 'Mancozeb 75 WP at 2.5 g/L or Propiconazole 25 EC at 1 mL/L or Azoxystrobin 23 SC at 1 mL/L.',
      preventive: 'Use resistant hybrids. Crop rotation with non-host crops. Balanced fertilization. Destroy crop residues after harvest.',
    },
    spreadRisk: 'High - Spreads rapidly in warm humid weather',
    economicImpact: 'Moderate to Severe - Can cause 20-70% yield loss',
    matchingKeywords: ['blight', 'maydis', 'rectangular', 'elongated', 'yellow halo', 'helminthosporium', 'tan lesion'],
  },
  {
    id: 'maize-downy-mildew',
    name: 'Downy Mildew',
    crop: 'Maize',
    pathogenType: 'Fungal',
    symptoms: ['Chlorotic stripes on leaves', 'White fluffy growth on lower leaf surface', 'Leaf curling and twisting', 'Stunted growth', 'Excessive tillering'],
    affectedParts: ['Leaves', 'Whole plant'],
    description: 'Caused by Peronosclerospora sorghi. Major disease in tropical and subtropical regions. Seed-borne and soil-borne pathogen.',
    treatment: {
      immediate: 'Apply Metalaxyl + Mancozeb spray. Remove infected plants.',
      organic: 'Seed treatment with Trichoderma viride. Apply neem cake to soil. Use resistant local varieties.',
      chemical: 'Metalaxyl 8% + Mancozeb 64% WP at 2.5 g/L spray. Seed treatment with Metalaxyl at 6 g/kg seed.',
      preventive: 'Use resistant varieties. Seed treatment with Metalaxyl. Early sowing. Remove sugarcane and sorghum alternate hosts.',
    },
    spreadRisk: 'Moderate to High - Airborne sporangia and seed-borne',
    economicImpact: 'Severe - Can cause 30-60% yield loss',
    matchingKeywords: ['downy', 'mildew', 'chlorotic stripe', 'white fluffy', 'tillering', 'curling', 'peronosclerospora'],
  },

  // TOMATO
  {
    id: 'tomato-early-blight',
    name: 'Early Blight',
    crop: 'Tomato',
    pathogenType: 'Fungal',
    symptoms: ['Dark brown concentric ring lesions (target spots)', 'Yellowing of surrounding leaf tissue', 'Lesions on older leaves first', 'Stem cankers with dark lesions', 'Fruit rot with leathery dark spots'],
    affectedParts: ['Leaves', 'Stems', 'Fruits'],
    description: 'Caused by Alternaria solani. One of the most common tomato diseases. Favored by warm temperatures (24-29°C) and alternating wet-dry periods.',
    treatment: {
      immediate: 'Remove infected lower leaves. Apply Mancozeb 75 WP at 2.5 g/L immediately.',
      organic: 'Spray Bacillus subtilis-based biofungicide. Apply neem oil (2%) + potassium bicarbonate. Use copper hydroxide (organic approved).',
      chemical: 'Mancozeb 75 WP at 2.5 g/L or Chlorothalonil 75 WP at 2 g/L or Azoxystrobin 23 SC at 1 mL/L. Alternate fungicides every 7-10 days.',
      preventive: 'Use certified disease-free seed. 3-year crop rotation. Stake plants for air circulation. Mulch to prevent soil splash. Drip irrigation instead of overhead.',
    },
    spreadRisk: 'High - Spreads via spores in rain splash and wind',
    economicImpact: 'Moderate to Severe - Can cause 50-80% yield loss',
    matchingKeywords: ['early blight', 'target spot', 'concentric', 'alternaria', 'ring', 'dark brown', 'leathery'],
  },
  {
    id: 'tomato-late-blight',
    name: 'Late Blight',
    crop: 'Tomato',
    pathogenType: 'Fungal',
    symptoms: ['Water-soaked dark green patches on leaves', 'White fuzzy growth on leaf undersides', 'Rapid browning and wilting of foliage', 'Brown firm rot on fruits', 'Entire plant collapse in days'],
    affectedParts: ['Leaves', 'Stems', 'Fruits', 'Whole plant'],
    description: 'Caused by Phytophthora infestans. The same pathogen that caused the Irish Potato Famine. Most destructive tomato disease, can destroy entire crop in 7-10 days.',
    treatment: {
      immediate: 'Destroy all infected plant material. Apply Metalaxyl + Mancozeb immediately. Quarantine affected area.',
      organic: 'Apply copper hydroxide (Kocide 3000) at 2 g/L. Use Bacillus subtilis-based products. Destroy all infected debris.',
      chemical: 'Metalaxyl 8% + Mancozeb 64% WP at 2.5 g/L or Cymoxanil + Mancozeb at 3 g/L or Fosetyl-Aluminium at 2.5 g/L.',
      preventive: 'Use resistant varieties. Avoid overhead irrigation. Ensure good air circulation. Monitor weather for cool wet periods. Remove volunteer plants.',
    },
    spreadRisk: 'Very High - Can devastate entire fields within a week under favorable conditions',
    economicImpact: 'Critical - Total crop loss possible within 10 days',
    matchingKeywords: ['late blight', 'water-soaked', 'fuzzy white', 'phytophthora', 'rapid wilt', 'brown rot', 'collapse'],
  },
  {
    id: 'tomato-leaf-curl',
    name: 'Tomato Leaf Curl Virus',
    crop: 'Tomato',
    pathogenType: 'Viral',
    symptoms: ['Upward curling of leaf margins', 'Yellowing of leaves (chlorosis)', 'Stunted plant growth', 'Reduced fruit size and number', 'Thickened and leathery leaves'],
    affectedParts: ['Leaves', 'Whole plant', 'Fruits'],
    description: 'Caused by Tomato leaf curl virus (ToLCV), transmitted by whitefly (Bemisia tabaci). Most damaging viral disease of tomato in India, particularly Karnataka.',
    treatment: {
      immediate: 'Remove and destroy infected plants. Install yellow sticky traps. Apply Imidacloprid for whitefly control.',
      organic: 'Install yellow sticky traps (20/ha). Use neem oil (2%) spray for whiteflies. Grow marigold as trap crop. Apply NSKE 5% spray.',
      chemical: 'Imidacloprid 17.8 SL at 2 mL/L or Thiamethoxam 25 WG at 0.4 g/L or Acetamiprid 20 SP at 0.2 g/L for whitefly control.',
      preventive: 'Use resistant varieties (Arka Samrat, Arka Rakshak). Raise seedlings under net house. Use whitefly-proof nursery nets. Destroy crop residues. Crop-free period of 2 months.',
    },
    spreadRisk: 'Very High - Whiteflies spread virus rapidly across fields',
    economicImpact: 'Severe to Critical - Can cause 60-100% yield loss',
    matchingKeywords: ['leaf curl', 'curl', 'yellow', 'whitefly', 'viral', 'stunted', 'thickened', 'chlorosis'],
  },
  {
    id: 'tomato-bacterial-wilt',
    name: 'Bacterial Wilt',
    crop: 'Tomato',
    pathogenType: 'Bacterial',
    symptoms: ['Sudden wilting without yellowing', 'Brown vascular discoloration', 'Bacterial ooze from cut stem in water', 'Plants wilt and die rapidly', 'White milky stream from cut stem'],
    affectedParts: ['Whole plant', 'Stems', 'Roots'],
    description: 'Caused by Ralstonia solanacearum. Soil-borne pathogen that thrives in warm (28-35°C), wet conditions. Major problem in Karnataka tomato-growing regions.',
    treatment: {
      immediate: 'Remove entire infected plants with soil ball. Drench soil with Copper hydroxide at 2 g/L.',
      organic: 'Apply Pseudomonas fluorescens to soil. Use Trichoderma viride as soil amendment. Solarize soil during summer. Apply neem cake.',
      chemical: 'Soil drench with Copper hydroxide 77 WP at 2.5 g/L or Streptocycline at 0.5 g/10L. Bleach solution for tools.',
      preventive: 'Graft onto resistant rootstocks. 3-4 year crop rotation. Raise beds for drainage. Avoid injury to roots. Solarize soil with plastic mulch in summer.',
    },
    spreadRisk: 'High - Soil-borne and spreads through irrigation water',
    economicImpact: 'Severe - Can cause 80-100% crop loss',
    matchingKeywords: ['bacterial wilt', 'sudden wilt', 'ooze', 'milky', 'ralstonia', 'vascular', 'brown'],
  },

  // POTATO
  {
    id: 'potato-late-blight',
    name: 'Late Blight',
    crop: 'Potato',
    pathogenType: 'Fungal',
    symptoms: ['Dark water-soaked lesions on leaf tips and edges', 'White mold growth on leaf undersides', 'Brown firm rot spreading into tubers', 'Tubers show reddish-brown dry rot', 'Rapid vine kill'],
    affectedParts: ['Leaves', 'Stems', 'Tubers'],
    description: 'Caused by Phytophthora infestans. The historic Irish famine disease. Most important potato disease globally. Favored by cool moist conditions.',
    treatment: {
      immediate: 'Destroy infected foliage. Harvest only after vine death. Apply Metalaxyl + Mancozeb immediately.',
      organic: 'Copper hydroxide spray at 2 g/L. Destroy all cull piles. Use resistant varieties. Harvest in dry conditions.',
      chemical: 'Metalaxyl 8% + Mancozeb 64% WP at 2.5 g/L or Cymoxanil + Mancozeb at 3 g/L or Fluopicolide + Propamocarb.',
      preventive: 'Use certified disease-free seed tubers. Hill up rows to protect tubers. Destroy volunteer plants. Fungicide sprays before disease onset. Proper storage at 3-4°C.',
    },
    spreadRisk: 'Very High - Spreads rapidly in cool wet weather',
    economicImpact: 'Critical - Can cause complete crop loss and storage rot',
    matchingKeywords: ['late blight', 'water-soaked', 'white mold', 'tuber rot', 'reddish-brown', 'phytophthora', 'vine kill'],
  },
  {
    id: 'potato-early-blight',
    name: 'Early Blight',
    crop: 'Potato',
    pathogenType: 'Fungal',
    symptoms: ['Dark brown target-like spots with concentric rings', 'Yellowing between spots', 'Lesions on older leaves first', 'Tuber lesions - dark, dry, leathery', 'Premature defoliation'],
    affectedParts: ['Leaves', 'Tubers'],
    description: 'Caused by Alternaria solani. Common in maturing crops. More severe under stress (nutrient deficiency, drought).',
    treatment: {
      immediate: 'Apply Mancozeb 75 WP at 2.5 g/L. Remove severely infected lower foliage.',
      organic: 'Bacillus subtilis-based spray. Neem oil (2%) application. Maintain adequate soil moisture and fertility.',
      chemical: 'Mancozeb 75 WP at 2.5 g/L or Chlorothalonil 75 WP at 2 g/L or Azoxystrobin 23 SC at 1 mL/L.',
      preventive: 'Maintain plant vigor with adequate nutrition. Crop rotation. Hilling to protect tubers. Destroy infected vines after harvest.',
    },
    spreadRisk: 'Moderate - Spreads via spores in rain and wind',
    economicImpact: 'Moderate - Can cause 20-40% yield loss',
    matchingKeywords: ['early blight', 'target', 'concentric', 'alternaria', 'leathery tuber', 'defoliation'],
  },

  // COTTON
  {
    id: 'cotton-blight',
    name: 'Bacterial Blight',
    crop: 'Cotton',
    pathogenType: 'Bacterial',
    symptoms: ['Angular water-soaked lesions on leaves', 'Lesions become brown to black', 'Dark lesions along leaf veins', 'Black arm symptom on stems and petioles', 'Boll rot with black sunken lesions'],
    affectedParts: ['Leaves', 'Stems', 'Bolls', 'Petioles'],
    description: 'Caused by Xanthomonas citri pv. malvacearum. Seed-borne disease. Most important bacterial disease of cotton in India.',
    treatment: {
      immediate: 'Apply Streptocycline (0.5 g/10L) + Copper oxychloride (2.5 g/L). Remove infected plant parts.',
      organic: 'Treat seeds with hot water (56°C for 10 min). Apply Pseudomonas fluorescens spray. Remove and destroy infected debris.',
      chemical: 'Streptocycline (0.5 g/10L) + Copper oxychloride (2.5 g/L) spray. Carbendazim seed treatment at 2 g/kg.',
      preventive: 'Use acid-delinted certified seeds. Grow resistant varieties (Suraj, NH 615). Avoid overhead irrigation. Destroy infected crop residues.',
    },
    spreadRisk: 'High - Seed-borne and spreads through rain splash',
    economicImpact: 'Moderate to Severe - Can cause 20-50% yield loss',
    matchingKeywords: ['angular', 'bacterial blight', 'black arm', 'xanthomonas', 'boll rot', 'water-soaked', 'cotton'],
  },
  {
    id: 'cotton-wilt',
    name: 'Fusarium Wilt',
    crop: 'Cotton',
    pathogenType: 'Fungal',
    symptoms: ['Yellowing of leaves on one side of plant', 'Wilting of lower leaves first', 'Brown vascular discoloration in stem', 'Stunting', 'Defoliation and plant death'],
    affectedParts: ['Whole plant', 'Roots', 'Stems'],
    description: 'Caused by Fusarium oxysporum f. sp. vasinfectum. Soil-borne pathogen that can survive for many years. Serious in black cotton soils of Karnataka.',
    treatment: {
      immediate: 'Remove and destroy infected plants. Drench with Carbendazim at 1 g/L.',
      organic: 'Apply Trichoderma viride to soil at planting. Use neem cake as basal dose. Solarize soil during summer.',
      chemical: 'Carbendazim 50 WP soil drench at 1 g/L. Seed treatment with Carboxin + Thiram at 3 g/kg.',
      preventive: 'Use resistant varieties. Crop rotation with non-hosts. Avoid excessive irrigation. Apply organic amendments.',
    },
    spreadRisk: 'Moderate - Soil-borne, spreads through irrigation and contaminated soil',
    economicImpact: 'Severe - Can cause 30-80% yield loss in susceptible varieties',
    matchingKeywords: ['fusarium', 'wilt', 'yellowing', 'vascular', 'stunting', 'defoliation', 'brown discoloration'],
  },

  // SOYBEAN
  {
    id: 'soybean-rust',
    name: 'Soybean Rust',
    crop: 'Soybean',
    pathogenType: 'Fungal',
    symptoms: ['Small tan to dark brown pustules on lower leaf surface', 'Chlorotic spots on upper leaf surface', 'Premature defoliation', 'Reduced pod and seed size', 'Rust-colored powder on leaves'],
    affectedParts: ['Leaves', 'Pods'],
    description: 'Caused by Phakopsora pachyrhizi (Asian soybean rust). Favored by moderate temperatures and prolonged leaf wetness.',
    treatment: {
      immediate: 'Apply Triazole fungicide (Propiconazole or Tebuconazole) immediately upon detection.',
      organic: 'Apply Sulphur-based products. Use resistant varieties. Early planting to escape disease.',
      chemical: 'Propiconazole 25 EC at 1 mL/L or Tebuconazole 25.9 EC at 1 mL/L or Azoxystrobin 23 SC at 1 mL/L.',
      preventive: 'Use resistant varieties. Early sowing. Scout fields regularly. Fungicide application at R1-R3 growth stage.',
    },
    spreadRisk: 'High - Wind-borne spores can travel long distances',
    economicImpact: 'Severe - Can cause 40-80% yield loss',
    matchingKeywords: ['rust', 'pustule', 'tan', 'defoliation', 'phakopsora', 'chlorotic', 'powder'],
  },
  {
    id: 'soybean-yellow-mosaic',
    name: 'Yellow Mosaic Virus',
    crop: 'Soybean',
    pathogenType: 'Viral',
    symptoms: ['Bright yellow mosaic pattern on leaves', 'Yellow patches between green veins', 'Leaf curling and puckering', 'Stunted growth', 'Reduced pod formation'],
    affectedParts: ['Leaves', 'Whole plant', 'Pods'],
    description: 'Caused by Mungbean yellow mosaic virus, transmitted by whitefly (Bemisia tabaci). Major constraint in soybean production in India.',
    treatment: {
      immediate: 'Remove infected plants. Control whitefly vector with insecticide. Install yellow sticky traps.',
      organic: 'Use yellow sticky traps (20/ha). Neem oil (2%) for whitefly control. Grow resistant varieties. Marigold as trap crop.',
      chemical: 'Imidacloprid 17.8 SL at 2 mL/L or Thiamethoxam 25 WG at 0.4 g/L for whitefly control.',
      preventive: 'Use resistant varieties (JS 335, JS 95-60). Early sowing. Whitefly-proof nursery. Destroy crop residues.',
    },
    spreadRisk: 'High - Whitefly vector spreads rapidly',
    economicImpact: 'Severe - Can cause 50-100% yield loss',
    matchingKeywords: ['yellow mosaic', 'mosaic', 'puckering', 'whitefly', 'viral', 'curling'],
  },

  // SUGARCANE
  {
    id: 'sugarcane-red-rot',
    name: 'Red Rot',
    crop: 'Sugarcane',
    pathogenType: 'Fungal',
    symptoms: ['Reddening of internal tissue (setts)', 'White patches within red areas', 'Splitting of canes', 'Shrinking of canes', 'Foul odor from infected canes'],
    affectedParts: ['Stems (canes)', 'Setts', 'Leaves'],
    description: 'Caused by Colletotrichum falcatum. Most destructive disease of sugarcane in India, particularly in Karnataka and Tamil Nadu.',
    treatment: {
      immediate: 'Remove and burn infected clumps. Avoid using infected setts for planting.',
      organic: 'Use resistant varieties. Treat setts with Trichoderma viride suspension. Hot water treatment of setts (52°C for 30 min).',
      chemical: 'Sett treatment with Carbendazim 50 WP at 0.1% for 15 min before planting. Bavistin at 0.1% sett dip.',
      preventive: 'Use resistant varieties (Co 86032, Co 62175). Select healthy setts from disease-free crop. Ratoon management. Avoid waterlogging.',
    },
    spreadRisk: 'High - Spreads through infected setts and irrigation water',
    economicImpact: 'Severe - Can cause 30-80% yield loss and sugar recovery reduction',
    matchingKeywords: ['red rot', 'reddening', 'white patches', 'split', 'foul', 'colletotrichum', 'shrink'],
  },
  {
    id: 'sugarcane-smut',
    name: 'Sugarcane Smut',
    crop: 'Sugarcane',
    pathogenType: 'Fungal',
    symptoms: ['Long black whip-like structure from growing point', 'Black powdery mass of spores', 'Stunted thin canes', 'Excessive tillering with thin canes', 'Grassy appearance of affected stools'],
    affectedParts: ['Growing point', 'Whole plant'],
    description: 'Caused by Sporisorium scitamineum. Easily identified by the characteristic whip-like smut sori emerging from the growing point.',
    treatment: {
      immediate: 'Rogue out smutted canes before whip opens. Remove entire stool including roots.',
      organic: 'Hot water treatment of setts at 52°C for 30 min. Use resistant varieties. Apply Trichoderma-based formulations.',
      chemical: 'Sett treatment with Carbendazim 50 WP at 0.1%. Foliar spray of Propiconazole at 1 mL/L.',
      preventive: 'Use resistant varieties. Select setts from smut-free fields. Hot water treatment of setts. Rogue smutted canes regularly. Avoid ratooning of infected crops.',
    },
    spreadRisk: 'High - Wind-borne spores and infected setts',
    economicImpact: 'Severe - Can cause 20-50% yield loss',
    matchingKeywords: ['smut', 'whip', 'black', 'powdery', 'stunted', 'grassy', 'sporisorium'],
  },

  // NUTRIENT DEFICIENCIES
  {
    id: 'rice-nitrogen-deficiency',
    name: 'Nitrogen Deficiency',
    crop: 'Rice',
    pathogenType: 'Nutrient Deficiency',
    symptoms: ['Pale yellow-green leaves', 'Stunted growth', 'Reduced tillering', 'Older leaves affected first', 'V-shaped yellowing from leaf tip'],
    affectedParts: ['Leaves', 'Whole plant'],
    description: 'Most common nutrient deficiency in rice. Nitrogen is mobile in the plant, so symptoms appear first on older leaves.',
    treatment: {
      immediate: 'Apply urea at 25-30 kg/ha as top dressing. Foliar spray of urea 2%.',
      organic: 'Apply farmyard manure (FYM) at 10 t/ha. Green manuring with Dhaincha. Apply neem-coated urea for slow release. Use Azolla as biofertilizer.',
      chemical: 'Urea at 25-30 kg/ha top dressing. Apply DAP (Di-ammonium phosphate) if P is also deficient. Foliar spray of urea 2%.',
      preventive: 'Soil testing before planting. Split application of nitrogen (basal + 2 top dressings). Use LCC (Leaf Color Chart) for need-based application. Green manuring.',
    },
    spreadRisk: 'Low - Not infectious but can affect large areas with poor soil',
    economicImpact: 'Moderate - Can cause 20-40% yield reduction if uncorrected',
    matchingKeywords: ['nitrogen', 'pale', 'yellow-green', 'stunted', 'reduced tillering', 'v-shaped'],
  },
  {
    id: 'tomato-blossom-end-rot',
    name: 'Blossom End Rot',
    crop: 'Tomato',
    pathogenType: 'Nutrient Deficiency',
    symptoms: ['Dark brown sunken spots at blossom end of fruit', 'Leathery blackened area at fruit bottom', 'Fruit remains firm', 'Secondary mold growth on lesion', 'Fruit ripens prematurely'],
    affectedParts: ['Fruits'],
    description: 'Caused by calcium deficiency, often exacerbated by inconsistent watering. Not infectious but can affect many plants simultaneously.',
    treatment: {
      immediate: 'Apply calcium chloride foliar spray at 5 g/L. Ensure consistent soil moisture.',
      organic: 'Apply lime or gypsum to soil. Use bone meal as calcium source. Mulch to maintain soil moisture. Avoid ammonium fertilizers.',
      chemical: 'Calcium chloride foliar spray at 5 g/L. Apply gypsum (CaSO4) at 500 kg/ha to soil. Use calcium nitrate as fertilizer source.',
      preventive: 'Maintain consistent soil moisture. Apply gypsum at planting. Avoid excessive potassium fertilization. Use drip irrigation. Test soil pH and calcium levels.',
    },
    spreadRisk: 'Low - Not infectious but conditions affect many plants',
    economicImpact: 'Moderate - Can affect 20-50% of fruits',
    matchingKeywords: ['blossom end rot', 'calcium', 'sunken', 'bottom', 'leathery', 'blackened'],
  },
  {
    id: 'cotton-boll-rot',
    name: 'Boll Rot',
    crop: 'Cotton',
    pathogenType: 'Fungal',
    symptoms: ['Water-soaked lesions on bolls', 'Bolls turning brown or black', 'Internal lint and seeds rotting', 'Pink or white mold/mycelium inside bolls', 'Premature boll opening'],
    affectedParts: ['Bolls', 'Leaves', 'Stems'],
    description: 'Boll Rot is caused by a fungal/bacterial complex (Fusarium, Colletotrichum, etc.) that infects cotton bolls, destroying lint and seeds and causing significant fiber loss.',
    treatment: {
      immediate: 'Remove and destroy infected bolls immediately. Apply Copper Oxychloride spray.',
      organic: 'Maintain proper plant spacing for air circulation. Avoid excessive nitrogen fertilizer.',
      chemical: 'Copper Oxychloride 50% WP at 3 g/L or Mancozeb 75% WP at 2.5 g/L or Thiophanate-methyl 70% WP at 1 g/L.',
      preventive: 'Use resistant varieties. Control insect vectors (bollworms) that damage bolls. Ensure clean tillage.',
    },
    spreadRisk: 'High - Spreads rapidly under high humidity and rainfall',
    economicImpact: 'Severe - Directly destroys the harvestable lint and seeds',
    matchingKeywords: ['boll rot', 'rot', 'cotton boll', 'decaying boll', 'fungal complex'],
  },
  {
    id: 'wheat-brown-rust',
    name: 'Brown Rust',
    crop: 'Wheat',
    pathogenType: 'Fungal',
    symptoms: ['Orange-brown pustules on upper leaves', 'Oval to round pustules scattered randomly', 'Yellow chlorotic halo around pustules', 'Early leaf drying and shriveled grains'],
    affectedParts: ['Leaves', 'Leaf sheaths', 'Heads'],
    description: 'Caused by Puccinia triticina (also known as leaf rust), it produces orange-brown pustules on wheat leaves, causing reduced grain size and weight.',
    treatment: {
      immediate: 'Apply Propiconazole 25% EC at 1 mL/L spray at first appearance of symptoms.',
      organic: 'Grow resistant/tolerant wheat varieties. Apply Sulphur 80% WP at 3 g/L.',
      chemical: 'Propiconazole 25% EC at 1 mL/L or Tebuconazole 25.9% EC at 1 mL/L or Mancozeb 75% WP at 2.5 g/L.',
      preventive: 'Sow crop on time (avoid late sowing). Monitor crop from tillering stage. Remove volunteer plants.',
    },
    spreadRisk: 'High - Wind-borne spores can travel long distances quickly',
    economicImpact: 'Severe - Can cause substantial reduction in grain weight',
    matchingKeywords: ['brown rust', 'leaf rust', 'orange pustules', 'puccinia triticina', 'halo'],
  },
  {
    id: 'wheat-smut',
    name: 'Wheat Smut',
    crop: 'Wheat',
    pathogenType: 'Fungal',
    symptoms: ['Wheat ears replaced by black powdery spores', 'Infected ears emerge earlier than healthy ones', 'Spores easily blow away leaving bare stems', 'No visible symptoms on foliage before flowering'],
    affectedParts: ['Heads', 'Ears', 'Grains'],
    description: 'Caused by Ustilago tritici (loose smut), it is a seed-borne disease that replaces healthy grains with a black powdery mass of fungal spores.',
    treatment: {
      immediate: 'Rogue and destroy infected ears immediately before spore dispersal.',
      organic: 'Perform hot water seed treatment (49°C for 20 minutes) followed by drying before sowing.',
      chemical: 'Seed treatment with Carboxin 37.5% + Thiram 37.5% DS at 3 g/kg seed or Tebuconazole 2% DS at 1.5 g/kg seed.',
      preventive: 'Use certified disease-free seeds. Grow resistant wheat cultivars. Avoid seed source from infected fields.',
    },
    spreadRisk: 'Moderate to High - Spores spread by wind during the flowering stage',
    economicImpact: 'Severe - Completely destroys infected wheat heads, resulting in 100% loss per affected head',
    matchingKeywords: ['smut', 'loose smut', 'black powder', 'ustilago', 'spore mass', 'ear'],
  },
  {
    id: 'maize-southern-rust',
    name: 'Southern Rust',
    crop: 'Maize',
    pathogenType: 'Fungal',
    symptoms: ['Small circular orange-red pustules on leaves', 'Densely packed pustules giving dusty orange look', 'Pustules predominantly on upper leaf surface', 'Premature leaf death under high humidity'],
    affectedParts: ['Leaves', 'Leaf sheaths'],
    description: 'Caused by Puccinia polysora, Southern Rust thrives in warm, humid weather and forms dusty orange-red pustules on maize foliage, causing rapid defoliation.',
    treatment: {
      immediate: 'Apply Propiconazole 25% EC at 1 mL/L spray at first pustule appearance.',
      organic: 'Optimize crop density for better airflow. Avoid excessive nitrogen application.',
      chemical: 'Propiconazole 25% EC at 1 mL/L or Tebuconazole 25.9% EC at 1 mL/L or Azoxystrobin + Propiconazole pre-mix.',
      preventive: 'Plant resistant hybrids. Sowing early avoids peak humidity periods. Regularly monitor field from V6 stage.',
    },
    spreadRisk: 'High - Airborne spores spread rapidly under hot, humid conditions',
    economicImpact: 'Severe - Rapidly defoliates leaves, causing significant lodging and yield reduction',
    matchingKeywords: ['southern rust', 'pustules', 'orange dust', 'puccinia polysora', 'maize rust'],
  },
  {
    id: 'maize-physoderma',
    name: 'Physoderma Brown Spot',
    crop: 'Maize',
    pathogenType: 'Fungal',
    symptoms: ['Small yellow-brown spots on leaves and sheaths', 'Dark purple-brown spots on leaf midrib and stalk', 'Spots arranged in bands across the leaf blade', 'Stalk rot leading to stalk breakage'],
    affectedParts: ['Leaves', 'Leaf sheaths', 'Stalks', 'Midribs'],
    description: 'Caused by Physoderma maydis, this disease produces bands of yellow-brown lesions across leaf blades and purple-black spots on leaf midribs.',
    treatment: {
      immediate: 'Apply Mancozeb 75% WP at 2.5 g/L spray at first symptom appearance.',
      organic: 'Improve field drainage to eliminate standing water. Avoid overhead irrigation.',
      chemical: 'Mancozeb 75% WP at 2.5 g/L or Copper Oxychloride 50% WP at 3 g/L or Propiconazole 25% EC at 1 mL/L.',
      preventive: 'Plant tolerant hybrids. Practice crop rotation with non-maize crops. Shred crop residues after harvest.',
    },
    spreadRisk: 'Moderate - Soil-borne and spread by splashing rain or irrigation water',
    economicImpact: 'Moderate - Can cause severe lodging if stalks are infected at lower nodes',
    matchingKeywords: ['physoderma', 'brown spot', 'purple-brown', 'midrib', 'bands', 'stalk breakage'],
  },
];

export function getDiseasesByCrop(crop: CropType): Disease[] {
  return DISEASES.filter(d => d.crop === crop);
}

export function searchDiseases(crop: CropType, symptomKeywords: string[]): Disease[] {
  const cropDiseases = getDiseasesByCrop(crop);
  if (symptomKeywords.length === 0) return cropDiseases;

  return cropDiseases
    .map(disease => {
      const matchingSymptoms = disease.symptoms.filter(s =>
        symptomKeywords.some(k =>
          s.toLowerCase().includes(k.toLowerCase()) ||
          k.toLowerCase().includes(s.toLowerCase().split(' ')[0].toLowerCase())
        )
      );
      const keywordMatches = disease.matchingKeywords.filter(k =>
        symptomKeywords.some(sk => k.toLowerCase().includes(sk.toLowerCase()) || sk.toLowerCase().includes(k.toLowerCase()))
      );
      const score = (matchingSymptoms.length * 3) + (keywordMatches.length * 2);
      return { disease, score };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(item => item.disease);
}
