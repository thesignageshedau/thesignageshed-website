import MockupImage from "./MockupImage";
import { INDUSTRIES, SHOP_BY_LABEL } from "../data/industries";

const DESCRIPTIONS: Record<string, string> = {
  "event-signage-australia": "Media walls, banners, flags and directional corflute.",
  "school-and-sports-club-signs": "Sponsor boards, team gazebos, flags and printed gear.",
  "shops-and-cafes": "Footpath A-frames, window vinyl, posters and wall signs.",
  "tradies": "Vehicle magnets, site boards, mesh banners and workwear.",
  "markets-and-stalls": "Printed umbrellas, fitted table covers and stall boards.",
  "clubs-and-teams": "Match-day flags, sponsor packs and custom apparel.",
};

export default function IndustryTiles() {
  return (
    <section
      aria-labelledby="shop-by-heading"
      data-band="light"
      className="bg-[#f5f5f7] py-24 text-[#1d1d1f] sm:py-32"
    >
      <div className="mx-auto max-w-site px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0066cc]">
            {SHOP_BY_LABEL}
          </p>
          <h2
            id="shop-by-heading"
            className="mt-3 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#1d1d1f] sm:text-6xl"
          >
            Built for where you show up.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[#6e6e73] sm:text-xl">
            Start with the setting. Every page curates the gear that fits, with transparent pricing.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group relative block aspect-[4/3] overflow-hidden rounded-[28px] bg-[#161617] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.3)] focus-visible:outline-offset-4"
              >
                <MockupImage
                  mockup={item.image}
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, calc(100vw - 32px)"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity duration-300 group-hover:from-black/90" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[#f5f5f7]">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#d2d2d7] transition-transform duration-300 group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5">
                    {DESCRIPTIONS[item.slug] ?? "Curated signage and event gear with prices."}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[#2997ff] transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1">
                    Explore
                    <span aria-hidden>→</span>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
