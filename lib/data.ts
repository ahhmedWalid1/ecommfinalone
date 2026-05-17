export type Product = {
  id: string;
  title: string;
  category: string;
  brand: string;
  price: number;
  rating: number;
  reviews: number;
  stock: number;
  image: string;
  description: string;
  isTrending?: boolean;
  specs?: { label: string; value: string }[];
  manufacturer?: string;
};

export const categories = [
  "Audio",
  "Gaming",
  "Wearables",
  "Smart Home",
  "Laptops",
  "Accessories",
];

const baseProducts: Product[] = [
  {
    id: "nova-hx-900",
    title: "Nova HX-900 Wireless Gaming Headphones",
    category: "Audio",
    brand: "Nova",
    price: 129,
    rating: 4.8,
    reviews: 1244,
    stock: 21,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80",
    description: "Spatial audio headset with adaptive ANC and ultra-low latency mode.",
    isTrending: true,
    manufacturer: "Nova Labs, San Francisco, USA",
    specs: [
      { label: "Battery", value: "48 hours" },
      { label: "Latency", value: "22ms gaming mode" },
      { label: "Connectivity", value: "Bluetooth 5.4 + USB-C" },
    ],
  },
  {
    id: "arc-mouse-pro",
    title: "Arc Mouse Pro",
    category: "Accessories",
    brand: "Arc",
    price: 59,
    rating: 4.6,
    reviews: 742,
    stock: 84,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80",
    description: "Ergonomic precision mouse with silent clicks and USB-C fast charge.",
    specs: [
      { label: "DPI", value: "100-12000 adjustable" },
      { label: "Weight", value: "73g" },
      { label: "Battery", value: "70 days" },
    ],
    manufacturer: "Arc Input Devices, Berlin, Germany",
  },
  {
    id: "pulse-watch-5",
    title: "Pulse Watch 5",
    category: "Wearables",
    brand: "Pulse",
    price: 219,
    rating: 4.7,
    reviews: 910,
    stock: 43,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    description: "Premium smartwatch with sleep analytics and AI coaching.",
    isTrending: true,
    manufacturer: "Pulse Health Tech, Singapore",
    specs: [
      { label: "Display", value: "AMOLED 1.8 inch" },
      { label: "Water Resistance", value: "5 ATM" },
      { label: "Health Sensors", value: "HRV, SpO2, ECG" },
    ],
  },
  {
    id: "zenbook-air",
    title: "ZenBook Air 14",
    category: "Laptops",
    brand: "ZenTech",
    price: 1099,
    rating: 4.9,
    reviews: 530,
    stock: 17,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=900&q=80",
    description: "Ultra-light aluminum laptop with OLED display and AI acceleration.",
    specs: [
      { label: "CPU", value: "12-core AI processor" },
      { label: "RAM", value: "16GB LPDDR5X" },
      { label: "Storage", value: "1TB NVMe SSD" },
    ],
    manufacturer: "ZenTech Computing, Tokyo, Japan",
  },
  {
    id: "home-hub-neo",
    title: "Home Hub Neo",
    category: "Smart Home",
    brand: "Orbit",
    price: 149,
    rating: 4.5,
    reviews: 488,
    stock: 36,
    image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?auto=format&fit=crop&w=900&q=80",
    description: "Voice-first smart hub with unified control for home devices.",
    specs: [
      { label: "Assistant", value: "Nova AI voice stack" },
      { label: "Standards", value: "Matter + Zigbee + Wi-Fi" },
      { label: "Speakers", value: "2x full-range drivers" },
    ],
    manufacturer: "Orbit Smart Systems, Dubai, UAE",
  },
  {
    id: "volt-k70",
    title: "Volt K70 Mechanical Keyboard",
    category: "Gaming",
    brand: "Volt",
    price: 99,
    rating: 4.7,
    reviews: 1360,
    stock: 64,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=80",
    description: "Hot-swappable RGB keyboard tuned for pro-level responsiveness.",
    isTrending: true,
    manufacturer: "Volt Esports Gear, Stockholm, Sweden",
    specs: [
      { label: "Switches", value: "Hot-swappable linear" },
      { label: "Polling Rate", value: "8000Hz" },
      { label: "Layout", value: "75% compact" },
    ],
  },
];

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export const products: Product[] = Array.from({ length: 100 }).map((_, i) => {
  const base = baseProducts[i % baseProducts.length];
  const variant = Math.floor(i / baseProducts.length) + 1;
  const price = clamp(Math.round(base.price * (0.85 + (i % 7) * 0.06)), 19, 2499);
  const rating = clamp(Math.round((base.rating - (i % 4) * 0.1) * 10) / 10, 3.8, 5);
  const reviews = Math.max(12, base.reviews - (i % 13) * 37 + variant * 9);
  const stock = Math.max(0, base.stock + ((i % 9) - 4) * 3);
  return {
    ...base,
    id: `${base.id}-${variant}`,
    title: `${base.title} • ${variant}`,
    price,
    rating,
    reviews,
    stock,
    image: `${base.image}&sig=${i + 1}`,
    isTrending: i % 11 === 0,
  };
});

export const reviews = [
  { user: "Karim A.", rating: 5, comment: "The sound and comfort are exceptional." },
  { user: "Lina M.", rating: 4, comment: "Great value with premium build quality." },
  { user: "Omar R.", rating: 5, comment: "Fast shipping and exactly as described." },
];
