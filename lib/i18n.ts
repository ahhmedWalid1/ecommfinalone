export type Language = "en" | "ar";

type Dictionary = Record<string, { en: string; ar: string }>;

const dict: Dictionary = {
  home: { en: "Home", ar: "الرئيسية" },
  categories: { en: "Categories", ar: "الأقسام" },
  products: { en: "Products", ar: "المنتجات" },
  wishlist: { en: "Wishlist", ar: "المفضلة" },
  cart: { en: "Cart", ar: "السلة" },
  account: { en: "Account", ar: "الحساب" },
  signin: { en: "Sign in", ar: "تسجيل الدخول" },
  register: { en: "Register", ar: "إنشاء حساب" },
  viewAll: { en: "View all", ar: "عرض الكل" },
  trending: { en: "Trending", ar: "الأكثر رواجاً" },
  featured: { en: "Featured", ar: "مختارات" },
  addToCart: { en: "Add to cart", ar: "أضف للسلة" },
  view: { en: "View", ar: "عرض" },
  remove: { en: "Remove", ar: "إزالة" },
  openCollection: { en: "Open collection", ar: "فتح المجموعة" },
  help: { en: "Help", ar: "المساعدة" },
  chat: { en: "Chat", ar: "دردشة" },
};

export function t(key: keyof typeof dict, lang: Language) {
  return dict[key][lang];
}

