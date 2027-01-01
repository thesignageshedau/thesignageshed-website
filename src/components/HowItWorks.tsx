const STEPS = [
  {
    num: "01",
    title: "Request a quote",
    body: "Choose your products, sizes and postcode. We'll email you a quote with freight included, usually within one business day.",
  },
  {
    num: "02",
    title: "Approve your quote & proof",
    body: "Attach print-ready artwork or send your logo and wording and we'll set it up. Nothing prints until you approve the digital proof.",
  },
  {
    num: "03",
    title: "Pay by invoice & delivered",
    body: "Once you approve your quote, pay by invoice. We print your order and deliver it straight to you anywhere in Australia.",
  },
];

export default function HowItWorks() {
  return (
    <section
      aria-labelledby="how-heading"
      data-band="dark"
      className="bg-black py-24 text-[#f5f5f7] sm:py-32"
    >
      <div className="mx-auto max-w-site px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2997ff]">
            How it works
          </p>
          <h2
            id="how-heading"
            className="mt-3 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#f5f5f7] sm:text-6xl"
          >
            Three simple steps.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#a1a1a6]">
            No on-site checkout surprises. Straightforward quoting, proofs before print, and Australia-wide delivery.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {STEPS.map((s) => (
            <li
              key={s.num}
              className="rounded-[24px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-md transition-colors hover:border-white/20 sm:p-8"
            >
              <span className="text-sm font-semibold tracking-[0.08em] text-[#2997ff]">
                {s.num}
              </span>
              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-[#f5f5f7]">
                {s.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#a1a1a6]">
                {s.body}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-10 text-center text-sm text-[#a1a1a6]">
          Ready to start?{" "}
          <a href="/quote/" className="font-medium text-[#2997ff] underline-offset-4 hover:underline">
            Get a quote
          </a>
          , see{" "}
          <a href="/delivery/" className="font-medium text-[#2997ff] underline-offset-4 hover:underline">
            how delivery works
          </a>{" "}
          or browse our{" "}
          <a href="/guides/" className="font-medium text-[#2997ff] underline-offset-4 hover:underline">
            signage guides
          </a>
          .
        </p>
      </div>
    </section>
  );
}
