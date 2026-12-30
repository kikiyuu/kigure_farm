export const site = {
  name: "きぐれ農園",
  tagline: "噛むほどに、違いがわかる。シャキッと濃い、きぐれ農園のきゅうり。",
  description:
    "朝採れの新鮮きゅうりを、農園の物語とともにお届けする産直サイトです。",
  email: "info@kigure-nouen.example.com",
  phone: "000-0000-0000",
  hours: "平日 9:00〜17:00（農作業中は折り返しご連絡いたします）",
  shippingFee: 1000,
  freeShippingThreshold: 5000,
  sns: {
    x: "#",
    instagram: "#",
  },
} as const;

export const navItems = [
  { href: "/about", label: "農園紹介" },
  { href: "/products", label: "商品一覧" },
  { href: "/blog", label: "ブログ" },
  { href: "/contact", label: "お問い合わせ" },
] as const;

export type ProductCategory = "規格品" | "家庭用";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  unit: string;
  summary: string;
  description: string;
  featured?: boolean;
};

export const products: Product[] = [
  {
    slug: "asa-dore-standard",
    name: "朝採れシャキシャキきゅうり",
    category: "規格品",
    price: 980,
    unit: "家庭用パック（約500g）",
    summary: "標準サイズ。看板商品の朝採れきゅうり。",
    description:
      "朝に収穫した新鮮なきゅうりを、すぐにお届けします。シャキッとした歯ごたえと濃い味わいが特徴です。",
    featured: true,
  },
  {
    slug: "family-box",
    name: "大容量ファミリーパック",
    category: "規格品",
    price: 2480,
    unit: "箱売り（約2kg）",
    summary: "ご家族向けの箱売り。しっかり食べたい方向け。",
    description:
      "ご家庭でたっぷり楽しめる箱売りセットです。サラダや漬けもの、炒めものにもおすすめです。",
  },
  {
    slug: "magari-set",
    name: "訳あり曲がりきゅうりお得用セット",
    category: "家庭用",
    price: 780,
    unit: "お得用セット（約700g）",
    summary: "形は曲がっていても味は同じ。フードロス削減にも。",
    description:
      "規格外の曲がりきゅうりを詰め合わせたお得セット。味わいは規格品と変わりません。",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  category: "栽培日記" | "レシピ";
  date: string;
  excerpt: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "asa-dore-diary",
    title: "朝採れの一日——きゅうり畑の朝",
    category: "栽培日記",
    date: "2026-11-20",
    excerpt: "まだ涼しい朝のうちに収穫する理由と、畑で感じる季節の変わり目について。",
  },
  {
    slug: "simple-sunomono",
    title: "きゅうりの酢の物、いちばん簡単な一皿",
    category: "レシピ",
    date: "2026-11-18",
    excerpt: "シャキッとした歯ごたえを活かす、ご家庭向けのさっぱりレシピ。",
  },
  {
    slug: "magari-no-aji",
    title: "曲がりきゅうり、味は変わらない話",
    category: "栽培日記",
    date: "2026-11-10",
    excerpt: "見た目だけで分けられるきゅうりたち。フードロスと美味しさの話。",
  },
];
