import { SHOP } from "../data/products";

export default function Contact() {
  return (
    <section
      id="contact"
      data-band="dark"
      className="scroll-mt-20 bg-black py-24 text-[#f5f5f7] sm:py-32"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2997ff]">
          Get started
        </p>
        <h2 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-[#f5f5f7] sm:text-6xl">
          Ready to stand out?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[#a1a1a6] sm:text-xl">
          Tell us what you need and we'll email you a quote with freight included, usually within one
          business day. No payment now.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <a href="/quote/" className="btn-rust px-8 py-3.5 text-base" data-track="quote-final-cta">
            Get a quote
          </a>
          <a
            href={`mailto:${SHOP.email}`}
            className="btn-ghost-light px-6 py-3.5 text-base break-all"
          >
            {SHOP.email}
          </a>
        </div>
      </div>
    </section>
  );
}
