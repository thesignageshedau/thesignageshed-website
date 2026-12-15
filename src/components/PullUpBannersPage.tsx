import { TierTable } from "./PriceParts";
import ProductSeo from "./ProductSeo";
import SpecTable from "./SpecTable";
import QuoteCta from "./QuoteCta";
import ArtworkCheckLink from "./ArtworkCheckLink";
import TrustStrip from "./TrustStrip";
import { quoteHref } from "../data/quoteProducts";
import { type ReactNode } from "react";
import { QUOTE_EMAIL, TURNAROUND, aud } from "../data/mediaWalls";
import {
  ARTWORK_RULES,
  DOWNLOAD_GROUPS,
  FROM_PRICE,
  MATERIAL,
  PRICE_NOTES,
  SIZES,
  SPECS,
  eachFor,
} from "../data/pullUpBanners";
import { asset } from "../lib/asset";
import { homeSection } from "../lib/routes";
import MockupImage from "./MockupImage";
import MockupGallery from "./MockupGallery";
import { MOCKUPS } from "../data/mockups";

const lk = "font-semibold text-rust-dark underline underline-offset-2";

const types = [
  {
    title: "Luxury pull up banner",
    text: "Our heavier-duty single sided stand with a solid aluminium base and a 3 year warranty.",
  },
  {
    title: "Double sided pull up banner",
    text: "Two printed banners, one rolling out of each side of the base, so it works in the middle of a room or a walkway. 3 year warranty.",
  },
];

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "Luxury or double sided?",
    a: (
      <>
        A Luxury stand has one printed banner, so it suits a spot against a wall
        or at the back of your stand. A double sided stand has a banner on each
        side, so people see your message from both directions. That suits the
        middle of a room, a walkway or a shopfront.
      </>
    ),
  },
  {
    q: "Which size do I need, 850mm or 1200mm?",
    a: (
      <>
        Most people choose 850 × 2000mm, which fits foyers, counters, classroom
        doors and small expo booths. Choose 1200 × 2000mm for a wide logo, a
        longer message or a bigger stand. Both have a 2000mm tall visible
        graphic, and the stand adds the base. Our{" "}
        <a className={lk} href="/guides/pull-up-banner-size/">pull up banner size guide</a>{" "}
        has the full answer.
      </>
    ),
  },
  {
    q: "What is a retractable banner? Is it the same as a roll up banner?",
    a: (
      <>
        Yes, it is the same product. Retractable banner, roll up banner, pop up
        banner and pull up banner all mean a printed banner that rolls into a
        base for travel and pulls up on a pole when you set it up.
      </>
    ),
  },
  {
    q: "Can each side of a double sided banner be different?",
    a: (
      <>
        Yes. Each side of a double sided banner can carry a different design,
        and a different design on each side still counts as one design, with no
        extra charge. For artwork you send one two-page PDF: page 1 is the
        front and page 2 is the back.
      </>
    ),
  },
  {
    q: "What comes in the box?",
    a: (
      <>
        The stand with your printed banner fitted, the support pole (two for
        1200mm wide stands) and a carry bag. To set up, pull the banner up by
        the top rail and hook it onto the pole.
      </>
    ),
  },
  {
    q: "What size should the artwork be?",
    a: (
      <>
        For 850mm wide, {SPECS[850].artworkWithBleed} including bleed. For
        1200mm wide, {SPECS[1200].artworkWithBleed} including bleed. Keep
        logos and text {ARTWORK_RULES.safeMargin} and keep the bottom 100mm to
        background only. The table in{" "}
        <a className={lk} href="#artwork-size">Artwork size, bleed and safe area</a>{" "}
        has every number.
      </>
    ),
  },
  {
    q: "Can you help with the artwork?",
    a: (
      <>
        Yes. If you have print-ready artwork, use the artwork guide and template
        for your stand and size below. If not, choose "Yes" for design help in
        the quote form and send us your logo and brand details. We'll set the
        artwork up for you and include any design time in your quote.
      </>
    ),
  },
  {
    q: "Will I see a proof before it's printed?",
    a: (
      <>
        Always. We send you a digital proof showing how your artwork sits on the
        banner, and nothing is printed until you approve it in writing.
      </>
    ),
  },
  {
    q: "How long does it take?",
    a: (
      <>
        {TURNAROUND} Need it by a date? Put it in the Notes box on the quote form and
        we'll let you know if it's tight.
      </>
    ),
  },
  {
    q: "How much is delivery?",
    a: (
      <>
        Freight depends on the product's size and weight. We quote it to your
        postcode and include it on your quote.
      </>
    ),
  },
  {
    q: "How do I pay?",
    a: (
      <>
        Payment is due once your artwork is approved.
      </>
    ),
  },
  {
    q: "Can I use it outside?",
    a: (
      <>
        Pull up banners are made for indoor use. Outside, the banner catches the
        wind like a sail and can tip over, so keep it under cover.
      </>
    ),
  },
];

const S850 = SIZES.find((s) => s.width === 850)!;
const S1200 = SIZES.find((s) => s.width === 1200)!;

const scrollToId = (id: string) =>
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });

const th = "px-2 py-3 font-slab text-sm font-bold sm:px-4 sm:text-base";
const td = "px-2 py-3 sm:px-4";
const priceTd = "px-2 py-3 font-bold text-rust-dark sm:px-4 sm:text-lg";

function QuoteButton({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="inline-flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap rounded-md border-2 border-charcoal px-3 text-sm font-bold hover:bg-charcoal hover:text-cream"
    >
      Quote<span className="sr-only"> for {label}</span>
    </a>
  );
}

export default function PullUpBannersPage() {


  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-charcoal text-cream">
        <div className="relative mx-auto grid max-w-site items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.15fr_1fr] md:py-20">
          <div>
            <a
              href={homeSection("top")}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-cream/80 underline underline-offset-4 hover:text-white"
            >
              ← Back to The Signage Shed
            </a>
            <p className="eyebrow mt-8">Printed pull up banners, delivered Australia-wide</p>
            <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">
              Pull up banners for expos, shopfronts and events
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/90">
              Luxury and double sided pull up banners, printed with your
              artwork. 850mm or 1200mm wide, with a 2000mm tall visible graphic. A pull up banner is also called a retractable, roll up or pop up banner: the graphic rolls into the base, and you pull it up on a pole when you arrive. {MATERIAL}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                className="btn-rust"
                onClick={() => scrollToId("prices")}
              >
                See prices
              </button>
              <a href={quoteHref("pull-up-banners")} className="btn-ghost-light">
                Get a quote
              </a>
            </div>
            <p className="mt-4 text-sm text-cream/85">
              No artwork? Send your logo and wording and we'll set it up.{" "}
              <a href="/artwork-help/" className="font-semibold text-rust-light underline underline-offset-4 hover:text-white">Artwork help</a>
            </p>
            <p className="mt-5 text-sm font-semibold text-cream/80">
              From {aud(FROM_PRICE)}
            </p>
          </div>
          <MockupImage
            mockup={MOCKUPS.v4PullUp}
            square
            eager
            sizes="(min-width: 768px) 448px, calc(100vw - 32px)"
            className="mx-auto w-full max-w-md rounded-xl shadow-xl ring-4 ring-rust/70"
          />
        </div>
      </section>
      {/* Prices */}
      <section
        id="prices"
        aria-labelledby="prices-heading"
        className="scroll-mt-20 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="rule mb-4" />
          <h2 id="prices-heading" className="text-3xl sm:text-4xl">
            Prices
          </h2>
          <p className="mt-2 max-w-2xl text-lg">
            Every size, per stand in Australian dollars, including the stand,
            printing your artwork and a carry bag.{" "}
          </p>
          <p className="mt-4 text-sm font-semibold text-charcoal/70 sm:hidden" aria-hidden="true">Swipe sideways to see all prices →</p>
          <div className="relative mt-8 overflow-x-auto rounded-xl border-2 border-charcoal/15 bg-white">
            <table className="w-full text-left">
              <caption className="sr-only">Pull up banner prices</caption>
              <thead className="bg-charcoal text-cream">
                <tr>
                  <th scope="col" className={th}>
                    <span className="sm:hidden">Size</span>
                    <span className="hidden sm:inline">Size (W × H)</span>
                  </th>
                  <th scope="col" className={th}>
                    Luxury
                    <span className="block text-xs font-normal text-cream/75">
                      single sided
                    </span>
                  </th>
                  <th scope="col" className={th}>
                    Double sided
                    <span className="block text-xs font-normal text-cream/75">
                      two banners
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/10">
                {SIZES.map((s) => (
                  <tr key={s.id} className="odd:bg-cream-light/60">
                    <th scope="row" className={`${td} font-bold`}>
                      {s.label}
                      {s.shoppingCentre && (
                        <span className="block text-xs font-normal text-charcoal/70">
                          1400mm max height incl. base
                        </span>
                      )}
                    </th>
                    {(["luxury", "double"] as const).map((st) => (
                      <td key={st} className={priceTd}>
                        <span className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-4">
                          {aud(s.price[st])}
                          <QuoteButton
                            label={`${st === "luxury" ? "Luxury" : "Double sided"} ${s.label}`}
                            href={quoteHref("pull-up-banners", s.id, { option: st })}
                          />
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TierTable title="Quantity prices" rows={SIZES.flatMap((s) => (s.tiers?.luxury ? [{ label: `Luxury ${s.label}`, tiers: s.tiers.luxury }] : []))} />
          <p className="mt-4 text-sm font-semibold">
            Double sided banners are priced per stand, and quantity pricing for
            double sided banners is quoted. Where a quantity isn't shown above,
            ask us for a quote.
          </p>
          <h3 className="mt-8 font-slab text-xl font-bold">850mm and 1200mm side by side</h3>
          <SpecTable
            caption="Pull up banner sizes, price and artwork numbers"
            head={["", "850mm wide", "1200mm wide"]}
            rows={[
              ["Visible graphic", S850.visible.luxury, S1200.visible.luxury],
              ["Luxury price", aud(S850.price.luxury), aud(S1200.price.luxury)],
              ["Luxury price each at 10", aud(eachFor(S850, "luxury", 10)), aud(eachFor(S1200, "luxury", 10))],
              ["Artwork size with bleed", SPECS[850].artworkWithBleed, SPECS[1200].artworkWithBleed],
              ["Safe area", SPECS[850].safeArea, SPECS[1200].safeArea],
              ["Base zone", "Bottom 100mm, background only", "Bottom 100mm, background only"],
            ]}
          />
          <div className="mt-6 flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:gap-x-6">
            <p>
              <strong>Base colour:</strong> 850mm Luxury stands come in silver or
              black (same price). 1200mm Luxury and all double sided stands are
              silver.
            </p>
            {PRICE_NOTES.map((n) => (
              <p key={n} className="font-semibold">
                {n.replace(/\.$/, "")}.
              </p>
            ))}
            <p>{TURNAROUND}</p>
          </div>
        </div>
      </section>

      <TrustStrip tone="dark" />


      <MockupGallery id="mockups" heading="Luxury or double sided" items={[MOCKUPS.v4PullUp, MOCKUPS.v4PullUpDouble]} />

      <section aria-label="Compare luxury and double sided stands" className="pb-14 sm:pb-16">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <h3 className="font-slab text-2xl font-bold">Compare the two stands</h3>
          <SpecTable
            caption="Luxury and double sided pull up banners compared"
            head={["", "Luxury", "Double sided"]}
            rows={[
              ["Sides printed", "One", "Two, a banner on each side"],
              ["Widths", "850mm or 1200mm", "850mm or 1200mm"],
              ["Base colour", "850mm: silver or black. 1200mm: silver", "Silver"],
              ["Support poles", "850mm: 1. 1200mm: 2", "850mm: 1. 1200mm: 2"],
              ["Warranty", "3 years on the stand", "3 years on the stand"],
              ["Price from", aud(S850.price.luxury), aud(S850.price.double)],
            ]}
          />
          <h3 className="mt-10 font-slab text-2xl font-bold">Which one do I need?</h3>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed">
            Choose <strong>luxury</strong> for a wall, a counter or the back of a
            stand, where people see one side. Choose <strong>double sided</strong>{" "}
            for the middle of a room, a walkway or a shopfront, where people
            walk past from both directions.
          </p>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed">
            Each side of a double sided banner can carry a different design. A
            different design on each side still counts as one design, with no
            extra charge.
          </p>
        </div>
      </section>

      <section id="sizes" aria-labelledby="sizes-heading" className="scroll-mt-20 bg-sage-light py-14 sm:py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="rule mb-4" />
          <h2 id="sizes-heading" className="text-3xl sm:text-4xl">
            Which size: 850mm or 1200mm?
          </h2>
          <h3 className="mt-6 font-slab text-2xl font-bold">The two sizes</h3>
          <SpecTable
            caption="The two pull up banner widths"
            head={["", "850 × 2000mm", "1200 × 2000mm"]}
            rows={[
              ["Visible graphic", S850.visible.luxury, S1200.visible.luxury],
              ["Support poles", SPECS[850].poles, SPECS[1200].poles],
              ["Best for", SPECS[850].bestFor, SPECS[1200].bestFor],
            ]}
          />
          <p className="mt-3 text-sm">
            The 2000mm is the visible graphic. The stand adds the base, so it
            stands a little taller than that.
          </p>
          <h3 className="mt-8 font-slab text-2xl font-bold">How to choose</h3>
          <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 text-lg leading-relaxed">
            <li>
              <strong>850mm</strong> suits a foyer, a counter, a classroom door
              or a small booth.
            </li>
            <li>
              <strong>1200mm</strong> suits a wide logo, a longer message or a
              bigger stand.
            </li>
          </ul>
          <p className="mt-4">
            Still not sure? Read our{" "}
            <a className={lk} href="/guides/pull-up-banner-size/">pull up banner size guide</a>.
          </p>
        </div>
      </section>

      <section id="artwork-size" aria-labelledby="artwork-size-heading" className="scroll-mt-20 bg-cream py-14 sm:py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="rule mb-4" />
          <h2 id="artwork-size-heading" className="text-3xl sm:text-4xl">
            Artwork size, bleed and safe area
          </h2>
          <p className="mt-2 max-w-3xl text-lg leading-relaxed">
            These numbers come from our own artwork guides. Double sided stands
            use the same sizes for the front and the back.
          </p>
          <SpecTable
            caption="Pull up banner artwork size, bleed and safe area"
            head={["", "850mm wide", "1200mm wide"]}
            rows={[
              ["Artwork including bleed", SPECS[850].artworkWithBleed, SPECS[1200].artworkWithBleed],
              ["Finished visible size", S850.visible.luxury, S1200.visible.luxury],
              ["Bleed", ARTWORK_RULES.bleed, ARTWORK_RULES.bleed],
              ["Safe area", SPECS[850].safeArea, SPECS[1200].safeArea],
              ["Safe area margins", ARTWORK_RULES.safeMargin, ARTWORK_RULES.safeMargin],
              ["Base zone", ARTWORK_RULES.baseZone, ARTWORK_RULES.baseZone],
            ]}
          />
          <ul className="mt-6 max-w-3xl list-disc space-y-2 pl-5 text-lg leading-relaxed">
            <li>Put your logo and main line in the top part, where people look first.</li>
            <li>Keep the bottom 100mm to background only. It sits low near the base.</li>
            <li>Send a print-ready PDF at the size above, or ask us for design help.</li>
          </ul>
          <p className="mt-4">
            Download the{" "}
            <a className={lk} href="#artwork">artwork guides and templates</a>{" "}
            below, read{" "}
            <a className={lk} href="/artwork-help/">artwork help</a> or{" "}
            <a className={lk} href="/guides/print-ready-artwork/">how to set up print-ready artwork</a>,
            then run your file through the{" "}
            <a className={lk} href="/check-artwork/?product=pull-up-banners">artwork checker</a>.
          </p>
        </div>
      </section>

      {/* Types */}
      <section
        aria-labelledby="types-heading"
        className="bg-sage-light py-14 sm:py-16"
      >
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="rule mb-4" />
          <h2 id="types-heading" className="text-3xl sm:text-4xl">
            Choose your stand
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {types.map((t) => (
              <div
                key={t.title}
                className="rounded-xl border-2 border-charcoal/15 bg-white p-6"
              >
                <h3 className="font-slab text-xl font-bold">{t.title}</h3>
                <p className="mt-2 leading-relaxed">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Where they work and how ordering works" className="py-14 sm:py-16">
        <div className="mx-auto grid max-w-site gap-10 px-4 sm:px-6 md:grid-cols-2">
          <div>
            <div className="rule mb-4" />
            <h2 className="text-3xl sm:text-4xl">Where pull up banners work</h2>
            <p className="mt-3 text-lg leading-relaxed">
              A shop counter, an expo stand, a school hall, a club presentation,
              an office foyer or a market stall under cover. Use it indoors or
              under cover. It packs into the carry bag, so one banner can move
              from site to site. Building a whole stand? See our{" "}
              <a className={lk} href="/event-signage-australia/">event signage</a>{" "}
              and <a className={lk} href="/table-covers/">table covers</a>, or a{" "}
              <a className={lk} href="/x-banner-stands/">lighter X banner stand</a>{" "}
              or <a className={lk} href="/table-top-banners/">table top banner</a>{" "}
              for a counter.
            </p>
          </div>
          <div>
            <div className="rule mb-4" />
            <h2 className="text-3xl sm:text-4xl">How ordering and delivery work</h2>
            <p className="mt-3 text-lg leading-relaxed">
              There is no checkout on this website. Tell us the width, the stand
              and how many you need on the{" "}
              <a className={lk} href={quoteHref("pull-up-banners")}>quote form</a>.
              We'll email you a quote with freight included, usually within one
              business day. Once you approve the quote, you pay by invoice. We
              send a digital proof before we print. {TURNAROUND} We print and
              deliver Australia-wide: see{" "}
              <a className={lk} href="/delivery/">delivery</a>.
            </p>
          </div>
        </div>
      </section>

      {/* Artwork */}
      <section
        id="artwork"
        aria-labelledby="artwork-heading"
        className="scroll-mt-20 bg-cream py-14 sm:py-16"
      >
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="rule mb-4" />
          <h2 id="artwork-heading" className="text-3xl sm:text-4xl">
            Artwork guides and templates
          </h2>
          <p className="mt-2 max-w-3xl text-lg leading-relaxed">
            Each guide shows the artwork size, bleed, safe area and the base zone
            to keep text out of. The templates are full size (100% scale) PDFs
            you can design on; double sided templates have a front and a back
            page. Send a print-ready PDF with your quote request, or ask us for
            design help.
          </p>
          <ArtworkCheckLink product="pull-up-banners" />
          <div className="mt-6 space-y-3">
            {DOWNLOAD_GROUPS.map((g) => (
              <details
                key={g.title}
                className="group rounded-xl border-2 border-charcoal/15 bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-slab text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {g.title}
                  <span className="flex items-center gap-3 text-sm font-normal text-charcoal/70">
                    {g.items.length} sizes
                    <span
                      aria-hidden
                      className="text-2xl leading-none text-rust transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </span>
                </summary>
                <ul className="divide-y divide-charcoal/10 border-t border-charcoal/10">
                  {g.items.map((d) => (
                    <li
                      key={d.guide}
                      className="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <span className="font-semibold">{d.label}</span>
                      <span className="flex flex-wrap gap-x-5 text-sm font-semibold">
                        <a
                          href={asset(d.guide)}
                          download
                          className="inline-flex min-h-11 items-center text-rust-dark underline underline-offset-4 hover:text-rust-deeper"
                          data-track={`pull-up-banner-guide-${g.title} ${d.label}`}
                        >
                          Artwork guide (PDF)
                        </a>
                        <a
                          href={asset(d.template)}
                          download
                          className="inline-flex min-h-11 items-center text-rust-dark underline underline-offset-4 hover:text-rust-deeper"
                          data-track={`pull-up-banner-template-${g.title} ${d.label}`}
                        >
                          Artwork template (PDF)
                        </a>
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      <QuoteCta slug={"pull-up-banners"} label={"pull up banners"} />

      {/* FAQ */}
      <section
        aria-labelledby="pu-faq-heading"
        className="bg-cream py-14 sm:py-16"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rule mb-4" />
          <h2 id="pu-faq-heading" className="text-3xl sm:text-4xl">
            Pull up banner FAQ
          </h2>
          <div data-faq className="mt-8 divide-y divide-charcoal/15 rounded-xl border border-charcoal/15 bg-white">
            {faqs.map((f) => (
              <details key={f.q} className="group p-5 sm:p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden
                    className="text-2xl leading-none text-rust transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6">
            <a className={lk} href="/guides/pull-up-banner-size/">Pull up banner size guide: 850mm or 1200mm</a>
          </p>
          <p className="mt-3">
            Something else? Email{" "}
            <a
              className="font-semibold text-rust-dark underline underline-offset-2"
              href={`mailto:${QUOTE_EMAIL}`}
            >
              {QUOTE_EMAIL}
            </a>
            .
          </p>
        </div>
      </section>
      <ProductSeo slug="pull-up-banners" />
    </>
  );
}
