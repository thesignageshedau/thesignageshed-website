import ProductSeo from "./ProductSeo";
import CorflutePrices from "./CorflutePrices";
import QuoteCta from "./QuoteCta";
import ArtworkCheckLink from "./ArtworkCheckLink";
import TrustStrip from "./TrustStrip";
import { quoteHref } from "../data/quoteProducts";
import { type ReactNode, useState } from "react";
import { QUOTE_EMAIL, TURNAROUND } from "../data/mediaWalls";
import SpecTable from "./SpecTable";
import {
  DOWNLOADS,
  EXTRA_DESIGN,
  EYELET_EACH,
  FROM_PRICE,
  MATERIAL,
  PRICE_NOTES,
  SIDES,
  SIZES,
  THICKNESSES,
  money,
  signsTotal,
  type Thickness,
} from "../data/corfluteSigns";
import { homeSection } from "../lib/routes";
import MockupImage from "./MockupImage";
import MockupGallery from "./MockupGallery";
import { MOCKUPS } from "../data/mockups";
import {
  DownloadGroup,
  FaqList,
  scrollToId,
} from "./PriceParts";


// Worked example for the flat bundle explanation (uses the smallest size).
const ex = SIZES[0];
const exBundle = ex.price["5mm"].single.upTo5;

const lk = "font-semibold text-rust-dark underline underline-offset-2";
const sizeOf = (id: string) => SIZES.find((x) => x.id === id)!;
const S450 = sizeOf("600x450");
const S900 = sizeOf("600x900");
const S1200 = sizeOf("900x1200");
const total = (id: string, t: Thickness, sd: "single" | "double", q: number) =>
  money(signsTotal(id, t, sd, q));

/** Totals for every size, thickness and side option. Bundle columns are flat prices; 20, 50 and 100 are the order totals. */
const PRICE_ROWS: string[][] = SIZES.flatMap((sz) =>
  THICKNESSES.flatMap((t) =>
    SIDES.map((sd) => [
      sz.label,
      [t.label, sd.label.toLowerCase()].join(", "),
      ...[5, 10, 20, 50, 100].map((q) => total(sz.id, t.id, sd.id, q)),
    ]),
  ),
);

const ARTWORK_ROWS: string[][] = [
  ["600 × 450mm", "602 × 452mm", "600 × 450mm", "560 × 410mm"],
  ["600 × 900mm", "602 × 902mm", "600 × 900mm", "560 × 860mm"],
  ["900 × 1200mm", "902 × 1,202mm", "900 × 1200mm", "860 × 1,160mm"],
];

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "How does the bundle price work?",
    a: (
      <>
        Orders of up to 5 signs, and orders of 6 to 10 signs, are a flat price
        for the whole bundle, not a price per sign. For example, 1, 3 or 5
        single sided {ex.label} signs are {money(exBundle)} in total. From 11
        signs the price is per sign, and it gets cheaper at 20, 50 and 100
        signs. Each design in a bundle can be the same or different (see extra
        designs below).
      </>
    ),
  },
  {
    q: "Which size should I pick?",
    a: (
      <>
        600 × 450mm suits a small notice. 600 × 900mm is the usual portrait
        sign. 900 × 1200mm reads from further away. Each size can be portrait
        or landscape, single sided or double sided.
      </>
    ),
  },
  {
    q: "What is corflute? Is it the same as flute board?",
    a: (
      <>
        Corflute is a light, waterproof corrugated plastic board. It is also
        called flute board, coreflute or corrugated plastic. We print it in 5mm
        or 3mm, on one side or both.
      </>
    ),
  },
  {
    q: "What size artwork do I need?",
    a: (
      <>
        Allow 1mm bleed on every edge, so the artwork including bleed is 602 ×
        452mm for 600 × 450mm, 602 × 902mm for 600 × 900mm and 902 × 1,202mm
        for 900 × 1200mm. Keep text and logos at least 20mm in from every edge,
        and keep 40mm clear wherever an eyelet goes. The table in{" "}
        <a className={lk} href="#artwork-setup">Artwork setup for corflute signs</a>{" "}
        has every number.
      </>
    ),
  },
  {
    q: "5mm or 3mm?",
    a: (
      <>
        5mm is our standard and is noticeably stiffer. 3mm is lighter and suits
        short-term signs. The price table above shows the price for each
        thickness.
      </>
    ),
  },
  {
    q: "Are stakes or frames included?",
    a: (
      <>
        No. Prices are for the printed corflute sign only. Stakes, frames and
        cable ties aren't included. Add eyelets if you want to fix the sign to a
        fence or wall with cable ties or rope.
      </>
    ),
  },
  {
    q: "What are eyelets and what do they cost?",
    a: (
      <>
        Eyelets are clear 25mm reinforced holes for cable ties, rope or hooks.
        They're {money(EYELET_EACH)} per eyelet per sign:{" "}
        {money(EYELET_EACH * 4)} a sign for one in each corner, or{" "}
        {money(EYELET_EACH * 2)} a sign for 2. Need them somewhere else? Choose
        "Other positions" and tell us where.
      </>
    ),
  },
  {
    q: "Can I have different designs in one order?",
    a: (
      <>
        Yes. One design is included in the price, and each extra design is{" "}
        {money(EXTRA_DESIGN)}. For example, 10 signs with 3 different designs
        adds {money(EXTRA_DESIGN * 2)}.
      </>
    ),
  },
  {
    q: "Which way do the flutes run?",
    a: (
      <>
        Corflute has hollow channels (flutes) running through it. If you're
        pushing the sign onto stakes, the flutes need to run up and down. Tell
        us in the notes how you'll mount your signs and we'll print them the
        right way.
      </>
    ),
  },
  {
    q: "Can you do custom sizes or shapes?",
    a: (
      <>
        Our standard sizes are listed above. For a custom size or a cut-out
        shape, email us or mention it in the quote form notes and we'll quote it
        for you.
      </>
    ),
  },
  {
    q: "Will I see a proof before it's printed?",
    a: (
      <>
        Always. We send you a digital proof of every design, and nothing is
        printed until you approve it in writing.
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
];

export default function CorfluteSignsPage() {

  const [thick, setThick] = useState<Thickness>("5mm");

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
            <p className="eyebrow mt-8">Printed corflute signs, delivered Australia-wide</p>
            <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">
              Custom corflute signs, printed and delivered Australia-wide
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/90">
              Tough, light, weatherproof signs in 600 × 450mm, 600 × 900mm or
              900 × 1200mm, printed on one side or both, in 5mm or 3mm. Corflute is
              also called flute board, coreflute or corrugated plastic. Bundle
              pricing makes small runs simple: up to 5 signs is one flat price. {MATERIAL}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                className="btn-rust"
                onClick={() => scrollToId("prices")}
              >
                See prices
              </button>
              <a href={quoteHref("corflute-signs")} className="btn-ghost-light">
                Get a quote
              </a>
            </div>
            <p className="mt-4 text-sm text-cream/85">
              No artwork? Send your logo and wording and we'll set it up.{" "}
              <a href="/artwork-help/" className="font-semibold text-rust-light underline underline-offset-4 hover:text-white">Artwork help</a>
            </p>
            <p className="mt-5 text-sm font-semibold text-cream/80">
              From {money(FROM_PRICE)} for up to 5 signs. 100 single sided 600 × 900mm signs in 5mm are {total("600x900", "5mm", "single", 100)}.
            </p>
          </div>
          <MockupImage
            mockup={MOCKUPS.v4Corflute}
            square
            eager
            sizes="(min-width: 768px) 448px, calc(100vw - 32px)"
            className="mx-auto aspect-square w-full max-w-md rounded-xl object-cover shadow-xl ring-4 ring-rust/70"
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
            Corflute sign prices
          </h2>
          <p className="mt-2 max-w-3xl text-lg">
            Per sign and in total, in Australian dollars. Choose your size,
            thickness, sides and how many you need.
          </p>
          <div role="tablist" aria-label="Thickness" className="mt-6 flex flex-wrap gap-2">
            {THICKNESSES.map((thk) => {
              const on = thk.id === thick;
              return (
                <button
                  key={thk.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setThick(thk.id)}
                  className={`min-h-11 rounded-full border-2 px-4 text-sm font-bold ${on ? "border-charcoal bg-charcoal text-cream" : "border-charcoal/20 bg-white hover:border-charcoal"}`}
                >
                  {thk.label}
                </button>
              );
            })}
          </div>
          <CorflutePrices thick={thick} />
          <div className="mt-6 flex max-w-3xl flex-col gap-1.5 text-sm leading-relaxed">
            <p>
              <strong>Eyelets:</strong> {money(EYELET_EACH)} per eyelet, per
              sign ({money(EYELET_EACH * 4)} a sign for 4 corners).
            </p>
            <p>
              <strong>Extra designs:</strong> {money(EXTRA_DESIGN)} each (one
              design included).
            </p>
            {PRICE_NOTES.map((n) => (
              <p key={n} className="font-semibold">
                {n.replace(/\.$/, "")}.
              </p>
            ))}
            <p>{TURNAROUND}</p>
          </div>

          <h3 className="mt-10 font-slab text-2xl font-bold">Every size, thickness and side: total price</h3>
          <p className="mt-2 max-w-3xl">
            Totals in Australian dollars. 1 to 5 signs is one flat price, and 6
            to 10 signs is another flat price. From 11 signs the price is per
            sign and drops at 20, 50 and 100. For example, single sided 600 ×
            900mm signs in 5mm are {total("600x900", "5mm", "single", 5)} for up
            to 5, {total("600x900", "5mm", "single", 10)} for 6 to 10, and{" "}
            {money(S900.price["5mm"].single.from100)} each ({total("600x900", "5mm", "single", 100)} total) at 100.
          </p>
          <SpecTable
            caption="Corflute sign totals by size, thickness, sides and quantity"
            head={["Size", "Thickness and sides", "1 to 5 signs", "6 to 10 signs", "20 signs", "50 signs", "100 signs"]}
            rows={PRICE_ROWS}
          />
          <p className="mt-3 text-sm text-charcoal/70 sm:hidden" aria-hidden="true">Swipe sideways to see every quantity →</p>
          <ul className="mt-4 max-w-3xl list-disc space-y-1 pl-5">
            <li>5 double sided 600 × 900mm signs in 5mm are {total("600x900", "5mm", "double", 5)}.</li>
            <li>10 single sided 900 × 1200mm signs in 5mm are {total("900x1200", "5mm", "single", 10)}.</li>
          </ul>
          <p className="mt-3 text-sm font-semibold">
            Prices include everything except delivery. Freight is quoted to your postcode.
          </p>

          <h3 className="mt-10 font-slab text-2xl font-bold">Eyelets and extra designs</h3>
          <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 leading-relaxed">
            <li>
              <strong>Eyelets</strong> are clear 25mm reinforced holes for cable
              ties, rope or hooks. They are {money(EYELET_EACH)} per eyelet per
              sign: {money(EYELET_EACH * 4)} a sign for 4 corners, or{" "}
              {money(EYELET_EACH * 2)} a sign for 2. Other positions on request.
            </li>
            <li>
              <strong>Extra designs:</strong> one design is included, and each
              extra design is {money(EXTRA_DESIGN)}. For example, 10 signs with
              3 different designs adds {money(EXTRA_DESIGN * 2)}.
            </li>
            <li>Stakes, frames and cable ties aren't included.</li>
          </ul>
        </div>
      </section>

      <TrustStrip tone="dark" />


      <MockupGallery id="mockups" heading="On a fence or fixed to a wall" items={[MOCKUPS.v4CorfluteWall]} />

      <section id="sizes" aria-labelledby="sizes-heading" className="scroll-mt-20 bg-sage-light py-14 sm:py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="rule mb-4" />
          <h2 id="sizes-heading" className="text-3xl sm:text-4xl">
            Which corflute size for which use
          </h2>
          <p className="mt-2 max-w-3xl text-lg leading-relaxed">
            We print three standard sizes, and each can be portrait or
            landscape.
          </p>
          <SpecTable
            caption="Corflute sign sizes by use"
            head={["Size", "Best for", "Orientation", "1 to 5 signs, single sided 5mm"]}
            rows={[
              ["600 × 450mm", "Small notices", "Landscape, or portrait", total(S450.id, "5mm", "single", 5)],
              ["600 × 900mm", "The usual sign for sites, sales and events", "Portrait, or landscape", total(S900.id, "5mm", "single", 5)],
              ["900 × 1200mm", "Signs read from further away", "Portrait, or landscape", total(S1200.id, "5mm", "single", 5)],
            ]}
          />
          <p className="mt-4 max-w-3xl">
            For directions, parking and sponsor boards, see our{" "}
            <a className={lk} href="/corflute-event-signs/">corflute event signs</a>.
          </p>

          <h3 className="mt-10 font-slab text-2xl font-bold">5mm or 3mm</h3>
          <p className="mt-2 max-w-3xl text-lg leading-relaxed">
            5mm is our standard and is noticeably stiffer. 3mm is lighter and
            suits short-term signs. The price table above shows the 3mm prices,
            so you can see the difference.
          </p>

          <h3 className="mt-8 font-slab text-2xl font-bold">Single or double sided</h3>
          <p className="mt-2 max-w-3xl text-lg leading-relaxed">
            Single sided suits walls, fences and windows. Double sided suits
            signs seen from two directions, like stakes and roadsides. For
            double sided signs, send a two-page PDF: page 1 is the front and
            page 2 is the back.
          </p>
        </div>
      </section>

      <MockupGallery id="size-finish" heading="Size and finish" compact note="Example images. Your print uses your artwork." items={[MOCKUPS.v4CorfluteScale, MOCKUPS.v4CorfluteEdge]} />

      <section id="mounting" aria-labelledby="mounting-heading" className="scroll-mt-20 py-14 sm:py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="rule mb-4" />
          <h2 id="mounting-heading" className="text-3xl sm:text-4xl">
            Mounting and flute direction
          </h2>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed">
            Corflute has hollow flutes running one way through the board. On
            wire ground stakes, the flutes must run vertically so the stake legs
            slide in. Cable-tied to a pole, post or fence, horizontal flutes
            give more strength and stop the sign wrapping around the pole in the
            wind. Tell us how you'll mount your signs and we'll set the
            direction to suit. Eyelets make tying signs to fences and posts
            quick and neat. The boards arrive ready for you to put up.
          </p>
        </div>
      </section>

      <section id="artwork-setup" aria-labelledby="artwork-setup-heading" className="scroll-mt-20 bg-cream py-14 sm:py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="rule mb-4" />
          <h2 id="artwork-setup-heading" className="text-3xl sm:text-4xl">
            Artwork setup for corflute signs
          </h2>
          <p className="mt-2 max-w-3xl text-lg leading-relaxed">
            These numbers come from our own artwork guides.
          </p>
          <SpecTable
            caption="Corflute sign artwork size, bleed and safe area"
            head={["Size", "Artwork including bleed", "Finished size", "Safe area"]}
            rows={ARTWORK_ROWS}
          />
          <ul className="mt-4 max-w-3xl list-disc space-y-1 pl-5">
            <li>Bleed is 1mm on every edge.</li>
            <li>The safe area is 20mm in from every edge. Keep logos, text and phone numbers inside it.</li>
            <li>If you order eyelets, keep 40mm clear wherever an eyelet goes.</li>
          </ul>
          <h3 className="mt-8 font-slab text-2xl font-bold">File checklist</h3>
          <ul className="mt-3 max-w-3xl list-disc space-y-1 pl-5 leading-relaxed">
            <li>Send a print-ready PDF, in CMYK, with fonts outlined and images embedded.</li>
            <li>Build at 100% scale, with images at least 130 ppi at full size.</li>
            <li>Leave off crop marks, trim marks and registration marks.</li>
            <li>Double sided signs: a two-page PDF, front then back.</li>
          </ul>
          <p className="mt-4 max-w-3xl">
            Download the{" "}
            <a className={lk} href="#artwork">artwork guides and templates</a>{" "}
            below, read{" "}
            <a className={lk} href="/artwork-help/">artwork help</a> or{" "}
            <a className={lk} href="/guides/print-ready-artwork/">how to set up print-ready artwork</a>,
            then run your file through the{" "}
            <a className={lk} href="/check-artwork/?product=corflute-signs">artwork checker</a>.
            Attach your file or paste a link on the{" "}
            <a className={lk} href={quoteHref("corflute-signs")}>quote form</a>.
          </p>
        </div>
      </section>

      <section aria-label="Custom sizes and rigid signs" className="py-14 sm:py-16">
        <div className="mx-auto grid max-w-site gap-10 px-4 sm:px-6 md:grid-cols-2">
          <div>
            <div className="rule mb-4" />
            <h2 className="text-3xl sm:text-4xl">Custom sizes</h2>
            <p className="mt-3 text-lg leading-relaxed">
              Need a size that isn't listed? Choose <strong>Custom size</strong>{" "}
              in the price calculator above, enter the width and height, and
              you'll see the price straight away. Cut-out shapes are quoted on
              request: mention it in the quote form notes.
            </p>
          </div>
          <div>
            <div className="rule mb-4" />
            <h2 className="text-3xl sm:text-4xl">Corflute or a rigid sign?</h2>
            <p className="mt-3 text-lg leading-relaxed">
              Corflute suits lots of signs for short to medium term use. If you
              need something stiffer, look at aluminium composite or an A-frame.
              Our{" "}
              <a className={lk} href="/guides/corflute-vs-rigid-signs/">corflute vs rigid signs guide</a>{" "}
              compares them, and our{" "}
              <a className={lk} href="/a-frames/">A-frames</a> include corflute
              insert and folding A-frames. For larger fence signs, see{" "}
              <a className={lk} href="/mesh-banners/">mesh banners</a>.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="ordering-heading" className="bg-sage-light py-14 sm:py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="rule mb-4" />
          <h2 id="ordering-heading" className="text-3xl sm:text-4xl">
            Ordering and delivery
          </h2>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed">
            There is no checkout on this website. Tell us the size, single or
            double sided, and how many signs on the{" "}
            <a className={lk} href={quoteHref("corflute-signs")}>quote form</a>.
            We'll email you a quote with freight included, usually within one
            business day. You approve the quote and the proof, and pay by
            invoice once your artwork is approved. {TURNAROUND} We print and
            deliver Australia-wide: see{" "}
            <a className={lk} href="/delivery/">delivery</a>.
          </p>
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
            Each guide shows the artwork size, bleed and safe area, and where
            eyelets go. The templates are full size (100% scale) PDFs you can
            design on, with a front and a back page for double sided signs. Send
            a print-ready PDF with your quote request, or ask us for design
            help.
          </p>
          <ArtworkCheckLink product="corflute-signs" />
          <div className="mt-6 space-y-3">
            <DownloadGroup
              title="Corflute sign sizes"
              items={DOWNLOADS}
              track="corflute"
              open
            />
          </div>
        </div>
      </section>

      <ProductSeo slug="corflute-signs" />

      <QuoteCta slug={"corflute-signs"} label={"corflute signs"} />

      <FaqList
        id="cf-faq-heading"
        title="Corflute sign FAQ"
        faqs={faqs}
        email={QUOTE_EMAIL}
      />
    </>
  );
}
