// data/products.js
export const products = [
  {
    id: 1,
    name: "Nitrile Examination Gloves (Box of 100)",
    category: "gloves",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=400",
    description: "Powder-free, latex-free nitrile gloves for chemical handling. Superior puncture resistance and comfort.",
    featured: true,
    stock: 45,
    sku: "LAB-GL-001"
  },
  {
    id: 2,
    name: "Polypropylene Centrifuge Tubes (50ml, Pack of 50)",
    category: "tubes",
    price: 24.50,
    image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=400",
    description: "Sterile, graduated centrifuge tubes with screw caps. Ideal for sample storage and centrifugation.",
    featured: true,
    stock: 120,
    sku: "LAB-TB-002"
  },
  {
    id: 3,
    name: "Laboratory Grade Ethanol (500ml)",
    category: "chemicals",
    price: 18.75,
    image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=400",
    description: "High-purity ethanol for laboratory use. 96% concentration, suitable for disinfection and extraction.",
    featured: true,
    stock: 30,
    sku: "LAB-CH-003"
  },
  {
    id: 4,
    name: "Digital pH Meter",
    category: "instruments",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=400",
    description: "Waterproof digital pH meter with automatic calibration. Accurate readings for lab and field use.",
    featured: true,
    stock: 15,
    sku: "LAB-IN-004"
  },
  {
    id: 5,
    name: "Safety Goggles (Anti-fog)",
    category: "safety",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400",
    description: "Indirect vented safety goggles with anti-fog coating. Meets ANSI Z87.1 standards.",
    featured: false,
    stock: 200,
    sku: "LAB-SF-005"
  },
  {
    id: 6,
    name: "Glass Beakers Set (50ml, 100ml, 250ml)",
    category: "glassware",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=400",
    description: "Borosilicate glass beaker set with pour spouts. Autoclavable and chemical resistant.",
    featured: false,
    stock: 25,
    sku: "LAB-GL-006"
  },
  {
    id: 7,
    name: "Micropipette (2-20μl)",
    category: "instruments",
    price: 125.00,
    image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=400",
    description: "Single-channel adjustable micropipette with tip ejector. High accuracy and precision.",
    featured: true,
    stock: 8,
    sku: "LAB-IN-007"
  },
  {
    id: 8,
    name: "Hydrochloric Acid (1L, 1M)",
    category: "chemicals",
    price: 22.50,
    image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=400",
    description: "Standardized hydrochloric acid solution for titration and pH adjustment.",
    featured: false,
    stock: 40,
    sku: "LAB-CH-008"
  },
  {
    id: 9,
    name: "PCR Tubes (0.2ml, Pack of 500)",
    category: "tubes",
    price: 45.99,
    image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=400",
    description: "Thin-walled PCR tubes for thermal cyclers. RNase/DNase free.",
    featured: false,
    stock: 75,
    sku: "LAB-TB-009"
  },
  {
    id: 10,
    name: "Lab Coat (Cotton, White)",
    category: "safety",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400",
    description: "Professional cotton lab coat with button closure and pockets. Sizes S-XXL.",
    featured: true,
    stock: 50,
    sku: "LAB-SF-010"
  }
];

export const categories = [
  { id: "all", name: "All Products", icon: "BiCategory" },
  { id: "gloves", name: "Gloves", icon: "GiGloves" },
  { id: "tubes", name: "Tubes & Vials", icon: "BiTestTube" },
  { id: "chemicals", name: "Chemicals", icon: "GiChemicalDrop" },
  { id: "instruments", name: "Instruments", icon: "BiMicroscope" },
  { id: "safety", name: "Safety Gear", icon: "GiSafetyPin" },
  { id: "glassware", name: "Glassware", icon: "BiFlask" }
];