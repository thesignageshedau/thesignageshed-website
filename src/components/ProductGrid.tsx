import { useState } from "react";
import MockupImage from "./MockupImage";
import { MOCKUPS, type Mockup } from "../data/mockups";
import * as MW from "../data/mediaWalls";
import * as TC from "../data/tableCovers";
import * as PB from "../data/pullUpBanners";
import * as CF from "../data/corfluteSigns";
import * as AF from "../data/aFrames";
import { ACM_SIGNS, BANNERS, FLAGS, GAZEBOS, RECTANGLE_FLAGS, STRETCH_FABRIC, TABLE_TOP_BANNERS, UMBRELLAS, fromPrice } from "../data/eventGear";
import { PACKS } from "../data/packs";
import { FROM_EACH_IN_TENS, FROM_EACH_IN_TENS_TEXT } from "../data/clothing";
import { LIGHTBOX, BIG_HEADS, SEG_AFRAMES, BARRIERS, SELFIE_FRAMES, CAR_MAGNETS, BUSINESS_CARDS, PRINTED_VINYL, POSTERS, FOAM_PVC, WINDOW_CLINGS, X_BANNERS, FABRIC_CUBES, PRINTED_CHAIRS, ARCH_BANNERS } from "../data/newProducts";

type Category = "All" | "Displays & Events" | "Signs & Boards" | "Outdoor" | "Print & Apparel";

const CATEGORIES: Category[] = ["All", "Displays & Events", "Signs & Boards", "Outdoor", "Print & Apparel"];

const items: { href: string; name: string; category: Exclude<Category, "All">; from: number; fromText?: string; img: Mockup }[] = [
  { href: "/media-walls/", name: "Media walls", category: "Displays & Events", from: MW.FROM_PRICE, img: MOCKUPS.v4MediaWall },
  { href: "/pull-up-banners/", name: "Pull up banners", category: "Displays & Events", from: PB.FROM_PRICE, img: MOCKUPS.v4PullUp },
  { href: "/corflute-signs/", name: "Corflute signs", category: "Signs & Boards", from: CF.FROM_PRICE, img: MOCKUPS.v4Corflute },
  { href: "/table-covers/", name: "Table covers", category: "Displays & Events", from: TC.FROM_PRICE, img: MOCKUPS.v4TableCover },
  { href: "/a-frames/", name: "A-frames", category: "Signs & Boards", from: AF.FROM_PRICE, img: MOCKUPS.v4AFrames },
  { href: "/banners/", name: "Vinyl and mesh banners", category: "Outdoor", from: fromPrice(BANNERS), img: BANNERS.hero },
  { href: "/gazebos/", name: "Gazebos", category: "Outdoor", from: fromPrice(GAZEBOS), img: GAZEBOS.hero },
  { href: "/flags/", name: "Teardrop and feather flags", category: "Outdoor", from: fromPrice(FLAGS), img: FLAGS.hero },
  { href: "/market-umbrellas/", name: "Market umbrellas", category: "Outdoor", from: fromPrice(UMBRELLAS), img: UMBRELLAS.hero },
  { href: "/stretch-fabric-displays/", name: "Stretch fabric displays", category: "Displays & Events", from: fromPrice(STRETCH_FABRIC), img: STRETCH_FABRIC.hero },
  { href: "/table-top-banners/", name: "Table-top banners", category: "Displays & Events", from: fromPrice(TABLE_TOP_BANNERS), img: TABLE_TOP_BANNERS.hero },
  { href: "/acm-signs/", name: "ACM signs", category: "Signs & Boards", from: fromPrice(ACM_SIGNS), img: ACM_SIGNS.hero },
  { href: "/rectangle-flags/", name: "Rectangle flags", category: "Outdoor", from: fromPrice(RECTANGLE_FLAGS), img: RECTANGLE_FLAGS.hero },
  { href: "/lightbox-displays/", name: "Lightbox displays", category: "Displays & Events", from: fromPrice(LIGHTBOX), img: LIGHTBOX.hero },
  { href: "/big-head-cutouts/", name: "Big head cutouts", category: "Print & Apparel", from: fromPrice(BIG_HEADS), img: BIG_HEADS.hero },
  { href: "/seg-fabric-frames/", name: "SEG fabric frames", category: "Displays & Events", from: fromPrice(SEG_AFRAMES), img: SEG_AFRAMES.hero },
  { href: "/crowd-barriers/", name: "Crowd barrier frames and covers", category: "Outdoor", from: fromPrice(BARRIERS), img: BARRIERS.hero },
  { href: "/selfie-frames/", name: "Selfie frames", category: "Displays & Events", from: fromPrice(SELFIE_FRAMES), img: SELFIE_FRAMES.hero },
  { href: "/car-magnets/", name: "Car magnets", category: "Signs & Boards", from: fromPrice(CAR_MAGNETS), img: CAR_MAGNETS.hero },
  { href: "/business-cards/", name: "Business cards", category: "Print & Apparel", from: fromPrice(BUSINESS_CARDS), img: BUSINESS_CARDS.hero },
  { href: "/printed-vinyl/", name: "Printed vinyl", category: "Print & Apparel", from: fromPrice(PRINTED_VINYL), img: PRINTED_VINYL.hero },
  { href: "/posters/", name: "Posters", category: "Print & Apparel", from: fromPrice(POSTERS), img: POSTERS.hero },
  { href: "/foam-pvc-signs/", name: "Foam PVC signs and counter cards", category: "Signs & Boards", from: fromPrice(FOAM_PVC), img: FOAM_PVC.hero },
  { href: "/window-clings/", name: "Window clings", category: "Print & Apparel", from: fromPrice(WINDOW_CLINGS), img: WINDOW_CLINGS.hero },
  { href: "/x-banner-stands/", name: "X-banner stands", category: "Displays & Events", from: fromPrice(X_BANNERS), img: X_BANNERS.hero },
  { href: "/fabric-display-cubes/", name: "Fabric display cubes", category: "Displays & Events", from: fromPrice(FABRIC_CUBES), img: FABRIC_CUBES.hero },
  { href: "/printed-chairs/", name: "Director's and deck chairs", category: "Outdoor", from: fromPrice(PRINTED_CHAIRS), img: PRINTED_CHAIRS.hero },
  { href: "/arch-banners/", name: "Arch banners", category: "Outdoor", from: fromPrice(ARCH_BANNERS), img: ARCH_BANNERS.hero },
  { href: "/packs/", name: "Signage packs", category: "Displays & Events", from: fromPrice(PACKS), img: PACKS.hero },
  { href: "/clothing/", name: "Clothing", category: "Print & Apparel", from: FROM_EACH_IN_TENS, fromText: `From ${FROM_EACH_IN_TENS_TEXT} each in 10s`, img: MOCKUPS.v4ClothingTee },
];

const money = (n: number) => `$${n.toLocaleString("en-AU", { maximumFractionDigits: 2 })}`;

export default function ProductGrid() {
  const [active, setActive] = useState<Category>("All");
  const visible = active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <section
      id="products"
      aria-labelledby="grid-heading"
      data-band="light"
      className="scroll-mt-16 bg-[#f5f5f7] py-24 text-[#1d1d1f] sm:py-32"
    >
      <div className="mx-auto max-w-site px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0066cc]">
              The full line-up
            </p>
            <h2
              id="grid-heading"
              className="mt-3 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#1d1d1f] sm:text-6xl"
            >
              Every sign, priced upfront.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#6e6e73]">
              Select any product for sizes, artwork specs and an instant quote request.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => {
              const selected = active === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(cat)}
                  className={`min-h-10 rounded-full px-4 py-2 text-xs font-medium transition-all active:scale-[0.97] sm:text-sm ${
                    selected
                      ? "bg-[#1d1d1f] text-white shadow-sm"
                      : "bg-white text-[#1d1d1f] ring-1 ring-black/10 hover:bg-black/[0.04]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((it) => (
            <li key={it.href}>
              <a
                href={it.href}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white ring-1 ring-black/[0.06] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.28)] focus-visible:-translate-y-1"
              >
                <div className="overflow-hidden bg-[#ececef]">
                  <MockupImage
                    mockup={it.img}
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, calc(100vw - 32px)"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                      {it.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#6e6e73]">
                      {it.fromText ?? `From ${money(it.from)}`}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-[#0066cc] opacity-80 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span>View sizes &amp; prices</span>
                    <span aria-hidden>→</span>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-12 text-center text-sm text-[#6e6e73]">
          Need something not listed?{" "}
          <a href="/quote/" className="font-medium text-[#0066cc] underline-offset-4 hover:underline">
            Tell us what you're after on the quote form →
          </a>
        </p>
      </div>
    </section>
  );
}
