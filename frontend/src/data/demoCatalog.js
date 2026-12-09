// Static preview dataset used ONLY when the frontend is hosted on a static host
// (such as GitHub Pages) without VITE_API_URL configured.

const IMG = {
  dumbbells: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80',
  barbell: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80',
  plates: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
  kettlebell: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=900&q=80',
  bench: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=900&q=80',
  rack: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=900&q=80',
  cable: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=900&q=80',
  treadmill: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=900&q=80',
  bike: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
  rower: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80',
  accessories: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80',
  yogaMat: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=900&q=80',
  proteinTub: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=900&q=80',
  shaker: 'https://images.unsplash.com/photo-1579722820308-d74e571900a9?auto=format&fit=crop&w=900&q=80',
  bar: 'https://images.unsplash.com/photo-1622484212850-eb596d769edc?auto=format&fit=crop&w=900&q=80',
  capsules: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=900&q=80',
  trainer1: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=80',
  trainer2: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=80',
  trainer3: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80',
  trainer4: 'https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=900&q=80',
  workout1: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?auto=format&fit=crop&w=900&q=80',
  workout2: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=900&q=80',
  workout3: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=900&q=80',
};

export const DEMO_PRODUCTS = [
  {
    _id: 'demo-p1',
    name: 'TitanPro Rubber Hex Dumbbell Set (5kg - 25kg Pair)',
    brand: 'IRON ELITE PRO',
    category: 'Dumbbells',
    categoryGroup: 'STRENGTH EQUIPMENT',
    description: 'Commercial-grade virgin rubber encased hex dumbbells with knurled chrome ergonomic handles.',
    price: 18999,
    discountPercent: 12,
    finalPrice: 16719,
    stock: 18,
    images: [IMG.dumbbells],
    specifications: [
      { label: 'Weight Range', value: '5 kg to 25 kg (Pairs)' },
      { label: 'Handle', value: 'Chrome Knurled Steel' },
    ],
    rating: 4.9,
    numReviews: 46,
    soldCount: 84,
    isFeatured: true,
  },
  {
    _id: 'demo-p2',
    name: 'Apex 20kg Olympic Power Barbell (220cm / 28mm)',
    brand: 'IRON ELITE PRO',
    category: 'Barbells',
    categoryGroup: 'STRENGTH EQUIPMENT',
    description: 'Precision-machined 190,000 PSI alloy steel Olympic barbell with dual powerlifting knurl marks.',
    price: 14499,
    discountPercent: 10,
    finalPrice: 13049,
    stock: 22,
    images: [IMG.barbell],
    specifications: [{ label: 'Load Capacity', value: '680 kg' }],
    rating: 4.8,
    numReviews: 39,
    soldCount: 62,
    isFeatured: true,
  },
  {
    _id: 'demo-p3',
    name: 'Heavy-Duty FID Adjustable Weight Bench (450kg Rated)',
    brand: 'IRON ELITE PRO',
    category: 'Weight Benches',
    categoryGroup: 'STRENGTH EQUIPMENT',
    description: 'Flat, Incline, and Decline commercial bench featuring 7 backrest angles and 3 seat positions.',
    price: 16999,
    discountPercent: 10,
    finalPrice: 15299,
    stock: 16,
    images: [IMG.bench],
    specifications: [{ label: 'Max Capacity', value: '450 kg' }],
    rating: 4.9,
    numReviews: 51,
    soldCount: 73,
    isFeatured: true,
  },
  {
    _id: 'demo-p4',
    name: 'Apex Commercial Half-Cage Power Squat Rack',
    brand: 'APEX RIGS',
    category: 'Squat Racks',
    categoryGroup: 'STRENGTH EQUIPMENT',
    description: 'Laser-cut numbered upright squat cage with multi-grip pull-up bar, J-cups, and spotter arms.',
    price: 42999,
    discountPercent: 12,
    finalPrice: 37839,
    stock: 8,
    images: [IMG.rack],
    specifications: [{ label: 'Rack Rating', value: '500 kg' }],
    rating: 4.9,
    numReviews: 24,
    soldCount: 29,
    isFeatured: true,
  },
  {
    _id: 'demo-p5',
    name: 'Strider X9 AC Motorised Commercial Treadmill (4.5 HP)',
    brand: 'PULSE MOTION',
    category: 'Treadmills',
    categoryGroup: 'CARDIO EQUIPMENT',
    description: 'High-torque 4.5 HP AC motor treadmill featuring 15% auto-incline and 22 km/h top speed.',
    price: 64999,
    discountPercent: 14,
    finalPrice: 55899,
    stock: 9,
    images: [IMG.treadmill],
    specifications: [{ label: 'Motor', value: '4.5 HP Continuous AC' }],
    rating: 4.8,
    numReviews: 31,
    soldCount: 38,
    isFeatured: true,
  },
  {
    _id: 'demo-p6',
    name: '10mm Suede Lever Powerlifting Belt',
    brand: 'IRON ELITE GEAR',
    category: 'Lifting Belts',
    categoryGroup: 'GYM ACCESSORIES',
    description: 'Competition-spec 10mm genuine suede leather belt with quick-release alloy lever buckle.',
    price: 3999,
    discountPercent: 10,
    finalPrice: 3599,
    stock: 30,
    images: [IMG.accessories],
    specifications: [{ label: 'Thickness', value: '10 mm' }],
    rating: 4.9,
    numReviews: 55,
    soldCount: 112,
    isFeatured: true,
  },
];

export const DEMO_SUPPLEMENTS = [
  {
    _id: 'demo-s1',
    name: 'Gold Standard 100% Whey Protein Concentrate (Demo)',
    brand: 'Optimum Nutrition',
    category: 'Whey Protein Concentrate',
    categoryGroup: 'PROTEIN SUPPLEMENTS',
    proteinType: 'Whey Concentrate',
    description: 'Quality whey protein blend delivering 24g protein per 30.4g scoop.',
    flavour: 'Double Rich Chocolate',
    availableFlavours: ['Double Rich Chocolate', 'Vanilla Ice Cream'],
    weight: '2 kg (4.4 lbs)',
    availableWeights: ['1 kg', '2 kg (4.4 lbs)'],
    price: 6499,
    discountPercent: 12,
    finalPrice: 5719,
    stock: 40,
    images: [IMG.proteinTub],
    ingredients: 'Whey Protein Isolate, Whey Protein Concentrate, Whey Peptides, Cocoa, Soy Lecithin.',
    nutritionFacts: {
      servingSize: '1 Rounded Scoop (30.4 g)',
      servingsPerContainer: '65',
      caloriesPerServing: '120 kcal',
      proteinPerServing: '24 g',
      carbsPerServing: '3 g',
      fatPerServing: '1.5 g',
      sugarPerServing: '1 g',
      sodiumPerServing: '50 mg',
    },
    allergenInfo: 'CONTAINS MILK AND SOY (LECITHIN).',
    directionsForUse: 'Mix 1 scoop (30.4 g) in 180-240 ml cold water or milk.',
    advisoryNotice: 'Food supplement. Consult a qualified physician or dietitian before use.',
    expiryDate: '2028-04-30',
    batchNumber: 'ON-IND-2609A',
    authenticityInfo: 'FSSAI Licensed Import | Scratch-off hologram on cap seal.',
    rating: 4.9,
    numReviews: 124,
    soldCount: 245,
    isFeatured: true,
  },
  {
    _id: 'demo-s2',
    name: 'Creapure Micronized Creatine Monohydrate (Demo)',
    brand: 'MuscleBlaze',
    category: 'Creatine Monohydrate',
    categoryGroup: 'MUSCLE BUILDING AND PERFORMANCE',
    proteinType: 'Creatine',
    description: '100% pure unflavoured micronized creatine monohydrate (200 mesh).',
    flavour: 'Unflavoured',
    availableFlavours: ['Unflavoured'],
    weight: '250 g',
    availableWeights: ['250 g', '500 g'],
    price: 1199,
    discountPercent: 15,
    finalPrice: 1019,
    stock: 70,
    images: [IMG.proteinTub],
    ingredients: '100% Micronized Creatine Monohydrate (3 g per serving).',
    nutritionFacts: {
      servingSize: '1 Level Scoop (3 g)',
      servingsPerContainer: '83',
      caloriesPerServing: '0 kcal',
      proteinPerServing: '0 g',
      carbsPerServing: '0 g',
      fatPerServing: '0 g',
      sugarPerServing: '0 g',
      sodiumPerServing: '0 mg',
    },
    allergenInfo: 'Allergen-free formula.',
    directionsForUse: 'Mix 1 level scoop (3 g) in 200-250 ml water once daily.',
    advisoryNotice: 'Maintain adequate daily hydration. Consult a doctor if pregnant or managing kidney conditions.',
    expiryDate: '2028-09-30',
    batchNumber: 'MB-CRE-2610',
    authenticityInfo: 'Batch QR verification on pack.',
    rating: 4.9,
    numReviews: 142,
    soldCount: 318,
    isFeatured: true,
  },
  {
    _id: 'demo-s3',
    name: 'HydroCharge Electrolyte & Mineral Hydration Mix (Demo)',
    brand: 'Fast&Up',
    category: 'Electrolyte Products',
    categoryGroup: 'MUSCLE BUILDING AND PERFORMANCE',
    proteinType: 'Electrolytes',
    description: 'Balanced sodium, potassium, magnesium, and calcium electrolyte powder.',
    flavour: 'Lemon Lime',
    availableFlavours: ['Lemon Lime', 'Orange'],
    weight: '400 g',
    availableWeights: ['200 g', '400 g'],
    price: 899,
    discountPercent: 10,
    finalPrice: 809,
    stock: 55,
    images: [IMG.shaker],
    ingredients: 'Dextrose, Citric Acid, Sodium Chloride, Potassium Citrate, Magnesium Carbonate.',
    nutritionFacts: {
      servingSize: '1 Scoop (10 g)',
      servingsPerContainer: '40',
      caloriesPerServing: '24 kcal',
      proteinPerServing: '0 g',
      carbsPerServing: '6 g',
      fatPerServing: '0 g',
      sugarPerServing: '5 g',
      sodiumPerServing: '360 mg',
    },
    allergenInfo: 'Allergen-free. Suitable for vegetarians.',
    directionsForUse: 'Dissolve 1 scoop (10 g) in 500 ml drinking water during or after activity.',
    advisoryNotice: 'Food supplement. Not intended to diagnose, treat, cure, or prevent any disease.',
    expiryDate: '2028-08-20',
    batchNumber: 'FU-HYD-2611',
    authenticityInfo: 'FSSAI Licensed.',
    rating: 4.8,
    numReviews: 53,
    soldCount: 152,
    isFeatured: true,
  },
  {
    _id: 'demo-s4',
    name: 'CrunchMax 20g Protein Bars (Box of 6 x 60g) (Demo)',
    brand: 'RiteBite Max Protein',
    category: 'Protein Bars',
    categoryGroup: 'POST-WORKOUT RECOVERY',
    proteinType: 'Recovery / Bar',
    description: 'Nutrient-dense snack bar made with whey protein, soy nuggets, and roasted almonds.',
    flavour: 'Choco Almond',
    availableFlavours: ['Choco Almond', 'Peanut Butter'],
    weight: '6 x 60 g',
    availableWeights: ['6 x 60 g'],
    price: 780,
    discountPercent: 10,
    finalPrice: 702,
    stock: 60,
    images: [IMG.bar],
    ingredients: 'Whey Protein Concentrate, Soy Protein Isolate, Dark Chocolate, Roasted Almonds, Rolled Oats.',
    nutritionFacts: {
      servingSize: '1 Bar (60 g)',
      servingsPerContainer: '6',
      caloriesPerServing: '232 kcal',
      proteinPerServing: '20 g',
      carbsPerServing: '22 g',
      fatPerServing: '7 g',
      sugarPerServing: '1.5 g',
      sodiumPerServing: '115 mg',
    },
    allergenInfo: 'CONTAINS MILK, SOY, TREE NUTS (ALMONDS), AND OATS.',
    directionsForUse: 'Ready to eat snack bar.',
    advisoryNotice: 'Consult a qualified nutritionist for personalized dietary planning.',
    expiryDate: '2027-09-30',
    batchNumber: 'RB-BAR-2611',
    authenticityInfo: 'Factory-sealed retail carton.',
    rating: 4.7,
    numReviews: 93,
    soldCount: 224,
    isFeatured: true,
  },
];

export const DEMO_PLANS = [
  {
    _id: 'demo-plan-1',
    name: 'STARTER MEMBERSHIP',
    durationMonths: 1,
    durationLabel: '1 Month',
    price: 999,
    tagline: 'Ideal for beginners starting a consistent gym routine.',
    features: ['Gym access', 'Basic workout guidance', 'General fitness assessment', 'Locker access subject to availability'],
    isPopular: false,
  },
  {
    _id: 'demo-plan-2',
    name: 'PRO MEMBERSHIP',
    durationMonths: 3,
    durationLabel: '3 Months',
    price: 2499,
    tagline: 'Our most popular quarterly pass for measurable momentum.',
    features: ['Full gym access', 'Workout schedule', 'Fitness assessment', 'Group training', 'Progress monitoring'],
    isPopular: true,
  },
  {
    _id: 'demo-plan-3',
    name: 'PREMIUM MEMBERSHIP',
    durationMonths: 6,
    durationLabel: '6 Months',
    price: 4499,
    tagline: 'Structured programming with personalized guidance.',
    features: ['Full gym access', 'Personal fitness consultation', 'Customized workout plan', 'Nutrition guidance', 'Group training', 'Monthly fitness assessment'],
    isPopular: false,
  },
  {
    _id: 'demo-plan-4',
    name: 'ELITE MEMBERSHIP',
    durationMonths: 12,
    durationLabel: '12 Months',
    price: 7999,
    tagline: 'Full-year transformation ecosystem with priority access.',
    features: ['Full gym access', 'Personal trainer consultation', 'Customized workout plan', 'Nutrition guidance', 'Fitness progress tracking', 'Priority support', 'Monthly fitness assessment'],
    isPopular: false,
  },
];

export const DEMO_TRAINERS = [
  {
    _id: 'demo-t1',
    name: 'Rohan Kulkarni',
    photo: IMG.trainer1,
    experienceYears: 11,
    qualifications: ['NSCA-CSCS Certified', 'Diploma in Sports Nutrition'],
    specialization: ['Strength Training', 'Bodybuilding', 'Muscle Building'],
    bio: 'Former national powerlifting medalist specializing in biomechanics and barbell strength.',
    rating: 4.9,
    hourlyRate: 1200,
    trainingPackages: [{ name: 'Single Session', price: 1200 }],
    availability: [{ day: 'Monday', slots: ['06:00 AM', '05:00 PM'] }],
  },
  {
    _id: 'demo-t2',
    name: 'Ananya Deshmukh',
    photo: IMG.trainer2,
    experienceYears: 8,
    qualifications: ['ACE Certified Personal Trainer', 'Precision Nutrition Level 1'],
    specialization: ['Weight Loss', 'Fat Loss Training', 'Functional Fitness'],
    bio: 'Dedicated to sustainable fat loss and metabolic conditioning for busy professionals.',
    rating: 4.9,
    hourlyRate: 1100,
    trainingPackages: [{ name: 'Single Session', price: 1100 }],
    availability: [{ day: 'Monday', slots: ['07:00 AM', '06:00 PM'] }],
  },
  {
    _id: 'demo-t3',
    name: 'Kabir Malhotra',
    photo: IMG.trainer3,
    experienceYears: 9,
    qualifications: ['CrossFit Level 2 Trainer', 'FMS Movement Specialist'],
    specialization: ['Core Strength Training', 'Flexibility and Mobility', 'Beginner Fitness'],
    bio: 'Movement specialist focusing on joint longevity, core stability, and beginner onboarding.',
    rating: 4.8,
    hourlyRate: 1000,
    trainingPackages: [{ name: 'Single Session', price: 1000 }],
    availability: [{ day: 'Monday', slots: ['06:30 AM', '05:30 PM'] }],
  },
  {
    _id: 'demo-t4',
    name: 'Devika Menon',
    photo: IMG.trainer4,
    experienceYears: 10,
    qualifications: ['ISSA Elite Trainer', 'IFBB Physique Prep Coach'],
    specialization: ['Bodybuilding', 'Advanced Fitness', 'Muscle Building'],
    bio: 'Competitive physique coach helping lifters break plateaus with periodized hypertrophy.',
    rating: 4.9,
    hourlyRate: 1400,
    trainingPackages: [{ name: 'Single Session', price: 1400 }],
    availability: [{ day: 'Monday', slots: ['08:00 AM', '06:00 PM'] }],
  },
];

export const DEMO_PROGRAMS = [
  { _id: 'dp1', name: 'Weight Loss Program', difficulty: 'Beginner', duration: '8 Weeks (4x/wk)', price: 6999, description: 'Metabolic strength and cardio intervals.', trainer: DEMO_TRAINERS[1], weeklySchedule: [{ day: 'Mon', focus: 'Full Body Metabolic' }, { day: 'Thu', focus: 'Upper & Core' }] },
  { _id: 'dp2', name: 'Muscle Building Program', difficulty: 'Intermediate', duration: '12 Weeks (4x/wk)', price: 8999, description: 'Upper/Lower hypertrophy progressive overload.', trainer: DEMO_TRAINERS[0], weeklySchedule: [{ day: 'Mon', focus: 'Upper Push/Pull' }, { day: 'Tue', focus: 'Lower Quads/Glutes' }] },
  { _id: 'dp3', name: 'Bodybuilding Program', difficulty: 'Advanced', duration: '12 Weeks (5x/wk)', price: 11499, description: 'High-volume 5-day physique specialization.', trainer: DEMO_TRAINERS[3], weeklySchedule: [{ day: 'Mon', focus: 'Chest & Delts' }, { day: 'Tue', focus: 'Back' }] },
  { _id: 'dp4', name: 'Strength Training', difficulty: 'Intermediate', duration: '10 Weeks (4x/wk)', price: 9499, description: 'Squat, Bench, Deadlift RPE strength cycle.', trainer: DEMO_TRAINERS[0], weeklySchedule: [{ day: 'Mon', focus: 'Squat Primary' }, { day: 'Wed', focus: 'Bench Primary' }] },
  { _id: 'dp5', name: 'Functional Fitness', difficulty: 'All Levels', duration: '8 Weeks (4x/wk)', price: 7499, description: 'Multi-planar kettlebell and conditioning flow.', trainer: DEMO_TRAINERS[1], weeklySchedule: [{ day: 'Mon', focus: 'Kettlebell & Carries' }, { day: 'Wed', focus: 'Plyometrics' }] },
  { _id: 'dp6', name: 'Beginner Fitness', difficulty: 'Beginner', duration: '6 Weeks (3x/wk)', price: 4999, description: 'Zero-intimidation technique & habit blueprint.', trainer: DEMO_TRAINERS[2], weeklySchedule: [{ day: 'Mon', focus: 'Foundations A' }, { day: 'Fri', focus: 'Foundations B' }] },
  { _id: 'dp7', name: 'Advanced Fitness', difficulty: 'Advanced', duration: '12 Weeks (5x/wk)', price: 12999, description: 'Hybrid strength + anaerobic engine training.', trainer: DEMO_TRAINERS[3], weeklySchedule: [{ day: 'Mon', focus: 'Heavy Lower' }, { day: 'Fri', focus: 'Metabolic Engine' }] },
  { _id: 'dp8', name: 'Fat Loss Training', difficulty: 'Intermediate', duration: '8 Weeks (4x/wk)', price: 7299, description: 'High-density resistance supersets + Zone 2.', trainer: DEMO_TRAINERS[1], weeklySchedule: [{ day: 'Mon', focus: 'Upper Supersets' }, { day: 'Sat', focus: 'Zone 2 & Core' }] },
  { _id: 'dp9', name: 'Core Strength Training', difficulty: 'All Levels', duration: '6 Weeks (3x/wk)', price: 4499, description: '360-degree trunk stability & bracing drills.', trainer: DEMO_TRAINERS[2], weeklySchedule: [{ day: 'Mon', focus: 'Anti-Extension' }, { day: 'Wed', focus: 'Rotational Power' }] },
  { _id: 'dp10', name: 'Flexibility and Mobility', difficulty: 'All Levels', duration: '6 Weeks (3x/wk)', price: 4299, description: 'End-range joint strength & thoracic mobility.', trainer: DEMO_TRAINERS[2], weeklySchedule: [{ day: 'Tue', focus: 'Hips & Ankles' }, { day: 'Thu', focus: 'Thoracic & Shoulders' }] },
];

export const DEMO_WORKOUTS = [
  { _id: 'dw1', name: 'Incline Dumbbell Chest Press', category: 'Chest', mediaUrl: IMG.bench, description: 'Upper chest compound press.', sets: '4 Sets', reps: '8 - 12 Reps', restPeriod: '90 Seconds', difficulty: 'Intermediate', equipmentNeeded: 'Bench & Dumbbells', instructions: ['Set bench to 30 degrees.', 'Lower dumbbells with control.', 'Press up smoothly.'] },
  { _id: 'dw2', name: 'Barbell Bent-Over Row', category: 'Back', mediaUrl: IMG.barbell, description: 'Horizontal pulling staple for mid-back & lats.', sets: '4 Sets', reps: '8 - 10 Reps', restPeriod: '90 Seconds', difficulty: 'Intermediate', equipmentNeeded: 'Barbell', instructions: ['Hinge to 45 degrees.', 'Pull bar to lower ribs.', 'Lower under control.'] },
  { _id: 'dw3', name: 'Seated Dumbbell Shoulder Press', category: 'Shoulders', mediaUrl: IMG.dumbbells, description: 'Vertical press for deltoid strength.', sets: '4 Sets', reps: '10 - 12 Reps', restPeriod: '75 Seconds', difficulty: 'Beginner', equipmentNeeded: 'Dumbbells', instructions: ['Brace core upright.', 'Press smoothly overhead.'] },
  { _id: 'dw4', name: 'Incline Dumbbell Bicep Curl', category: 'Biceps', mediaUrl: IMG.workout1, description: 'Long-head biceps stretch curl.', sets: '3 Sets', reps: '10 - 14 Reps', restPeriod: '60 Seconds', difficulty: 'Beginner', equipmentNeeded: 'Dumbbells', instructions: ['Keep upper arms vertical.', 'Curl without swinging.'] },
  { _id: 'dw5', name: 'Overhead Cable Rope Extension', category: 'Triceps', mediaUrl: IMG.cable, description: 'Continuous tension triceps long head isolation.', sets: '3 Sets', reps: '12 - 15 Reps', restPeriod: '60 Seconds', difficulty: 'Beginner', equipmentNeeded: 'Cable Machine', instructions: ['Tuck elbows forward.', 'Extend fully and control return.'] },
  { _id: 'dw6', name: 'Barbell Back Squat', category: 'Legs', mediaUrl: IMG.rack, description: 'Primary lower-body compound lift.', sets: '4 Sets', reps: '6 - 8 Reps', restPeriod: '120 Seconds', difficulty: 'Intermediate', equipmentNeeded: 'Squat Rack & Barbell', instructions: ['Brace core deeply.', 'Descend to parallel.', 'Drive through mid-foot.'] },
  { _id: 'dw7', name: 'Hanging Leg Raises', category: 'Abs', mediaUrl: IMG.workout2, description: 'Lower abdominal pelvic curl strength.', sets: '3 Sets', reps: '12 - 15 Reps', restPeriod: '60 Seconds', difficulty: 'Intermediate', equipmentNeeded: 'Pull-up Bar', instructions: ['Engage shoulders.', 'Curl pelvis upward without swinging.'] },
  { _id: 'dw8', name: 'Kettlebell Swing & Goblet Complex', category: 'Full Body', mediaUrl: IMG.kettlebell, description: 'Explosive posterior chain & squat flow.', sets: '4 Sets', reps: '12 Swings + 8 Squats', restPeriod: '75 Seconds', difficulty: 'Intermediate', equipmentNeeded: 'Kettlebell', instructions: ['Snap hips forward on swings.', 'Keep chest tall on squats.'] },
  { _id: 'dw9', name: '20-Min HIIT Rowing Protocol', category: 'Cardio', mediaUrl: IMG.rower, description: 'Anaerobic conditioning intervals.', sets: '10 Intervals', reps: '30s Sprint / 60s Easy', restPeriod: '60 Seconds', difficulty: 'Beginner', equipmentNeeded: 'Rowing Machine', instructions: ['Drive with legs first.', 'Control recovery pace.'] },
  { _id: 'dw10', name: 'Conventional Barbell Deadlift', category: 'Strength Training', mediaUrl: IMG.plates, description: 'Maximal posterior chain pull.', sets: '4 Sets', reps: '5 Reps', restPeriod: '150 Seconds', difficulty: 'Advanced', equipmentNeeded: 'Olympic Barbell & Plates', instructions: ['Pull slack out of bar.', 'Push floor away keeping bar close.'] },
];

export const DEMO_REVIEWS = [
  { _id: 'dr1', userName: 'Arjun Mehta', rating: 5, title: 'World-class racks and zero wait times', comment: 'Calibrated plates, clean locker rooms, and coaching that actually fixes your technique.' },
  { _id: 'dr2', userName: 'Priya Nair', rating: 5, title: 'Down 5 kg in 12 weeks with sustainable habits', comment: 'Ananya helped me build a realistic routine around my work schedule.' },
  { _id: 'dr3', userName: 'Siddharth Kapoor', rating: 5, title: 'Authentic supplements & commercial home gym gear', comment: 'Ordered the adjustable FID bench and Whey Isolate. Fast delivery and genuine batch codes.' },
];

export function resolveDemoGetResponse(url) {
  const [clean, queryString = ''] = url.split('?');
  const params = new URLSearchParams(queryString);

  if (clean === '/products') {
    let list = [...DEMO_PRODUCTS];
    const search = (params.get('search') || '').toLowerCase();
    const cg = params.get('categoryGroup');
    const cat = params.get('category');
    const maxPrice = Number(params.get('maxPrice') || 0);
    if (search) list = list.filter((p) => `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(search));
    if (cg && cg !== 'ALL') list = list.filter((p) => p.categoryGroup === cg);
    if (cat && cat !== 'ALL') list = list.filter((p) => p.category === cat);
    if (maxPrice > 0) list = list.filter((p) => p.finalPrice <= maxPrice);
    if (params.get('sort') === 'price_asc') list.sort((a, b) => a.finalPrice - b.finalPrice);
    if (params.get('sort') === 'price_desc') list.sort((a, b) => b.finalPrice - a.finalPrice);
    return { success: true, count: list.length, products: list };
  }
  if (clean === '/products/meta') {
    return {
      success: true,
      categories: [...new Set(DEMO_PRODUCTS.map((p) => p.category))],
      brands: [...new Set(DEMO_PRODUCTS.map((p) => p.brand))],
    };
  }
  if (clean.startsWith('/products/')) {
    const id = clean.split('/').pop();
    return { success: true, product: DEMO_PRODUCTS.find((p) => p._id === id) || DEMO_PRODUCTS[0] };
  }
  if (clean === '/supplements') {
    let list = [...DEMO_SUPPLEMENTS];
    const search = (params.get('search') || '').toLowerCase();
    const cg = params.get('categoryGroup');
    const pt = params.get('proteinType');
    const br = params.get('brand');
    const fl = params.get('flavour');
    const wt = params.get('weight');
    const maxPrice = Number(params.get('maxPrice') || 0);
    if (search) list = list.filter((s) => `${s.name} ${s.brand} ${s.flavour}`.toLowerCase().includes(search));
    if (cg && cg !== 'ALL') list = list.filter((s) => s.categoryGroup === cg);
    if (pt && pt !== 'ALL') list = list.filter((s) => s.proteinType === pt);
    if (br && br !== 'ALL') list = list.filter((s) => s.brand === br);
    if (fl && fl !== 'ALL') list = list.filter((s) => s.flavour === fl);
    if (wt && wt !== 'ALL') list = list.filter((s) => s.weight === wt);
    if (maxPrice > 0) list = list.filter((s) => s.finalPrice <= maxPrice);
    return { success: true, count: list.length, supplements: list };
  }
  if (clean === '/supplements/meta') {
    return {
      success: true,
      proteinTypes: [...new Set(DEMO_SUPPLEMENTS.map((s) => s.proteinType))],
      brands: [...new Set(DEMO_SUPPLEMENTS.map((s) => s.brand))],
      flavours: [...new Set(DEMO_SUPPLEMENTS.map((s) => s.flavour))],
      weights: [...new Set(DEMO_SUPPLEMENTS.map((s) => s.weight))],
    };
  }
  if (clean.startsWith('/supplements/')) {
    const id = clean.split('/').pop();
    return { success: true, supplement: DEMO_SUPPLEMENTS.find((s) => s._id === id) || DEMO_SUPPLEMENTS[0] };
  }
  if (clean === '/memberships/plans') return { success: true, plans: DEMO_PLANS };
  if (clean === '/training/trainers') return { success: true, trainers: DEMO_TRAINERS };
  if (clean === '/training/programs') return { success: true, programs: DEMO_PROGRAMS };
  if (clean === '/workouts') {
    let list = [...DEMO_WORKOUTS];
    const cat = params.get('category');
    const diff = params.get('difficulty');
    const search = (params.get('search') || '').toLowerCase();
    if (cat && cat !== 'ALL') list = list.filter((w) => w.category === cat);
    if (diff && diff !== 'ALL') list = list.filter((w) => w.difficulty === diff);
    if (search) list = list.filter((w) => `${w.name} ${w.description} ${w.category}`.toLowerCase().includes(search));
    return { success: true, count: list.length, workouts: list };
  }
  if (clean === '/community/reviews') return { success: true, reviews: DEMO_REVIEWS };
  return null;
}
