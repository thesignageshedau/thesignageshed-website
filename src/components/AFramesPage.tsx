import ProductSeo from "./ProductSeo";
import QuoteCta from "./QuoteCta";
import ArtworkCheckLink from "./ArtworkCheckLink";
import TrustStrip from "./TrustStrip";
import { quoteHref } from "../data/quoteProducts";
import { type ReactNode } from "react";
import { QUOTE_EMAIL, TURNAROUND } from "../data/mediaWalls";
import {
  DOWNLOAD_GROUPS,
  FROM_PRICE,
  ITEMS,
  PRICE_NOTES,
  QTY_COLUMNS,
  TYPES,
  money,
  type AFrameItem,
  type FrameType,
} from "../data/aFrames";
import { homeSection } from "../lib/routes";
import MockupImage from "./MockupImage";
import MockupGallery from "./MockupGallery";
import { MOCKUPS } from "../data/mockups";
import {
  DownloadGroup,
  FaqList,
  QuoteButton,
  priceTd,
  scrollToId,
  td,
  th,
} from "./PriceParts";

const item = (id: string) => ITEMS.find((i) => i.id === id)!;
const LAST = QTY_COLUMNS.length - 1;
const sizesOf = (type: FrameType) =>
  ITEMS.filter((i) => i.type === type && !i.replacement).map((i) => i.size);
/** Sizes joined by commas, each size kept on one line. */
const SizeList = ({ sizes }: { sizes: string[] }) => (
  <>
    {sizes.map((z, n) => (
      <span key={z}>
        {n > 0 && ", "}
        <span className="whitespace-nowrap">{z}</span>
      </span>
    ))}
  </>
);
const INSERTS = ITEMS.find((i) => i.replacement)!;
const foldingMin = () =>
  ITEMS.filter((i) => i.type === "folding").reduce((a, b) =>
    b.price[0] < a.price[0] ? b : a,
  );

/** Comparison rows: one per A-frame type, prices read from ITEMS (same data as the price table). */
const COMPARE: {
  type: FrameType;
  sizes: string[];
  one: { item: AFrameItem; note?: string }[];
  qty: { item: AFrameItem; note?: string }[];
  change: ReactNode;
}[] = [
  {
    type: "printed",
    sizes: sizesOf("printed"),
    one: [
      { item: item("printed-600x900"), note: "600 × 900mm" },
      { item: item("printed-900x1200"), note: "900 × 1200mm" },
    ],
    qty: [
      { item: item("printed-600x900"), note: "600 × 900mm" },
      { item: item("printed-900x1200"), note: "900 × 1200mm" },
    ],
    change: "Ask us",
  },
  {
    type: "insert",
    sizes: sizesOf("insert"),
    one: [{ item: item("insert-600x900") }],
    qty: [{ item: item("insert-600x900") }],
    change: (
      <>
        Replacement inserts from {money(INSERTS.price[0])} a pair
        <span className="block text-xs font-normal text-charcoal/70">
          {money(INSERTS.price[LAST])} a pair at {QTY_COLUMNS[LAST]}
        </span>
      </>
    ),
  },
  {
    type: "folding",
    sizes: sizesOf("folding"),
    one: [{ item: foldingMin(), note: "from" }],
    qty: [{ item: foldingMin(), note: "from" }],
    change: (
      <>
        New sign from {money(foldingMin().price[0])}
        <span className="block text-xs font-normal text-charcoal/70">
          Printed onto the sign, so a new message means a new sign
        </span>
      </>
    ),
  },
];

function PriceLines({
  lines,
  col,
}: {
  lines: { item: AFrameItem; note?: string }[];
  col: "one" | "qty";
}) {
  return (
    <>
      {lines.map(({ item: i, note }) => {
        const v = col === "one" ? i.price[0] : i.price[LAST];
        return (
          <span key={i.id} className="block whitespace-nowrap">
            {note === "from" ? "From " : ""}
            {money(v)}
            {note && note !== "from" && (
              <span className="ml-1 text-xs font-normal text-charcoal/70">
                {note}
              </span>
            )}
          </span>
        );
      })}
    </>
  );
}

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "Which A-frame should I choose?",
    a: (
      <>
        A printed aluminium A-frame is the most durable and looks the most
        premium, for a sign that lives outside your shop every day. An insert
        A-frame is great when your message changes, because you only re-order
        the inserts. The folding corflute A-frame is the lightest and
        cheapest, for events and short promotions.
      </>
    ),
  },
  {
    q: "What do the quantity prices mean?",
    a: (
      <>
        The prices in the table are per A-frame (or per pair of replacement
        inserts). The more you order of the same item, the lower the price each.
        For example, 5 to 9 of the same A-frame are charged at the "5 to 9"
        price each.
      </>
    ),
  },
  {
    q: "Can I buy just the inserts?",
    a: (
      <>
        Yes. Replacement inserts for our Insert A-frames are
        sold in pairs (a front and a back), so you can change your message
        without buying a new frame.
      </>
    ),
  },
  {
    q: "Are they printed on both sides?",
    a: (
      <>
        Yes. Every A-frame has a printed front and back. Use the same design on
        both sides, or send us a different design for each side.
      </>
    ),
  },
  {
    q: "What colour are the frames?",
    a: (
      <>
        Ask us if you need a particular frame colour, and we'll let you know
        what's available.
      </>
    ),
  },
  {
    q: "Will it blow over?",
    a: (
      <>
        A-frames are made for outdoor use, but any sign can move in strong wind.
        Bring it inside in bad weather, and use a weight or a chain on a windy
        corner.
      </>
    ),
  },
  {
    q: "Will I see a proof before it's printed?",
    a: (
      <>
        Always. We send you a digital proof, and nothing is printed until you
        approve it in writing.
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
    q: "What size A-frame should I get?",
    a: (
      <>
        It depends on where the sign will go and how far away people will
        read it. The {sizesOf("printed")[0]} size suits most shopfronts and
        footpaths, and it's available as a printed aluminium or insert
        A-frame. Choose the larger
        {" "}{sizesOf("printed")[1]} printed aluminium A-frame when you want the
        sign to stand out from further away. Folding corflute A-frames come in
        {" "}{sizesOf("folding").slice(0, -1).join(", ")} and{" "}
        {sizesOf("folding").slice(-1)[0]}. Our listed sizes are the size of the
        printed panels, not the whole frame, which stands taller on its legs.
      </>
    ),
  },
  {
    q: "Do I need council permission for an A-frame on the footpath?",
    a: (
      <>
        It depends on where you are. Many councils have rules about signs on
        footpaths, such as where they can go and how much space must be left
        for people walking past, so check with your local council before you
        put an A-frame on the footpath. We print and deliver A-frames
        Australia-wide and don't install them.
      </>
    ),
  },
];

export default function AFramesPage() {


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
            <p className="eyebrow mt-8">Printed A-frame signs, delivered Australia-wide</p>
            <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">
              A-frame signs
            </h1>
            <p className="mt-2 font-slab text-xl text-cream/90 sm:text-2xl">
              Signs that bring people through the door
            </p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/90">
              Double sided sandwich boards, also called A-boards, for
              shopfronts, cafés, markets and events. Choose printed aluminium,
              a frame with swappable inserts or a light folding corflute
              A-frame.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                className="btn-rust"
                onClick={() => scrollToId("prices")}
              >
                See prices
              </button>
              <a href={quoteHref("a-frames")} className="btn-ghost-light">
                Get a quote
              </a>
            </div>
            <p className="mt-4 text-sm text-cream/85">
              No artwork? Send your logo and wording and we'll set it up.{" "}
              <a href="/artwork-help/" className="font-semibold text-rust-light underline underline-offset-4 hover:text-white">Artwork help</a>
            </p>
            <p className="mt-5 text-sm font-semibold text-cream/80">
              From {money(FROM_PRICE)}
            </p>
          </div>
          <MockupImage
            mockup={MOCKUPS.v4AFrames}
            square
            eager
            sizes="(min-width: 768px) 448px, calc(100vw - 32px)"
            className="mx-auto w-full max-w-md rounded-xl shadow-xl ring-4 ring-rust/70"
          />
        </div>
      </section>
      {/* Compare the three A-frames */}
      <section
        id="compare"
        aria-labelledby="compare-heading"
        className="bg-sage-light py-12 sm:py-14"
      >
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="rule mb-4" />
          <h2 id="compare-heading" className="text-3xl sm:text-4xl">
            Which A-frame should I choose?
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed">
            Choose a printed aluminium A-frame for a sign that lives outside
            your shop every day, an insert A-frame if your message changes
            often, and a folding corflute A-frame for events, markets and short
            promotions. All three are printed on both sides.
          </p>
          <p className="mt-6 text-sm font-semibold text-charcoal/70 sm:hidden" aria-hidden="true">Swipe sideways to see the full comparison →</p>
          <div className="relative mt-3 overflow-x-auto rounded-xl border-2 border-charcoal/15 bg-white sm:mt-8">
            <table className="w-full text-left">
              <caption className="sr-only">Compare printed aluminium, insert and folding corflute A-frames</caption>
              <thead className="bg-charcoal text-cream">
                <tr>
                  <th scope="col" className={th}>A-frame</th>
                  <th scope="col" className={th}>
                    Size
                    <span className="block text-xs font-normal text-cream/75">panel size</span>
                  </th>
                  <th scope="col" className={th}>
                    <span className="whitespace-nowrap">Price for 1</span>
                  </th>
                  <th scope="col" className={th}>
                    <span className="whitespace-nowrap">Price each at {QTY_COLUMNS[LAST]}</span>
                  </th>
                  <th scope="col" className={th}>Cost to change the message</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/10">
                {COMPARE.map((r) => (
                  <tr key={r.type}>
                    <th scope="row" className={`${td} min-w-[10rem] font-bold`}>
                      {TYPES.find((t) => t.id === r.type)!.title}
                    </th>
                    <td className={`${td} min-w-[9rem]`}>
                      <SizeList sizes={r.sizes} />
                    </td>
                    <td className={priceTd}>
                      <PriceLines lines={r.one} col="one" />
                    </td>
                    <td className={priceTd}>
                      <PriceLines lines={r.qty} col="qty" />
                    </td>
                    <td className={`${td} min-w-[12rem]`}>{r.change}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-charcoal/80">
            Prices exclude delivery, which we quote to your postcode.{" "}
            <button
              type="button"
              onClick={() => scrollToId("prices")}
              className="inline-flex min-h-11 items-center font-semibold text-rust-dark underline underline-offset-4"
            >
              See all quantity prices
            </button>
          </p>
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
          <p className="mt-2 max-w-3xl text-lg">
            Price each, in Australian dollars, by how many of the same item you
            order.
          </p>
          <p className="mt-4 text-sm font-semibold text-charcoal/70 sm:hidden" aria-hidden="true">Swipe sideways to see all prices →</p>
          <div className="relative mt-8 overflow-x-auto rounded-xl border-2 border-charcoal/15 bg-white">
            <table className="w-full text-left">
              <caption className="sr-only">A-frame prices</caption>
              <thead className="bg-charcoal text-cream">
                <tr>
                  <th scope="col" className={th}>
                    A-frame
                  </th>
                  {QTY_COLUMNS.map((c) => (
                    <th key={c} scope="col" className={th}>
                      <span className="whitespace-nowrap">{c}</span>
                      <span className="block whitespace-nowrap text-xs font-normal text-cream/75">
                        each
                      </span>
                    </th>
                  ))}
                  <th scope="col" className={th}>
                    <span className="sr-only">Quote</span>
                  </th>
                </tr>
              </thead>
              {TYPES.map((t) => (
                <tbody key={t.id} className="divide-y divide-charcoal/10">
                  <tr className="bg-cream">
                    <th
                      scope="colgroup"
                      colSpan={QTY_COLUMNS.length + 2}
                      className={`${td} font-slab text-lg font-bold`}
                    >
                      {t.title}
                    </th>
                  </tr>
                  {ITEMS.filter((i) => i.type === t.id).map((i) => (
                    <tr key={i.id}>
                      <th
                        scope="row"
                        className={`${td} min-w-[11rem] font-bold`}
                      >
                        {i.replacement
                          ? "Replacement inserts (pair)"
                          : "A-frame"}{" "}
                        {i.size}
                        <span className="block text-xs font-normal text-charcoal/70">
                          {i.includes}
                        </span>
                      </th>
                      {i.price.map((p, n) => (
                        <td key={QTY_COLUMNS[n]} className={priceTd}>
                          {money(p)}
                        </td>
                      ))}
                      <td className={td}>
                        <QuoteButton
                          label={i.label}
                          href={quoteHref("a-frames", i.id)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
          <div className="mt-6 flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:gap-x-6">
            <p>
              <strong>Folding corflute:</strong> carry handle cut-out optional
              (same price).
            </p>
            <p>
              <strong>Replacement inserts:</strong> the price per pair drops a lot from 5 pairs.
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


      <MockupGallery id="mockups" heading="Printed aluminium, insert or folding corflute" items={[MOCKUPS.v4AFramePrinted, MOCKUPS.v4AFrameInsert, MOCKUPS.v4AFrameCorflute]} />

      {/* Sizes */}
      <section
        id="sizes"
        aria-labelledby="sizes-heading"
        className="scroll-mt-20 py-12 sm:py-14"
      >
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="rule mb-4" />
          <h2 id="sizes-heading" className="text-3xl sm:text-4xl">
            A-frame sizes
          </h2>
          <div className="mt-6 max-w-3xl overflow-x-auto rounded-xl border-2 border-charcoal/15 bg-white">
            <table className="w-full text-left">
              <caption className="sr-only">A-frame sizes by type (printed panel size)</caption>
              <thead className="bg-charcoal text-cream">
                <tr>
                  <th scope="col" className={th}>A-frame</th>
                  <th scope="col" className={th}>Panel sizes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/10">
                {TYPES.map((t) => (
                  <tr key={t.id}>
                    <th scope="row" className={`${td} font-bold`}>{t.title}</th>
                    <td className={td}>
                      <SizeList sizes={sizesOf(t.id)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-sm text-charcoal/80">
            These are the sizes of the printed panels, not the whole A-frame.
            The frame stands taller than the panel because of its legs. Every
            A-frame is printed on the front and back, with the same design or a
            different design on each side.
          </p>
        </div>
      </section>

      <MockupGallery id="size-finish" heading="Size and finish" compact note="Example images. Your print uses your artwork." items={[MOCKUPS.v4AFrameScale, MOCKUPS.v4CorfluteEdge]} />

      {/* Types */}
      <section
        aria-labelledby="types-heading"
        className="bg-sage-light py-14 sm:py-16"
      >
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="rule mb-4" />
          <h2 id="types-heading" className="text-3xl sm:text-4xl">
            Choose your A-frame
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {TYPES.map((t) => (
              <div
                key={t.id}
                className="rounded-xl border-2 border-charcoal/15 bg-white p-6"
              >
                <h3 className="font-slab text-xl font-bold">{t.title}</h3>
                <p className="mt-2 leading-relaxed">{t.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm">
            Every A-frame is printed on both sides with your artwork. Prices
            include the frame and printing, except replacement inserts, which
            are printed inserts only.
          </p>
        </div>
      </section>

      {/* Replacement inserts and outdoor use */}
      <section
        aria-labelledby="inserts-heading"
        className="py-12 sm:py-14"
      >
        <div className="mx-auto grid max-w-site gap-10 px-4 sm:px-6 md:grid-cols-2">
          <div>
            <div className="rule mb-4" />
            <h2 id="inserts-heading" className="text-2xl sm:text-3xl">
              Changing your message: replacement inserts
            </h2>
            <p className="mt-4 leading-relaxed">
              Insert A-frames take new printed {INSERTS.size} corflute inserts,
              sold in pairs (a front and a back), so you can change your message
              without buying a new frame. Replacement inserts are{" "}
              {money(INSERTS.price[0])} for 1 pair, and the price per pair drops
              as you order more, down to {money(INSERTS.price[LAST])} a pair at{" "}
              {QTY_COLUMNS[LAST]}.
            </p>
            <p className="mt-3 leading-relaxed">
              Folding corflute A-frames have the artwork printed onto the sign,
              so a new message means a new sign.
            </p>
          </div>
          <div>
            <div className="rule mb-4" />
            <h2 id="outdoors-heading" className="text-2xl sm:text-3xl">
              Using your A-frame outdoors
            </h2>
            <p className="mt-4 leading-relaxed">
              <strong>Wind:</strong> A-frames are made for outdoor use, but any
              sign can move in strong wind. Bring it inside in bad weather, and
              use a weight or a chain on a windy corner.
            </p>
            <p className="mt-3 leading-relaxed">
              <strong>Footpaths:</strong> many councils have rules for signs on
              the footpath, so check your local council's rules before putting
              an A-frame out.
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
            Each guide shows the artwork size, bleed and safe area for that
            A-frame. The templates are full size (100% scale) PDFs with a front
            and a back page. Replacement inserts use the same guide and template
            as their A-frame. Send a print-ready PDF with your quote request, or
            ask us for design help.
          </p>
          <ArtworkCheckLink product="a-frames" />
          <div className="mt-6 space-y-3">
            {DOWNLOAD_GROUPS.map((g) => (
              <DownloadGroup
                key={g.title}
                title={g.title}
                items={g.items}
                track="a-frame"
              />
            ))}
          </div>
        </div>
      </section>

      <ProductSeo slug="a-frames" />
      <nav aria-label="More A-frame ideas" className="bg-cream">
        <ul className="mx-auto -mt-6 flex max-w-site flex-wrap gap-x-6 gap-y-2 px-4 pb-8 sm:px-6">
          <li>
            <a href="/shops-and-cafes/" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-rust">Signage for shops and cafés</a>
          </li>
          <li>
            <a href="/markets-and-stalls/" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-rust">Signage for markets and stalls</a>
          </li>
        </ul>
      </nav>

      <QuoteCta slug={"a-frames"} label={"A-frames"} />

      <FaqList
        id="af-faq-heading"
        title="A-frame FAQ"
        faqs={faqs}
        email={QUOTE_EMAIL}
      />
    </>
  );
}
