import Link from "next/link";
import { navItems, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-brown-soft/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-2xl text-foreground">{site.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-7 text-muted">{site.tagline}</p>
        </div>

        <div>
          <p className="text-sm font-medium text-brown">メニュー</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-green-deep">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/cart" className="hover:text-green-deep">
                カート・ご注文
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium text-brown">ご案内</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <Link href="/legal/tokushoho" className="hover:text-green-deep">
                特定商取引法に基づく表記
              </Link>
            </li>
            <li>
              <Link href="/legal/privacy" className="hover:text-green-deep">
                プライバシーポリシー
              </Link>
            </li>
            <li>
              <a href={site.sns.instagram} className="hover:text-green-deep">
                Instagram
              </a>
            </li>
            <li>
              <a href={site.sns.x} className="hover:text-green-deep">
                X
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line/80 py-5 text-center text-xs text-muted">
        © 2026 {site.name}
      </div>
    </footer>
  );
}
