import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return { title: product?.name ?? "商品詳細" };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2">
      <div className="aspect-[4/3] rounded-3xl bg-[linear-gradient(145deg,#d7e6d9,#f3ebe3)] lg:aspect-square" />

      <div>
        <p className="text-sm text-muted">{product.category}</p>
        <h1 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">
          {product.name}
        </h1>
        <p className="mt-3 text-sm text-muted">{product.unit}</p>
        <p className="mt-6 text-2xl text-green-deep">
          ¥{product.price.toLocaleString("ja-JP")}
          <span className="ml-2 text-sm text-muted">（税込）</span>
        </p>
        <p className="mt-6 leading-8 text-muted">{product.description}</p>

        <div className="mt-10 flex flex-wrap gap-3">
          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-full bg-line px-7 py-3.5 text-muted"
            title="準備中"
          >
            カートに入れる（準備中）
          </button>
          <Link
            href="/products"
            className="rounded-full border border-line px-7 py-3.5 text-muted transition-colors hover:border-green/40 hover:text-green-deep"
          >
            一覧へ戻る
          </Link>
        </div>
        <p className="mt-4 text-sm text-muted">
          ※初期段階では購入確定は非活性です。UIのみの仮実装です。
        </p>
      </div>
    </div>
  );
}
