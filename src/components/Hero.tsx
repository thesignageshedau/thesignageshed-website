import MockupImage from "./MockupImage";
import { MOCKUPS } from "../data/mockups";
import * as MW from "../data/mediaWalls";

const money = (n: number) => `$${n.toLocaleString("en-AU", { maximumFractionDigits: 2 })}`;

export default function Hero() {
  return (
    <section
      id="top"
      data-band="dark"
      className="relative flex min-h-[92svh] flex-col justify-center overflow-hidden bg-black text-[#f5f5f7]"
    >
      {/* Subtle monochrome studio spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_70%,rgba(255,255,255,0.08),transparent_70%)]"
      />

      <div className="relative mx-auto w-full max-w-site px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow mb-5 text-[#2997ff]">
            Printed signage &amp; event gear · Australia-wide
          </p>
          <h1 className="text-5xl font-semibold leading-[1.03] tracking-[-0.04em] text-[#f5f5f7] sm:text-7xl lg:text-[5.25rem]">
            Signs that get you seen.
          </h1>
          <p className="hero-sub mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#a1a1a6] sm:text-2xl sm:leading-snug">
            Precision-printed media walls, pull up banners, flags, gazebos and signs, delivered
            straight to you anywhere in Australia.
          </p>

          <div className="hero-ctas mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a href="/quote/" className="btn-rust px-7 py-3.5 text-base" data-track="quote-hero">
              Get a quote
            </a>
            <a href="#products" className="btn-ghost-light px-7 py-3.5 text-base" data-track="signage-hero">
              Shop by product
            </a>
          </div>

          <p className="mt-5 text-sm text-[#86868b]">
            No artwork? Send your logo and wording and we'll set it up.{" "}
            <a
              href="/artwork-help/"
              className="font-medium text-[#2997ff] underline-offset-4 hover:underline"
            >
              Artwork help
            </a>
          </p>
        </div>

        {/* Sculptural hero product piece */}
        <div className="mx-auto mt-14 max-w-5xl sm:mt-16">
          <div className="hero-float relative overflow-hidden rounded-[28px] border border-white/10 bg-[#111113] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.95)]">
            <MockupImage
              mockup={MOCKUPS.v4MediaWall}
              eager
              priority
              sizes="(min-width: 1152px) 1024px, calc(100vw - 32px)"
              className="aspect-[16/10] w-full object-cover sm:aspect-[16/9]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 sm:bottom-6 sm:left-6 sm:right-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-4 py-1.5 text-xs font-medium text-[#f5f5f7] backdrop-blur-xl sm:text-sm">
                Tension fabric media walls · From {money(MW.FROM_PRICE)}
              </span>
              <a
                href="/media-walls/"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/60 px-4 py-1.5 text-xs font-medium text-[#2997ff] backdrop-blur-xl transition-colors hover:bg-black/80 sm:text-sm"
              >
                Explore media walls
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
