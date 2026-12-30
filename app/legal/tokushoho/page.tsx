import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "特定商取引法に基づく表記",
};

export default function TokushohoPage() {
  return (
    <>
      <PageHero eyebrow="LEGAL" title="特定商取引法に基づく表記" />
      <div className="mx-auto max-w-3xl px-5 py-16 text-sm leading-8 text-muted sm:px-8">
        <dl className="space-y-6">
          <Item term="販売業者" detail={`${site.name}（仮）`} />
          <Item term="販売責任者" detail="（準備中）" />
          <Item term="所在地" detail="（準備中）" />
          <Item term="電話番号" detail={site.phone} />
          <Item term="メールアドレス" detail={site.email} />
          <Item
            term="販売価格"
            detail="各商品ページに税込価格を表示します。"
          />
          <Item
            term="送料"
            detail={`全国一律 ${site.shippingFee.toLocaleString("ja-JP")}円（クール便想定）。${site.freeShippingThreshold.toLocaleString("ja-JP")}円以上で送料無料（沖縄・離島を除く）。`}
          />
          <Item
            term="お支払い方法"
            detail="クレジットカード / 銀行振込 / コンビニ決済（決済機能は準備中）"
          />
          <Item term="引渡し時期" detail="（準備中）" />
          <Item term="返品・交換" detail="（準備中）" />
        </dl>
      </div>
    </>
  );
}

function Item({ term, detail }: { term: string; detail: string }) {
  return (
    <div className="border-b border-line pb-4">
      <dt className="font-medium text-foreground">{term}</dt>
      <dd className="mt-2">{detail}</dd>
    </div>
  );
}
