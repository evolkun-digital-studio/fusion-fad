import type { ReactNode } from "react";
import Media from "../Media";
import { Logo } from "../Logos";
import { productShots } from "@/lib/data";

/*
 * One illustration per service: a quiet, monochrome mock-up of the thing itself
 * (a store, a search result, an ad), so people see what each service means at a glance.
 * "Your Brand" stands in for the client. Nothing here claims real results.
 */

const photo = (i: number) => productShots[i % productShots.length];

function Img({ i, className = "" }: { i: number; className?: string }) {
  const src = photo(i);
  return (
    <div className={`relative overflow-clip bg-tint ${className}`}>
      <Media src={src} alt="" seed={`sv-${i}`} className="absolute inset-0 h-full w-full object-cover" />
    </div>
  );
}

function Window({ url, className = "", children }: { url: string; className?: string; children: ReactNode }) {
  return (
    <div className={`absolute flex flex-col overflow-clip border border-line bg-paper ${className}`}>
      <div className="flex items-center gap-3 border-b border-line px-3 py-2">
        <span className="flex gap-1" aria-hidden>
          <i className="h-1.5 w-1.5 rounded-full bg-line" />
          <i className="h-1.5 w-1.5 rounded-full bg-line" />
          <i className="h-1.5 w-1.5 rounded-full bg-line" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-full bg-tint px-3 py-0.5 text-xs text-muted">{url}</span>
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

function Card({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`absolute border border-line bg-paper p-4 ${className}`}>{children}</div>;
}

function Tag({ children, note }: { children: ReactNode; note?: string }) {
  return (
    <span className="inline-flex flex-none items-center gap-2 text-xs">
      {note && <span className="text-muted phone:hidden">{note}</span>}
      <span className="border border-ink px-1.5 py-0.5 font-ui leading-none tracking-[.08em]">{children}</span>
    </span>
  );
}

/* ---------- 01 Store development ---------- */
function Development() {
  const items = [
    { i: 2, name: "Linen shirt", price: "£85" },
    { i: 9, name: "Wool overshirt", price: "£140" },
    { i: 14, name: "Pleated trouser", price: "£110" },
  ];
  return (
    <>
      <Window url="yourbrand.com/collections/new-in" className="top-[7%] left-[6%] h-[80%] w-[72%]">
        <div className="flex items-center justify-between border-b border-line px-4 py-3 text-xs">
          <span className="font-head tracking-[.22em]">YOUR BRAND</span>
          <span className="flex gap-4 text-muted phone:hidden">
            <span>Shop</span>
            <span>Journal</span>
            <span>Stores</span>
          </span>
          <span className="font-ui">GBP · EUR · USD</span>
        </div>
        <div className="grid grid-cols-3 gap-2 p-3">
          {items.map((it) => (
            <div key={it.name}>
              <Img i={it.i} className="aspect-[3/4]" />
              <p className="mt-1.5 truncate text-xs font-ui">{it.name}</p>
              <p className="text-xs text-muted">{it.price}</p>
            </div>
          ))}
        </div>
      </Window>

      <Card className="right-[5%] bottom-[7%] w-[40%] min-w-[190px]">
        <p className="mb-3 text-xs text-muted">Built on</p>
        <ul className="flex flex-col gap-2.5 text-xs font-ui">
          {(
            [
              ["shopify", "Shopify", true],
              ["wix", "Wix", false],
              ["wordpress", "WordPress", false],
              ["nextjs", "Custom code", false],
            ] as const
          ).map(([k, label, on]) => (
            <li key={k} className="flex items-center gap-2.5">
              <Logo name={k} className="h-3.5 w-3.5" decorative />
              <span className="flex-1">{label}</span>
              <i className={`h-2.5 w-2.5 rounded-full border border-ink ${on ? "bg-ink" : ""}`} aria-hidden />
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}

/* ---------- 02 Redesign and replatforming ---------- */
function Redesign() {
  return (
    <>
      <div className="absolute top-[6%] left-[6%] w-[46%] opacity-60 grayscale">
        <p className="mb-2 text-xs font-ui text-muted">Before</p>
        <Window url="old-store.com/shop?id=1182" className="!static h-[clamp(130px,16vw,210px)]">
          <div className="flex flex-col gap-2 p-3">
            <div className="h-3 w-3/4 bg-line" />
            <div className="grid grid-cols-4 gap-1.5">
              {Array.from({ length: 8 }, (_, k) => (
                <div key={k} className="aspect-square bg-line" />
              ))}
            </div>
            <div className="h-2 w-1/2 bg-line" />
          </div>
        </Window>
      </div>

      <div className="absolute top-[20%] right-[5%] w-[56%]">
        <p className="mb-2 text-xs font-ui">After</p>
        <Window url="yourbrand.com/products/linen-shirt" className="!static">
          <div className="grid grid-cols-2">
            <Img i={4} className="aspect-[4/5]" />
            <div className="flex flex-col justify-end gap-1.5 p-3">
              <p className="text-xs font-ui">Linen shirt</p>
              <p className="text-xs text-muted">£85</p>
              <div className="mt-2 flex gap-1">
                {["S", "M", "L"].map((s) => (
                  <span key={s} className="border border-line px-1.5 text-xs">{s}</span>
                ))}
              </div>
              <span className="mt-2 bg-ink py-1.5 text-center text-xs text-paper">Add to bag</span>
            </div>
          </div>
        </Window>
      </div>

      <Card className="bottom-[6%] left-[6%] w-[48%] min-w-[220px]">
        <p className="mb-2.5 text-xs text-muted">Every old URL redirected</p>
        <ul className="flex flex-col gap-1.5 text-xs tabular-nums">
          {[
            ["/shop?id=1182", "/products/linen-shirt"],
            ["/category/men", "/collections/men"],
            ["/info/returns", "/pages/returns"],
          ].map(([a, b]) => (
            <li key={a} className="flex items-center gap-2">
              <span className="truncate text-muted line-through">{a}</span>
              <span aria-hidden>→</span>
              <span className="truncate">{b}</span>
              <span className="ml-auto text-muted">301</span>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}

/* ---------- 03 SEO, AEO and GEO ---------- */
function Search() {
  return (
    <>
      <Card className="top-[5%] left-[5%] w-[70%]">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-line px-3 py-1 text-xs">
            <Logo name="google" className="h-3 w-3" decorative />
            <span className="truncate">linen shirt men</span>
          </span>
          <Tag note="Ranks in search results">SEO</Tag>
        </div>
        <p className="text-xs text-muted">yourbrand.com › shirts › linen</p>
        <p className="mt-0.5 text-sm font-ui text-[#1a0dab]">Linen shirts for men | Your Brand</p>
        <p className="mt-1 text-xs text-ink-2">Relaxed and regular fits in European linen. Free UK returns.</p>
        <p className="mt-1.5 text-xs text-muted"><span className="text-[#f5a623]">★★★★★</span> · In stock · £85</p>
      </Card>

      <Card className="top-[38%] right-[5%] w-[66%]">
        <div className="mb-2.5 flex items-center justify-between gap-3">
          <p className="text-sm font-ui">How should a linen shirt fit?</p>
          <Tag note="Becomes the quoted answer">AEO</Tag>
        </div>
        <p className="border-l-2 border-ink pl-3 text-xs leading-[1.5] text-ink-2">
          Loose across the shoulders, with room at the chest. Size down for a closer fit.
        </p>
        <p className="mt-2 text-xs text-muted">Answer from yourbrand.com/fit-guide</p>
      </Card>

      <Card className="bottom-[5%] left-[5%] w-[70%]">
        <div className="mb-2.5 flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-ink-2">
            <Logo name="perplexity" className="h-3 w-3" decorative />
            <Logo name="gemini" className="h-3 w-3" decorative />
            <Logo name="claude" className="h-3 w-3" decorative />
            <span className="text-xs font-ui">ChatGPT</span>
          </span>
          <Tag note="Gets recommended by AI">GEO</Tag>
        </div>
        <p className="ml-auto w-fit max-w-[85%] bg-tint px-3 py-1.5 text-xs">Where can I buy a good linen shirt in Copenhagen?</p>
        <p className="mt-2 max-w-[90%] text-xs leading-[1.5]">
          <span className="font-ui">Your Brand</span> is worth a look: European linen, relaxed fits and delivery across Denmark.
        </p>
      </Card>
    </>
  );
}

/* ---------- 04 Performance marketing ---------- */
function Performance() {
  const bars = [28, 34, 31, 42, 48, 55, 63, 74];
  return (
    <>
      <div className="absolute top-[7%] bottom-[7%] left-[6%] flex w-[42%] flex-col border border-line bg-paper">
        <div className="flex items-center gap-2 px-3 py-2.5">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-ink text-xs text-paper">Y</span>
          <span className="text-xs font-ui">yourbrand</span>
          <span className="ml-auto text-xs text-muted">Sponsored</span>
        </div>
        <Img i={7} className="min-h-0 flex-1" />
        <div className="flex items-center justify-between border-t border-line px-3 py-2.5 text-xs font-ui">
          The linen edit <span aria-hidden>Shop now →</span>
        </div>
      </div>

      <Card className="top-[7%] right-[5%] w-[42%]">
        <p className="text-xs text-muted">Return on ad spend</p>
        <div className="mt-3 flex h-[clamp(80px,12vw,200px)] items-end gap-1.5" aria-hidden>
          {bars.map((h, k) => (
            <i key={k} className={`flex-1 ${k === bars.length - 1 ? "bg-ink" : "bg-line"}`} style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="mt-1.5 flex justify-between text-xs text-muted">
          <span>Week 1</span>
          <span>Week 8</span>
        </div>
      </Card>

      <Card className="right-[5%] bottom-[7%] w-[42%]">
        <p className="mb-2.5 text-xs text-muted">Spend by channel</p>
        <ul className="flex flex-col gap-2 text-xs font-ui">
          {(
            [
              ["meta", 78],
              ["googleAds", 56],
              ["tiktok", 34],
              ["pinterest", 22],
            ] as const
          ).map(([k, w]) => (
            <li key={k} className="flex items-center gap-2">
              <Logo name={k} className="h-3.5 w-3.5" decorative />
              <span className="h-1.5 bg-ink" style={{ width: `${w}%` }} aria-hidden />
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}

/* ---------- 05 Brand building ---------- */
function Brand() {
  const swatches = [
    ["Ink", "#1b1a18"],
    ["Chalk", "#f2efe9"],
    ["Sand", "#d8ccb9"],
    ["Moss", "#6d6b57"],
  ];
  return (
    <>
      <div className="absolute top-[6%] left-[5%] flex h-[52%] w-[54%] flex-col justify-between bg-ink p-5 text-paper">
        <span className="text-xs text-paper/60">Wordmark</span>
        <span className="font-display text-h2 leading-none tracking-[-.03em] font-head">Your Label</span>
      </div>

      <Card className="top-[6%] right-[5%] h-[52%] w-[33%] !p-5">
        <p className="text-xs text-muted">Typeface</p>
        <p className="mt-2 font-display text-band leading-none tracking-[-.03em] font-head">Aa</p>
        <p className="mt-2 text-xs text-ink-2">Display 500 · Text 400</p>
      </Card>

      <div className="absolute bottom-[6%] left-[5%] grid w-[54%] grid-cols-4 gap-2">
        {swatches.map(([name, hex]) => (
          <div key={name} className="border border-line bg-paper">
            <div className="aspect-square border-b border-line" style={{ background: hex }} />
            <p className="px-2 pt-1.5 text-xs font-ui">{name}</p>
            <p className="px-2 pb-1.5 text-xs text-muted uppercase">{hex}</p>
          </div>
        ))}
      </div>

      <div className="absolute right-[5%] bottom-[6%] h-[30%] w-[33%]">
        <Img i={11} className="h-full w-full" />
        <span className="absolute bottom-0 left-0 bg-paper px-2 py-1 text-xs font-ui">Art direction</span>
      </div>
    </>
  );
}

/* ---------- 06 Sales and retention ---------- */
function Sales() {
  const flow = [
    ["Welcome", "On sign-up"],
    ["Browse reminder", "After 1 day"],
    ["Order shipped", "On dispatch"],
    ["Back in stock", "On restock"],
    ["Win-back", "After 60 days"],
  ];
  return (
    <>
      <Card className="top-[6%] bottom-[6%] left-[5%] flex w-[42%] flex-col">
        <p className="mb-4 text-xs text-muted">Email and SMS flow</p>
        <ol className="relative flex flex-1 flex-col justify-between gap-2.5 before:absolute before:top-1.5 before:bottom-1.5 before:left-[4px] before:w-px before:bg-line">
          {flow.map(([t, w], k) => (
            <li key={t} className="relative flex items-start gap-3">
              <i className={`mt-1 h-[9px] w-[9px] flex-none rounded-full border border-ink ${k === 3 ? "bg-ink" : "bg-paper"}`} aria-hidden />
              <span>
                <span className="block text-xs font-ui">{t}</span>
                <span className="block text-xs text-muted">{w}</span>
              </span>
            </li>
          ))}
        </ol>
      </Card>

      <div className="absolute top-[6%] right-[5%] bottom-[6%] flex w-[44%] flex-col border border-line bg-paper">
        <div className="border-b border-line px-3 py-2.5">
          <p className="text-xs text-muted">From Your Brand</p>
          <p className="mt-0.5 truncate text-xs font-ui">Back in stock: the linen shirt</p>
        </div>
        <Img i={4} className="min-h-0 flex-1" />
        <div className="p-3">
          <span className="block bg-ink py-1.5 text-center text-xs text-paper">Shop now</span>
        </div>
      </div>
    </>
  );
}

/** A soft, muted ground per service, so each picture reads as its own thing. */
const grounds: Record<string, string> = {
  development: "#e5ebe3", // sage
  redesign: "#efe7dc", // sand
  search: "#e3e9f2", // pale blue
  performance: "#f2e2dd", // blush
  brand: "#efead6", // straw
  sales: "#e8e3ee", // lilac
};

const visuals: Record<string, () => ReactNode> = {
  development: Development,
  redesign: Redesign,
  search: Search,
  performance: Performance,
  brand: Brand,
  sales: Sales,
};

/** The illustration for a service, on a tinted panel. */
export default function ServiceVisual({ slug, className = "" }: { slug: string; className?: string }) {
  const Visual = visuals[slug];
  return (
    <div
      className={`relative aspect-[4/3] overflow-clip bg-tint select-none phone:aspect-[4/5] ${className}`}
      style={{ background: grounds[slug] }}
      aria-hidden
    >
      {Visual && <Visual />}
    </div>
  );
}
