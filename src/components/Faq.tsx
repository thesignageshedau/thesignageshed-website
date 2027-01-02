import { SHOP } from "../data/products";

const link = "font-medium text-[#0066cc] underline underline-offset-4 hover:opacity-80";

const allFaqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "What do you make?",
    a: <>Printed signage and event gear, delivered Australia-wide: A-frames, corflute signs, pull up banners, media walls, table covers, flags, gazebos, market umbrellas and vinyl and mesh banners.</>,
  },
  {
    q: "How do I get a quote?",
    a: <>Fill in our <a className={link} href="/quote/">quote form</a>, or use the Quote button next to any price on a product page. Tell us the product, size, quantity and when you need it. We reply by email, usually within one business day.</>,
  },
  {
    q: "What about artwork and templates?",
    a: <>Send print-ready artwork at the finished size, or send us your logo and wording and we'll set it up for you. If you'd like to design it yourself, download the guide and template for your product from our <a className={link} href="/artwork-help/">artwork help page</a>.</>,
  },
  {
    q: "Will I see a proof before it's printed?",
    a: <>Always. We send you a digital proof, and nothing is printed until you approve it in writing.</>,
  },
  {
    q: "How long does it take?",
    a: <>Within 3 days of artwork approval, depending on order size. Need it by a date? Put it in the Notes box on the quote form and we'll let you know if it's tight.</>,
  },
  {
    q: "Do you deliver?",
    a: <>Yes, Australia-wide. Freight depends on the product's size and weight, and it's included on your quote. See <a className={link} href="/delivery/">how delivery works</a>.</>,
  },
  {
    q: "How do I pay?",
    a: <>Payment is due once your artwork is approved.</>,
  },
  {
    q: "Do you install signs?",
    a: <>No. We print and deliver, and everything arrives ready to put up yourself, with the fittings listed on each product page.</>,
  },
  {
    q: "Digital products: how do I get my files?",
    a: <>Straight away. Gumroad gives you a download link on screen and by email; on Etsy the files are in your Purchases page. The spreadsheets are .xlsx and work in Excel and Google Sheets, with your rates and materials in a settings tab.</>,
  },
  {
    q: "Digital products: refunds?",
    a: <>No change-of-mind refunds on downloads, but if a file is faulty or not as described we'll fix it or refund you. Your rights under Australian Consumer Law aren't affected.</>,
  },
  {
    q: "I have a question that isn't here.",
    a: <>Email us at <a className={link} href={`mailto:${SHOP.email}`}>{SHOP.email}</a> and we'll get back to you.</>,
  },
];

/** Signage FAQs on the home page; digital = the spreadsheet FAQs on the sign shop page. */
export default function Faq({ digital = false }: { digital?: boolean }) {
  const faqs = allFaqs.filter((f) =>
    digital ? f.q.startsWith("Digital products") || f.q.startsWith("I have a question") : !f.q.startsWith("Digital products"),
  );
  return (
    <section
      id="faq"
      data-band={digital ? undefined : "light"}
      className={`scroll-mt-20 py-24 sm:py-32 ${digital ? "" : "bg-[#f5f5f7] text-[#1d1d1f]"}`}
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${digital ? "text-[#2997ff]" : "text-[#0066cc]"}`}>
          Questions
        </p>
        <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
          Frequently asked.
        </h2>
        <div
          data-faq
          className={`mt-10 divide-y rounded-[24px] border ${
            digital
              ? "divide-charcoal/15 border-charcoal/15 bg-white"
              : "divide-black/10 border-black/[0.08] bg-white shadow-[0_12px_36px_-24px_rgba(0,0,0,0.16)]"
          }`}
        >
          {faqs.map((f) => (
            <details key={f.q} className="group p-5 sm:p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold tracking-[-0.015em] sm:text-lg [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xl font-light transition-transform duration-200 group-open:rotate-45 ${
                    digital ? "text-rust" : "bg-[#f5f5f7] text-[#0066cc]"
                  }`}
                >
                  +
                </span>
              </summary>
              <p className={`mt-3 text-sm leading-relaxed sm:text-base ${digital ? "" : "text-[#6e6e73]"}`}>
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
