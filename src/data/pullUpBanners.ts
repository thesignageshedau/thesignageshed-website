import { type Tier, tierEach } from "./tiers";
// Pull up banner prices, sizes, downloads and the quote estimate. Luxury and Double Sided stands only.
// Prices are the supplier regular price inc GST ÷ 0.7 (repriced 26 Nov 2026), rounded up to the next $5 (double sided re-checked
// 21 Nov 2026). Prices include everything except delivery (not registered for GST).

export const PRICE_NOTES = [
  "Prices include everything except delivery.",
  "Prices are for 1 design. More designs cost a little more, and your quote confirms the price.",
] as const;
export const MATERIAL =
  "Full colour print on tear-resistant, low-curl blockout PVC. Carry bag included.";

export type Stand = "luxury" | "double";
export const STANDS: { id: Stand; label: string; short: string }[] = [
  { id: "luxury", label: "Luxury pull up banner", short: "Luxury" },
  { id: "double", label: "Double sided pull up banner", short: "Double sided" },
];

export type BannerSize = {
  id: string;
  label: string; // "850 × 2000mm"
  width: 850 | 1200;
  visible: { luxury: string; double: string }; // visible graphic W × H in mm
  shoppingCentre: boolean;
  price: { luxury: number; double: number };
  /** Quantity tiers (our total per quantity) per stand, where we have them. */
  tiers?: Partial<Record<Stand, Tier[]>>;
};

// Shopping Centre sizes stand no more than 1400mm tall including the base.
export const SIZES: BannerSize[] = [
  {
    id: "850x2000",
    label: "850 × 2000mm",
    width: 850,
    visible: { luxury: "850 × 2000mm", double: "850 × 2000mm" },
    shoppingCentre: false,
    price: { luxury: 215, double: 315 },
    tiers: { luxury: [[1, 215], [2, 426], [3, 630], [5, 970], [10, 1820], [20, 3460]] },
  },
  {
    id: "1200x2000",
    label: "1200 × 2000mm",
    width: 1200,
    visible: { luxury: "1200 × 2000mm", double: "1200 × 2000mm" },
    shoppingCentre: false,
    price: { luxury: 285, double: 425 },
    tiers: { luxury: [[1, 285], [2, 570], [3, 840], [5, 1315], [10, 2480]] },
  },
];

/** Specs for each width. Artwork numbers are from our own artwork guide PDFs (public/downloads/pull-up-banners). Packed sizes and weights are from the same PDFs.
 *  No total stand height and no base footprint: neither is stated by the supplier or our guides. */
export const SPECS: Record<
  850 | 1200,
  {
    poles: string;
    artworkWithBleed: string;
    safeArea: string;
    packed: Record<Stand, string>;
    bestFor: string;
  }
> = {
  850: {
    poles: "1 support pole",
    artworkWithBleed: "890 × 2,040mm",
    safeArea: "770 × 1,860mm",
    packed: {
      luxury: "About 930 × 190 × 100mm, 4.7kg",
      double: "About 930 × 220 × 125mm, 6.4kg",
    },
    bestFor: "Foyers, counters, classroom doors and small booths",
  },
  1200: {
    poles: "2 support poles",
    artworkWithBleed: "1,240 × 2,040mm",
    safeArea: "1,120 × 1,860mm",
    packed: {
      luxury: "About 1280 × 190 × 100mm, 6.5kg",
      double: "About 1270 × 230 × 125mm, 9.8kg",
    },
    bestFor: "Wide logos, longer messages and bigger stands",
  },
};
/** Same on every size: 20mm bleed each edge, 40mm safe area at the top and sides, bottom 100mm background only. */
export const ARTWORK_RULES = {
  bleed: "20mm on every edge",
  safeMargin: "40mm in from the top and sides",
  baseZone: "Bottom 100mm: background only",
} as const;

export const FROM_PRICE = Math.min(
  ...SIZES.flatMap((s) => [s.price.luxury, s.price.double]),
);

/** Price each at a quantity: exact tiers where we have them, otherwise the single price. */
export const eachFor = (s: BannerSize, stand: Stand, qty: number) => {
  const t = s.tiers?.[stand];
  return t ? tierEach(t, qty) : s.price[stand];
};

// ---- quote form choices and the live estimate
export type Base = "silver" | "black";
export const BASE_LABELS: Record<Base, string> = {
  silver: "Silver",
  black: "Black",
};
/** Black bases are only made for the 850mm wide Luxury stand. Same price as silver. */
export function basesFor(stand: Stand, size: string): Base[] {
  const s = SIZES.find((x) => x.id === size);
  return stand === "luxury" && s?.width === 850
    ? ["silver", "black"]
    : ["silver"];
}

export type QuoteChoice = {
  stand: Stand;
  size: string; // a SIZES id
  base: Base;
  qty: string;
};

/** Keep the base colour valid when the stand or size changes. */
export function normalise(c: QuoteChoice): QuoteChoice {
  const size = SIZES.some((s) => s.id === c.size) ? c.size : "";
  const bases = basesFor(c.stand, size);
  return { ...c, size, base: bases.includes(c.base) ? c.base : "silver" };
}

export type Estimate =
  | { ok: true; each: number; qty: number; total: number }
  | { ok: false; reason: string };
export function estimate(c: QuoteChoice): Estimate {
  const s = SIZES.find((x) => x.id === c.size);
  if (!s) return { ok: false, reason: "Pick a size" };
  const qty = Math.floor(Number(c.qty));
  if (!Number.isFinite(qty) || qty < 1 || qty > 99)
    return { ok: false, reason: "Enter a quantity from 1 to 99" };
  const each = eachFor(s, c.stand, qty);
  return { ok: true, each, qty, total: Math.round(each * qty * 100) / 100 };
}

// ---- artwork guides and templates (public/downloads/pull-up-banners)
const D = "downloads/pull-up-banners/";
const slug = (s: BannerSize) =>
  s.shoppingCentre
    ? `${s.width}mm-shopping-centre`
    : `${s.id}mm`; // 850x2000mm
export type Download = { label: string; guide: string; template: string };
export const DOWNLOAD_GROUPS: { title: string; items: Download[] }[] = [
  { stand: "luxury" as const, prefix: "luxury", title: "Luxury pull up banners" },
  {
    stand: "double" as const,
    prefix: "double-sided",
    title: "Double sided pull up banners",
  },
].map((g) => ({
  title: g.title,
  items: SIZES.map((s) => ({
    label: s.shoppingCentre
      ? `${s.label} (${s.visible[g.stand]} visible)`
      : s.label,
    guide: `${D}${g.prefix}-${slug(s)}-artwork-guide.pdf`,
    template: `${D}${g.prefix}-${slug(s)}-artwork-template.pdf`,
  })),
}));
