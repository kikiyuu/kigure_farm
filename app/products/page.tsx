import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { products } from "@/lib/site";

export const metadata: Metadata = {
  title: "商品一覧",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="PRODUCTS"
        title="商品一覧"
        description="規格品と家庭用（訳あり・曲がりきゅうり）。写真や詳細は今後差し替えます。"
      />
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.slug}>
              <Link
                href={`/products/${product.slug}`}
                className="group block overflow-hidden rounded-2xl border border-line bg-surface transition-shadow hover:shadow-[0_12px_40px_rgba(47,42,36,0.08)]"
              >
                <div className="aspect-[4/3] bg-[linear-gradient(145deg,#d7e6d9,#f3ebe3)] transition-transform duration-500 group-hover:scale-[1.02]" />
                <div className="p-5">
                  <p className="text-xs text-muted">{product.category}</p>
                  <h2 className="mt-2 font-serif text-xl text-foreground">{product.name}</h2>
                  <p className="mt-2 text-sm leading-6 text-muted">{product.summary}</p>
                  <p className="mt-4 text-green-deep">
                    ¥{product.price.toLocaleString("ja-JP")}
                    <span className="ml-1 text-xs text-muted">（税込）</span>
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
