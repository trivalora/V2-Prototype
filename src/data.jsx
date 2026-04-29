// ─── Data ─────────────────────────────────────────────────────────────────────

const GOALS = [
  {
    id: 'sleep',
    label: 'Sleep better',
    blurb: 'calms the nervous system, supports GABA',
    evidence: 'strong',
    bestFormKey: 'glycinate',
  },
  {
    id: 'stress',
    label: 'Lower stress',
    blurb: 'regulates cortisol and HPA axis',
    evidence: 'strong',
    bestFormKey: 'glycinate',
  },
  {
    id: 'cognition',
    label: 'Sharper focus',
    blurb: 'crosses blood-brain barrier; supports synapse density',
    evidence: 'moderate',
    bestFormKey: 'threonate',
  },
  {
    id: 'muscle',
    label: 'Muscle & recovery',
    blurb: 'supports ATP production and reduces cramps',
    evidence: 'strong',
    bestFormKey: 'malate',
  },
  {
    id: 'heart',
    label: 'Heart health',
    blurb: 'supports healthy rhythm and vascular tone',
    evidence: 'moderate',
    bestFormKey: 'taurate',
  },
  {
    id: 'general',
    label: 'General deficiency',
    blurb: 'the everyday baseline — fills dietary gaps',
    evidence: 'strong',
    bestFormKey: 'glycinate',
  },
];

const EVIDENCE_LEVEL = {
  strong:   { label: 'Strong evidence',   desc: 'Multiple randomized trials show consistent benefit.', bars: 3 },
  moderate: { label: 'Moderate evidence', desc: 'Several studies support this, some mixed results.',    bars: 2 },
  emerging: { label: 'Emerging evidence', desc: 'Early studies are promising but not yet conclusive.',  bars: 1 },
};

const FORMS_INFO = {
  glycinate: {
    name: 'Glycinate', formula: 'Mg(C₂H₄NO₂)₂', short: 'best absorbed, gentle on stomach', good: ['sleep', 'stress', 'general'],
    claim: 'Bound to the amino acid glycine — itself a calming neurotransmitter. High absorption, low GI upset.',
    citations: [
      { label: 'Schuette 1994 · JPEN', url: 'https://pubmed.ncbi.nlm.nih.gov/7965998/' },
      { label: 'Bannai & Kawai 2012 · Front Neurol', url: 'https://pubmed.ncbi.nlm.nih.gov/22529837/' },
    ],
  },
  threonate: {
    name: 'L-Threonate', formula: 'Mg(C₄H₇O₅)₂', short: 'the only form that reaches the brain', good: ['cognition'],
    claim: 'Discovered at MIT. Crosses the blood-brain barrier and elevates brain magnesium in animal and human studies.',
    citations: [
      { label: 'Slutsky et al. 2010 · Neuron', url: 'https://pubmed.ncbi.nlm.nih.gov/20152124/' },
      { label: 'Liu et al. 2016 · J Alzheimer\u2019s Dis', url: 'https://pubmed.ncbi.nlm.nih.gov/26519439/' },
    ],
  },
  malate: {
    name: 'Malate', formula: 'Mg(C₄H₄O₅)', short: 'energising — good for daytime use', good: ['muscle'],
    claim: 'Malic acid feeds the Krebs cycle (ATP production). Studied in fibromyalgia and muscle fatigue.',
    citations: [
      { label: 'Russell et al. 1995 · J Rheumatol', url: 'https://pubmed.ncbi.nlm.nih.gov/7473484/' },
    ],
  },
  taurate: {
    name: 'Taurate', formula: 'Mg(C₂H₆NO₃S)₂', short: 'targets heart muscle', good: ['heart'],
    claim: 'Taurine carrier concentrates magnesium in cardiac tissue; both support healthy rhythm and vascular tone.',
    citations: [
      { label: 'McCarty 1996 · Med Hypotheses', url: 'https://pubmed.ncbi.nlm.nih.gov/8692051/' },
      { label: 'Shrivastava et al. 2019 · Heart Lung Circ', url: 'https://pubmed.ncbi.nlm.nih.gov/30293930/' },
    ],
  },
  citrate: {
    name: 'Citrate', formula: 'Mg₃(C₆H₅O₇)₂', short: 'affordable, mildly laxative', good: ['general'],
    claim: 'Well absorbed (~25–30%). Commonly used short-term for constipation; fine daily baseline at moderate doses.',
    citations: [
      { label: 'Walker et al. 2003 · Magnes Res', url: 'https://pubmed.ncbi.nlm.nih.gov/14596323/' },
    ],
  },
  oxide: {
    name: 'Oxide', formula: 'MgO', short: 'cheapest but poorly absorbed', good: [],
    claim: 'Only ~4% bioavailability in human studies. Cheap per mg on the label, but most passes through unused.',
    citations: [
      { label: 'Firoz & Graber 2001 · Magnes Res', url: 'https://pubmed.ncbi.nlm.nih.gov/11794633/' },
    ],
  },
};

// Products — simplified. Keep what's decision-relevant.
// pricePerServing = total cost ÷ servings, at the cheapest retailer.
// retailers array is the actual price comparison the whole page revolves around.
const PRODUCTS = [
  {
    id: 'thorne-bisglycinate',
    brand: 'Thorne',
    name: 'Magnesium Bisglycinate',
    form: 'glycinate',
    formFactor: 'powder',
    dosePerServing: 200,      // mg elemental magnesium
    servingsPerContainer: 60,
    thirdParty: ['NSF Certified for Sport', 'USP Verified'],
    bioavailability: 'high',
    goodFor: ['sleep', 'stress', 'general'],
    whyThisOne: 'The best-researched form for sleep, at a clinically effective dose, from one of the most trusted names in the industry.',
    retailers: [
      { name: 'Thorne.com', price: 42.00, shipping: 'Free · Subscribe & save 10%', verified: true },
      { name: 'Amazon',     price: 45.00, shipping: 'Free with Prime',              verified: true },
      { name: 'iHerb',      price: 38.50, shipping: '$4 shipping',                  verified: true },
    ],
  },
  {
    id: 'pure-enc-glycinate',
    brand: 'Pure Encapsulations',
    name: 'Magnesium (Glycinate)',
    form: 'glycinate',
    formFactor: 'capsule',
    dosePerServing: 120,
    servingsPerContainer: 90,
    thirdParty: ['NSF GMP', 'Informed Sport'],
    bioavailability: 'high',
    goodFor: ['sleep', 'stress', 'general'],
    whyThisOne: 'Clean capsule format, no fillers, hypoallergenic — ideal if you take multiple supplements.',
    retailers: [
      { name: 'PureEncapsulations.com', price: 32.80, shipping: 'Free over $49',  verified: true },
      { name: 'Amazon',                 price: 29.90, shipping: 'Free with Prime', verified: true },
      { name: 'Fullscript',             price: 28.00, shipping: '$5 shipping',     verified: true },
    ],
  },
  {
    id: 'momentous-l-threonate',
    brand: 'Momentous',
    name: 'Magtein® L-Threonate',
    form: 'threonate',
    formFactor: 'capsule',
    dosePerServing: 144,
    servingsPerContainer: 30,
    thirdParty: ['NSF Certified for Sport', 'Informed Sport'],
    bioavailability: 'brain',
    goodFor: ['cognition'],
    whyThisOne: 'The only magnesium form proven to cross the blood-brain barrier — backed by the original MIT research.',
    retailers: [
      { name: 'Livemomentous.com', price: 45.00, shipping: 'Free over $75',  verified: true },
      { name: 'Amazon',            price: 49.00, shipping: 'Free with Prime', verified: true },
    ],
  },
  {
    id: 'now-malate',
    brand: 'NOW Foods',
    name: 'Magnesium Malate',
    form: 'malate',
    formFactor: 'capsule',
    dosePerServing: 180,
    servingsPerContainer: 90,
    thirdParty: ['UL GMP', 'USP Grade'],
    bioavailability: 'high',
    goodFor: ['muscle', 'general'],
    whyThisOne: 'Malic acid supports ATP — take in the morning for energy without the afternoon dip.',
    retailers: [
      { name: 'NOWFoods.com', price: 18.99, shipping: '$6 shipping',       verified: true },
      { name: 'Amazon',       price: 16.50, shipping: 'Free with Prime',    verified: true },
      { name: 'iHerb',        price: 14.80, shipping: 'Free over $20',      verified: true },
      { name: 'Vitacost',     price: 15.75, shipping: 'Free over $49',      verified: true },
    ],
  },
  {
    id: 'cardioplus-taurate',
    brand: 'Cardiovascular Research',
    name: 'Magnesium Taurate',
    form: 'taurate',
    formFactor: 'capsule',
    dosePerServing: 125,
    servingsPerContainer: 60,
    thirdParty: ['cGMP'],
    bioavailability: 'high',
    goodFor: ['heart'],
    whyThisOne: 'The taurine carrier directs magnesium specifically to cardiac tissue.',
    retailers: [
      { name: 'Amazon',    price: 14.40, shipping: 'Free with Prime', verified: true },
      { name: 'iHerb',     price: 12.90, shipping: '$4 shipping',     verified: true },
    ],
  },
  {
    id: 'doctors-best-glycinate',
    brand: "Doctor's Best",
    name: 'High Absorption Magnesium (Glycinate/Lysinate)',
    form: 'glycinate',
    formFactor: 'tablet',
    dosePerServing: 200,
    servingsPerContainer: 120,
    thirdParty: ['TRAACS® Chelated'],
    bioavailability: 'high',
    goodFor: ['sleep', 'stress', 'general'],
    whyThisOne: 'Excellent cost-per-serving on a well-chelated glycinate — the budget pick for daily use.',
    retailers: [
      { name: 'Amazon',       price: 19.99, shipping: 'Free with Prime', verified: true },
      { name: 'iHerb',        price: 17.40, shipping: 'Free over $20',   verified: true },
      { name: 'Vitacost',     price: 18.25, shipping: 'Free over $49',   verified: true },
    ],
  },
];

Object.assign(window, { GOALS, EVIDENCE_LEVEL, FORMS_INFO, PRODUCTS });
