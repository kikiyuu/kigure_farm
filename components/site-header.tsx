import Link from "next/link";
import { navItems, site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-8">
        <Link
          href="/"
          className="font-serif text-xl tracking-wide text-foreground transition-opacity hover:opacity-70 sm:text-2xl"
        >
          {site.name}
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="メインメニュー">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[0.95rem] text-muted transition-colors hover:text-green-deep"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/cart"
            className="rounded-full border border-green/30 bg-green-soft px-4 py-2 text-sm text-green-deep transition-colors hover:bg-green hover:text-white"
          >
            カート
          </Link>
        </nav>

        <Link
          href="/cart"
          className="rounded-full border border-green/30 bg-green-soft px-3.5 py-1.5 text-sm text-green-deep md:hidden"
        >
          カート
        </Link>
      </div>

      <nav
        className="flex gap-1 overflow-x-auto border-t border-line/70 px-4 py-2 md:hidden"
        aria-label="モバイルメニュー"
      >
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap rounded-full px-3 py-1.5 text-sm text-muted hover:bg-green-soft hover:text-green-deep"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
