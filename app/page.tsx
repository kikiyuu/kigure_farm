import Link from "next/link";
import { blogPosts, products, site } from "@/lib/site";

export default function Home() {
  const showcase = products.slice(0, 3);
  const latestPosts = blogPosts.slice(0, 2);

  return (
    <>
      <section className="relative isolate min-h-[88vh] overflow-hidden">
        <div className="animate-hero-media absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,#cfe0d1_0%,transparent_45%),linear-gradient(160deg,var(--hero-top),var(--hero-bottom)_55%,#f7f2ea)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(250,248,244,0.55),transparent_45%)]" />

        <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-24">
          <p className="animate-fade-up font-serif text-4xl tracking-wide text-green-deep sm:text-6xl md:text-7xl">
            {site.name}
          </p>
          <h1 className="animate-fade-up-delay mt-6 max-w-xl font-serif text-2xl leading-relaxed text-foreground sm:text-3xl">
            {site.tagline}
          </h1>
          <p className="animate-fade-up-delay-2 mt-5 max-w-md text-base leading-8 text-muted sm:text-lg">
            畑の空気感と、朝採れきゅうりのおいしさを、そのまま食卓へ。
          </p>
          <div className="animate-fade-up-delay-2 mt-10 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="rounded-full bg-green px-7 py-3.5 text-base text-white transition-colors hover:bg-green-deep"
            >
              商品を見る
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-brown/25 bg-surface/70 px-7 py-3.5 text-base text-brown transition-colors hover:bg-brown-soft"
            >
              農園について
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="text-sm tracking-widest text-green">ABOUT</p>
        <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">
          生産者の顔が見える、きゅうり。
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
          きぐれ農園は、新鮮でみずみずしいきゅうりをお届けする小さな農園です。
          栽培のこだわりや畑の一日をブログでも発信しながら、そのままオンラインショップでお求めいただけます。
        </p>
        <Link
          href="/about"
          className="mt-8 inline-block text-green-deep underline decoration-green/30 underline-offset-4 transition-colors hover:decoration-green"
        >
          農園紹介を読む
        </Link>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm tracking-widest text-green">PRODUCTS</p>
              <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">
                今週のおすすめ
              </h2>
            </div>
            <Link href="/products" className="text-sm text-muted hover:text-green-deep">
              すべての商品 →
            </Link>
          </div>

          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {showcase.map((product) => (
              <li key={product.slug}>
                <Link
                  href={`/products/${product.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-line bg-background transition-shadow hover:shadow-[0_12px_40px_rgba(47,42,36,0.08)]"
                >
                  <div className="aspect-[4/3] bg-[linear-gradient(145deg,#d7e6d9,#f3ebe3)] transition-transform duration-500 group-hover:scale-[1.02]" />
                  <div className="p-5">
                    <p className="text-xs text-muted">{product.category}</p>
                    <h3 className="mt-2 font-serif text-xl leading-snug text-foreground">
                      {product.name}
                    </h3>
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
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm tracking-widest text-green">BLOG</p>
            <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">
              栽培日記とレシピ
            </h2>
          </div>
          <Link href="/blog" className="text-sm text-muted hover:text-green-deep">
            ブログ一覧 →
          </Link>
        </div>

        <ul className="mt-12 space-y-6">
          {latestPosts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="flex flex-col gap-2 border-b border-line py-6 transition-colors hover:border-green/40 sm:flex-row sm:items-baseline sm:gap-8"
              >
                <span className="shrink-0 text-sm text-muted">{post.date}</span>
                <span className="shrink-0 rounded-full bg-green-soft px-3 py-1 text-xs text-green-deep">
                  {post.category}
                </span>
                <span className="font-serif text-xl text-foreground sm:text-2xl">
                  {post.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
