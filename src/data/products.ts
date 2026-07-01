export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number; // cents
  oldPrice?: number; // cents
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
  { name: "Car Care", slug: "car-care", icon: "Sparkles" },
  { name: "Car Interior", slug: "car-interior", icon: "Armchair" },
  { name: "Car Exterior", slug: "car-exterior", icon: "Car" },
  { name: "Cleaning", slug: "cleaning", icon: "SprayCan" },
  { name: "Lighting", slug: "lighting", icon: "Lightbulb" },
  { name: "Electronics", slug: "electronics", icon: "Cpu" },
  { name: "Tools", slug: "tools", icon: "Wrench" },
  { name: "Spare Parts", slug: "spare-parts", icon: "Cog" },
  { name: "Car Security", slug: "car-security", icon: "ShieldCheck" },
  { name: "Car Accessories", slug: "car-accessories", icon: "CircleDot" },
];

export const brands = [
  "Bosch",
  "MaxGrip",
  "TorquePro",
  "AeroFlow",
  "EcoBoost",
  "ProTech",
  "TitanX",
  "DynoFlex",
];

const img = (id: string) =>
  `https://images.unsplash.com/${id}?w=800&q=80&auto=format&fit=crop`;

export const products: Product[] = [
  {
    id: "p1",
    slug: "carbon-fiber-steering-wheel",
    name: "Carbon Fiber Sport Steering Wheel",
    brand: "TorquePro",
    category: "car-interior",
    price: 24900,
    oldPrice: 32900,
    rating: 4.8,
    reviewCount: 134,
    image: img("photo-1551830820-330a71b99659"),
    gallery: [
      img("photo-1551830820-330a71b99659"),
      img("photo-1503376780353-7e6692767b70"),
      img("photo-1568605117036-5fe5e7bab0b7"),
    ],
    description:
      "Premium carbon fiber steering wheel with perforated leather grip, engineered for precision handling and an aggressive cockpit feel.",
    specs: [
      { label: "Material", value: "Carbon Fiber + Leather" },
      { label: "Diameter", value: "350mm" },
      { label: "Weight", value: "1.1 kg" },
      { label: "Compatibility", value: "Universal (boss kit required)" },
    ],
    features: [
      "Perforated leather grip zones",
      "Red centerline marker",
      "Lightweight carbon construction",
      "Quick-release compatible",
    ],
    stock: 18,
    isBestSeller: true,
  },
  {
    id: "p2",
    slug: "led-headlight-conversion-kit",
    name: "LED Headlight Conversion Kit",
    brand: "AeroFlow",
    category: "lighting",
    price: 8900,
    oldPrice: 12900,
    rating: 4.6,
    reviewCount: 289,
    image: img("photo-1492144534655-ae79c964c9d7"),
    gallery: [
      img("photo-1492144534655-ae79c964c9d7"),
      img("photo-1503376780353-7e6692767b70"),
    ],
    description:
      "Ultra-bright LED conversion kit delivering 6500K daylight clarity, 300% brighter than stock halogen bulbs.",
    specs: [
      { label: "Color Temp", value: "6500K" },
      { label: "Lumens", value: "12,000 LM/pair" },
      { label: "Lifespan", value: "50,000 hours" },
      { label: "Fitment", value: "H7 / H11 / 9005 / 9006" },
    ],
    features: ["Plug & play install", "Built-in cooling fan", "IP68 waterproof", "Canbus error-free"],
    stock: 42,
    isFlashSale: true,
  },
  {
    id: "p3",
    slug: "performance-brake-disc-set",
    name: "Slotted Performance Brake Disc Set",
    brand: "Bosch",
    category: "spare-parts",
    price: 15900,
    rating: 4.9,
    reviewCount: 76,
    image: img("photo-1486262715619-67b85e0b08d3"),
    gallery: [img("photo-1486262715619-67b85e0b08d3"), img("photo-1567789884554-0b844b597180")],
    description:
      "Slotted and drilled brake discs for superior heat dissipation and consistent stopping power under heavy braking.",
    specs: [
      { label: "Diameter", value: "320mm" },
      { label: "Type", value: "Slotted & Drilled" },
      { label: "Material", value: "High-Carbon Cast Iron" },
      { label: "Set", value: "Front Pair" },
    ],
    features: ["Reduced brake fade", "Anti-corrosion coating", "OEM fitment", "Track-tested"],
    stock: 24,
    isBestSeller: true,
  },
  {
    id: "p4",
    slug: "all-terrain-alloy-wheel",
    name: "All-Terrain Forged Alloy Wheel 18\"",
    brand: "MaxGrip",
    category: "car-exterior",
    price: 32000,
    rating: 4.7,
    reviewCount: 58,
    image: img("photo-1626668893632-6f3a4466d22f"),
    gallery: [img("photo-1626668893632-6f3a4466d22f"), img("photo-1547038577-da80abbc4f19")],
    description:
      "Forged aluminum alloy wheel built for durability on and off the road, finished in matte gunmetal.",
    specs: [
      { label: "Size", value: "18 x 8.5" },
      { label: "Bolt Pattern", value: "5x108 / 5x112 / 5x114.3" },
      { label: "Finish", value: "Matte Gunmetal" },
      { label: "Load Rating", value: "750 kg" },
    ],
    features: ["Forged construction", "Corrosion resistant", "Lightweight design", "TPMS compatible"],
    stock: 12,
    isNew: true,
  },
  {
    id: "p5",
    slug: "ceramic-coating-kit",
    name: "9H Ceramic Coating Protection Kit",
    brand: "DynoFlex",
    category: "car-care",
    price: 6900,
    oldPrice: 8900,
    rating: 4.5,
    reviewCount: 412,
    image: img("photo-1605559424843-9e4c228bf1c2"),
    gallery: [img("photo-1605559424843-9e4c228bf1c2"), img("photo-1604054094723-6c0e5be8a8a5")],
    description:
      "Professional-grade 9H ceramic coating kit for a glass-like, hydrophobic finish that lasts up to 2 years.",
    specs: [
      { label: "Hardness", value: "9H" },
      { label: "Coverage", value: "Up to 3 vehicles" },
      { label: "Durability", value: "24 months" },
      { label: "Cure Time", value: "24 hours" },
    ],
    features: ["Hydrophobic finish", "UV & swirl resistant", "Deep gloss shine", "Includes applicator pads"],
    stock: 65,
    isFlashSale: true,
  },
  {
    id: "p6",
    slug: "dash-cam-4k",
    name: "4K Dual Dash Cam with Night Vision",
    brand: "ProTech",
    category: "electronics",
    price: 17900,
    oldPrice: 21900,
    rating: 4.6,
    reviewCount: 201,
    image: img("photo-1518306727298-4c17e1bf6942"),
    gallery: [img("photo-1518306727298-4c17e1bf6942"), img("photo-1486496572940-2bb2341fdbdf")],
    description:
      "Front and rear 4K dash cam with Sony Starvis night vision sensor and built-in parking mode.",
    specs: [
      { label: "Resolution", value: "4K Front / 1080p Rear" },
      { label: "Storage", value: "Up to 256GB microSD" },
      { label: "Night Vision", value: "Sony Starvis Sensor" },
      { label: "Connectivity", value: "Wi-Fi + App" },
    ],
    features: ["G-sensor collision detection", "Loop recording", "Parking mode", "GPS tracking"],
    stock: 33,
    isNew: true,
  },
  {
    id: "p7",
    slug: "leather-seat-cover-set",
    name: "Premium Leather Seat Cover Set",
    brand: "TitanX",
    category: "car-interior",
    price: 21900,
    rating: 4.4,
    reviewCount: 97,
    image: img("photo-1503736334956-4c8f8e92946d"),
    gallery: [img("photo-1503736334956-4c8f8e92946d"), img("photo-1542362567-b07e54358753")],
    description:
      "Custom-fit premium leather seat covers with breathable mesh backing and reinforced stitching.",
    specs: [
      { label: "Material", value: "PU Leather + Mesh" },
      { label: "Fitment", value: "Universal 5-seater" },
      { label: "Airbag Compatible", value: "Yes" },
      { label: "Color", value: "Black / Red Stitch" },
    ],
    features: ["Custom tailored fit", "Airbag-safe seams", "Easy install", "Machine washable covers"],
    stock: 27,
  },
  {
    id: "p8",
    slug: "torque-wrench-set",
    name: "Professional Torque Wrench Set",
    brand: "Bosch",
    category: "tools",
    price: 11900,
    rating: 4.7,
    reviewCount: 65,
    image: img("photo-1581147036324-c1c89c2c8e93"),
    gallery: [img("photo-1581147036324-c1c89c2c8e93"), img("photo-1530124566582-a618bc2615dc")],
    description:
      "Precision-calibrated torque wrench set for accurate fastening on engine and suspension components.",
    specs: [
      { label: "Torque Range", value: "10-150 Nm" },
      { label: "Drive Size", value: "1/2 inch" },
      { label: "Accuracy", value: "±4%" },
      { label: "Case", value: "Hard carrying case included" },
    ],
    features: ["Calibrated accuracy", "Reversible ratchet head", "Ergonomic grip", "Storage case"],
    stock: 40,
  },
  {
    id: "p9",
    slug: "smart-car-alarm-system",
    name: "Smart GPS Car Alarm System",
    brand: "ProTech",
    category: "car-security",
    price: 13900,
    oldPrice: 16900,
    rating: 4.5,
    reviewCount: 152,
    image: img("photo-1617814076367-b759c7d7e738"),
    gallery: [img("photo-1617814076367-b759c7d7e738"), img("photo-1593941707882-a5bba14938c7")],
    description:
      "Smartphone-controlled car alarm system with GPS tracking, remote engine start, and shock sensor alerts.",
    specs: [
      { label: "Connectivity", value: "4G + Bluetooth" },
      { label: "GPS Accuracy", value: "Within 5m" },
      { label: "Battery Backup", value: "72 hours" },
      { label: "App Support", value: "iOS / Android" },
    ],
    features: ["Real-time GPS tracking", "Remote engine start", "Shock & tilt alerts", "Geo-fencing"],
    stock: 21,
    isFlashSale: true,
  },
  {
    id: "p10",
    slug: "microfiber-detailing-towel-pack",
    name: "Microfiber Detailing Towel Pack (12-Pack)",
    brand: "DynoFlex",
    category: "cleaning",
    price: 2900,
    rating: 4.8,
    reviewCount: 521,
    image: img("photo-1607860108855-64acf2078ed9"),
    gallery: [img("photo-1607860108855-64acf2078ed9"), img("photo-1605559424843-9e4c228bf1c2")],
    description:
      "Ultra-absorbent, lint-free microfiber towels ideal for paint-safe drying, polishing, and interior detailing.",
    specs: [
      { label: "Pack Size", value: "12 towels" },
      { label: "Dimensions", value: "40 x 40 cm" },
      { label: "GSM", value: "380" },
      { label: "Material", value: "80/20 Microfiber Blend" },
    ],
    features: ["Lint-free finish", "Scratch-free on paint", "Machine washable", "Reusable 500+ washes"],
    stock: 88,
    isBestSeller: true,
  },
  {
    id: "p11",
    slug: "cold-air-intake-system",
    name: "High-Flow Cold Air Intake System",
    brand: "EcoBoost",
    category: "spare-parts",
    price: 18900,
    rating: 4.6,
    reviewCount: 88,
    image: img("photo-1486496572940-2bb2341fdbdf"),
    gallery: [img("photo-1486496572940-2bb2341fdbdf"), img("photo-1503376780353-7e6692767b70")],
    description:
      "Performance cold air intake system that increases horsepower and improves throttle response.",
    specs: [
      { label: "Material", value: "Mandrel-bent Aluminum" },
      { label: "Filter", value: "Reusable Cotton Gauze" },
      { label: "HP Gain", value: "Up to +12 HP" },
      { label: "Install Time", value: "~45 minutes" },
    ],
    features: ["Increased horsepower", "Aggressive intake sound", "Reusable filter", "No tuning required"],
    stock: 16,
    isNew: true,
  },
  {
    id: "p12",
    slug: "trunk-organizer-storage",
    name: "Foldable Trunk Organizer & Storage",
    brand: "TitanX",
    category: "car-accessories",
    price: 4500,
    oldPrice: 5900,
    rating: 4.3,
    reviewCount: 173,
    image: img("photo-1549399542-7e3f8b79c341"),
    gallery: [img("photo-1549399542-7e3f8b79c341"), img("photo-1542362567-b07e54358753")],
    description:
      "Heavy-duty foldable trunk organizer with reinforced sides and non-slip base, keeps cargo secure.",
    specs: [
      { label: "Material", value: "600D Oxford Fabric" },
      { label: "Dimensions", value: "50 x 35 x 30 cm" },
      { label: "Load Capacity", value: "25 kg" },
      { label: "Foldable", value: "Yes" },
    ],
    features: ["Collapsible design", "Non-slip base", "Reinforced handles", "Water-resistant fabric"],
    stock: 56,
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getRelated(product: Product, count = 4) {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, count)
    .concat(
      products.filter((p) => p.id !== product.id && p.category !== product.category)
    )
    .slice(0, count);
}

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    cents / 100
  );
}
