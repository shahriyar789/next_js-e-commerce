export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  description: string;
  specs: { label: string; value: string }[];
  features: string[];
  stock: number;
  isNew?: boolean;
  isFlashSale?: boolean;
  isBestSeller?: boolean;
};

export const categories = [
  { name: "Brake Discs", slug: "brake-discs", icon: "CircleDot" },
  { name: "Brake Pads", slug: "brake-pads", icon: "Square" },
  { name: "Clutch Plates", slug: "clutch-plates", icon: "Cog" },
  { name: "Pressure Plates", slug: "pressure-plates", icon: "Gauge" },
  { name: "Rubber Parts", slug: "rubber-parts", icon: "Shield" },
  { name: "Engine Parts", slug: "engine-parts", icon: "Zap" },
  { name: "Suspension", slug: "suspension", icon: "ArrowUpDown" },
  { name: "Filters", slug: "filters", icon: "Filter" },
  { name: "Lighting", slug: "lighting", icon: "Lightbulb" },
  { name: "Car Accessories", slug: "car-accessories", icon: "Car" },
];

export const brands = [
  "Bosch", "LuK", "Sachs", "Brembo",
  "Monroe", "NGK", "Denso", "Valeo",
];

const p = (seed: string) =>
  `https://picsum.photos/seed/${seed}/800/600`;

export const products: Product[] = [
  // BRAKE DISCS
  {
    id: "p1",
    slug: "front-brake-disc-set",
    name: "Front Brake Disc Set — Slotted & Drilled",
    brand: "Brembo",
    category: "brake-discs",
    price: 15900,
    oldPrice: 19900,
    rating: 4.9,
    reviewCount: 214,
    image: "https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?w=800",
    gallery: [
      "https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?w=800",
      p("brake2"),
    ],
    description: "High-performance slotted and drilled front brake disc set for superior heat dissipation and fade-free stopping power.",
    specs: [
      { label: "Diameter", value: "280mm" },
      { label: "Type", value: "Slotted & Drilled" },
      { label: "Material", value: "High-Carbon Cast Iron" },
      { label: "Set", value: "Front Pair" },
      { label: "Thickness", value: "22mm" },
    ],
    features: [
      "Superior heat dissipation",
      "Anti-corrosion coating",
      "Reduces brake fade",
      "OEM direct fitment",
      "Track & street tested",
    ],
    stock: 32,
    isBestSeller: true,
  },
  {
    id: "p2",
    slug: "rear-brake-disc-vented",
    name: "Rear Vented Brake Disc Set",
    brand: "Bosch",
    category: "brake-discs",
    price: 12900,
    rating: 4.7,
    reviewCount: 98,
    image: p("reardisc"),
    gallery: [p("reardisc"), p("reardisc2")],
    description: "Vented rear brake discs for improved cooling and consistent braking performance in all conditions.",
    specs: [
      { label: "Diameter", value: "260mm" },
      { label: "Type", value: "Vented" },
      { label: "Material", value: "Cast Iron" },
      { label: "Set", value: "Rear Pair" },
    ],
    features: [
      "Vented design for cooling",
      "Zinc-coated for rust protection",
      "Balanced for vibration-free braking",
      "Easy installation",
    ],
    stock: 24,
    isNew: true,
  },

  // BRAKE PADS
  {
    id: "p3",
    slug: "ceramic-brake-pads-front",
    name: "Front Ceramic Brake Pads Set",
    brand: "Bosch",
    category: "brake-pads",
    price: 5900,
    oldPrice: 7900,
    rating: 4.8,
    reviewCount: 341,
    image: p("brakepads1"),
    gallery: [p("brakepads1"), p("brakepads2")],
    description: "Premium ceramic brake pads with low dust formula, quiet operation and excellent stopping performance.",
    specs: [
      { label: "Material", value: "Ceramic Compound" },
      { label: "Position", value: "Front Axle" },
      { label: "Dust Level", value: "Very Low" },
      { label: "Noise Level", value: "Ultra Quiet" },
    ],
    features: [
      "Ceramic low-dust formula",
      "Noise-free braking",
      "Includes shims & hardware",
      "High temperature resistant",
      "OEM replacement fit",
    ],
    stock: 86,
    isBestSeller: true,
  },
  {
    id: "p4",
    slug: "rear-brake-pads-semi-metallic",
    name: "Rear Semi-Metallic Brake Pads",
    brand: "Bosch",
    category: "brake-pads",
    price: 4500,
    rating: 4.6,
    reviewCount: 189,
    image: p("brakepads3"),
    gallery: [p("brakepads3"), p("brakepads4")],
    description: "Semi-metallic rear brake pads offering aggressive bite and excellent durability for everyday driving.",
    specs: [
      { label: "Material", value: "Semi-Metallic" },
      { label: "Position", value: "Rear Axle" },
      { label: "Wear Indicator", value: "Yes" },
      { label: "Rotor Friendly", value: "Yes" },
    ],
    features: [
      "Aggressive braking bite",
      "Built-in wear indicator",
      "All-weather performance",
      "Long-lasting compound",
    ],
    stock: 54,
    isFlashSale: true,
  },

  // CLUTCH PLATES
  {
    id: "p5",
    slug: "clutch-disc-190mm",
    name: "Clutch Disc 190mm — Organic",
    brand: "LuK",
    category: "clutch-plates",
    price: 8900,
    oldPrice: 11500,
    rating: 4.7,
    reviewCount: 127,
    image: p("clutchdisc1"),
    gallery: [p("clutchdisc1"), p("clutchdisc2")],
    description: "OEM-quality organic clutch disc for smooth engagement and long service life in passenger vehicles.",
    specs: [
      { label: "Diameter", value: "190mm" },
      { label: "Spline", value: "21 x 24mm" },
      { label: "Material", value: "Organic Facing" },
      { label: "Spring Type", value: "Coil" },
    ],
    features: [
      "Smooth pedal engagement",
      "Reduced chatter on take-off",
      "Heat-resistant organic facing",
      "OEM replacement quality",
      "Extended service life",
    ],
    stock: 38,
    isBestSeller: true,
  },
  {
    id: "p6",
    slug: "clutch-disc-215mm-heavy-duty",
    name: "Heavy Duty Clutch Disc 215mm",
    brand: "Sachs",
    category: "clutch-plates",
    price: 12900,
    rating: 4.8,
    reviewCount: 74,
    image: p("clutchdisc3"),
    gallery: [p("clutchdisc3"), p("clutchdisc4")],
    description: "Heavy-duty clutch disc for high-torque engines and performance applications requiring maximum grip.",
    specs: [
      { label: "Diameter", value: "215mm" },
      { label: "Spline", value: "23 x 26mm" },
      { label: "Material", value: "Kevlar/Ceramic" },
      { label: "Torque Capacity", value: "380 Nm" },
    ],
    features: [
      "Kevlar reinforced facing",
      "High torque capacity",
      "Performance & street use",
      "Heat & wear resistant",
    ],
    stock: 19,
    isNew: true,
  },

  // PRESSURE PLATES
  {
    id: "p7",
    slug: "pressure-plate-190mm",
    name: "Clutch Pressure Plate 190mm",
    brand: "LuK",
    category: "pressure-plates",
    price: 9500,
    oldPrice: 13000,
    rating: 4.6,
    reviewCount: 88,
    image: p("pressureplate1"),
    gallery: [p("pressureplate1"), p("pressureplate2")],
    description: "Precision-engineered clutch pressure plate for consistent clamping force and long clutch life.",
    specs: [
      { label: "Diameter", value: "190mm" },
      { label: "Type", value: "Diaphragm Spring" },
      { label: "Clamp Load", value: "8,200 N" },
      { label: "Balance", value: "Factory Balanced" },
    ],
    features: [
      "Consistent clamping force",
      "Factory balanced",
      "Reduces clutch wear",
      "Diaphragm spring design",
      "Direct OEM replacement",
    ],
    stock: 27,
    isFlashSale: true,
  },
  {
    id: "p8",
    slug: "pressure-plate-215mm-performance",
    name: "Performance Pressure Plate 215mm",
    brand: "Sachs",
    category: "pressure-plates",
    price: 14500,
    rating: 4.9,
    reviewCount: 52,
    image: p("pressureplate3"),
    gallery: [p("pressureplate3"), p("pressureplate4")],
    description: "High-performance pressure plate with increased clamp load for sport and modified vehicles.",
    specs: [
      { label: "Diameter", value: "215mm" },
      { label: "Type", value: "Multi-Finger Diaphragm" },
      { label: "Clamp Load", value: "12,500 N" },
      { label: "Max RPM", value: "8,500" },
    ],
    features: [
      "Increased clamping force +30%",
      "High RPM rated",
      "Sport & track use",
      "Improved pedal feel",
    ],
    stock: 14,
    isNew: true,
  },

  // RUBBER PARTS
  {
    id: "p9",
    slug: "engine-mount-rubber-set",
    name: "Engine Mount Rubber Bushings Set",
    brand: "Monroe",
    category: "rubber-parts",
    price: 3500,
    oldPrice: 4800,
    rating: 4.5,
    reviewCount: 203,
    image: p("rubberparts1"),
    gallery: [p("rubberparts1"), p("rubberparts2")],
    description: "Heavy-duty rubber engine mount bushings to reduce vibration and noise transmission into the cabin.",
    specs: [
      { label: "Material", value: "Natural Rubber" },
      { label: "Hardness", value: "60 Shore A" },
      { label: "Set", value: "4 pieces" },
      { label: "Fitment", value: "Universal" },
    ],
    features: [
      "Reduces cabin vibration",
      "Oil & heat resistant rubber",
      "Anti-corrosion metal inserts",
      "Easy press-fit installation",
      "OEM replacement quality",
    ],
    stock: 72,
    isBestSeller: true,
  },
  {
    id: "p10",
    slug: "suspension-bushings-kit",
    name: "Suspension Control Arm Bushings Kit",
    brand: "Monroe",
    category: "rubber-parts",
    price: 5200,
    rating: 4.6,
    reviewCount: 156,
    image: p("rubberparts3"),
    gallery: [p("rubberparts3"), p("rubberparts4")],
    description: "Complete suspension control arm bushing kit for restored handling precision and reduced steering play.",
    specs: [
      { label: "Material", value: "Polyurethane + Rubber" },
      { label: "Hardness", value: "70 Shore A" },
      { label: "Kit Contains", value: "8 bushings" },
      { label: "Grease", value: "Included" },
    ],
    features: [
      "Restores steering precision",
      "Reduces suspension play",
      "Polyurethane durability",
      "Pre-greased for easy install",
    ],
    stock: 45,
    isFlashSale: true,
  },
  {
    id: "p11",
    slug: "gearbox-mount-rubber",
    name: "Gearbox Mount Rubber Cushion",
    brand: "Valeo",
    category: "rubber-parts",
    price: 2800,
    rating: 4.4,
    reviewCount: 91,
    image: p("rubberparts5"),
    gallery: [p("rubberparts5"), p("rubberparts6")],
    description: "OEM-spec gearbox mount rubber cushion to eliminate gearbox vibration and drivetrain shudder.",
    specs: [
      { label: "Material", value: "Natural Rubber" },
      { label: "Type", value: "Hydraulic Damped" },
      { label: "Load Rating", value: "250 kg" },
      { label: "Fitment", value: "Universal M10 bolt" },
    ],
    features: [
      "Hydraulic damping",
      "Eliminates drivetrain shudder",
      "Heat & oil resistant",
      "Long service life",
    ],
    stock: 38,
  },

  // ENGINE PARTS
  {
    id: "p12",
    slug: "timing-belt-kit",
    name: "Timing Belt & Water Pump Kit",
    brand: "Bosch",
    category: "engine-parts",
    price: 18900,
    oldPrice: 24900,
    rating: 4.8,
    reviewCount: 178,
    image: p("engineparts1"),
    gallery: [p("engineparts1"), p("engineparts2")],
    description: "Complete timing belt replacement kit including water pump, tensioner and idler pulley for worry-free engine maintenance.",
    specs: [
      { label: "Belt Type", value: "HNBR Rubber" },
      { label: "Kit Includes", value: "Belt + Pump + Tensioner" },
      { label: "Interval", value: "60,000 km" },
      { label: "Fitment", value: "1.4–2.0L Petrol" },
    ],
    features: [
      "Complete kit — one purchase",
      "HNBR high-temp belt",
      "New water pump included",
      "OEM tensioner & idler",
      "Detailed fitting guide",
    ],
    stock: 22,
    isBestSeller: true,
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getRelated(product: Product, count = 4) {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, count)
    .concat(products.filter((p) => p.id !== product.id && p.category !== product.category))
    .slice(0, count);
}

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}