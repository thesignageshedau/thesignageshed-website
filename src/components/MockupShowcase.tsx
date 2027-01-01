import MockupImage from "./MockupImage";
import { MOCKUPS, type Mockup } from "../data/mockups";

const GALLERY: { href: string; label: string; caption: string; mockup: Mockup }[] = [
  {
    href: "/media-walls/",
    label: "Tension fabric media walls",
    caption: "Stretch fabric backdrop for conferences, foyers and press walls.",
    mockup: MOCKUPS.v4MediaWallLed,
  },
  {
    href: "/pull-up-banners/",
    label: "Pull up banners",
    caption: "Anti-curl matte print with a padded carry bag included.",
    mockup: MOCKUPS.v4PullUp,
  },
  {
    href: "/gazebos/",
    label: "Printed gazebos",
    caption: "3×3m and 6×3m pop-up marquees with optional back and side walls.",
    mockup: MOCKUPS.v4Gazebo,
  },
  {
    href: "/corflute-signs/",
    label: "Corflute signs",
    caption: "Weatherproof Australian-made 5mm or 3mm board in three standard sizes.",
    mockup: MOCKUPS.v4Corflute,
  },
  {
    href: "/a-frames/",
    label: "Footpath A-frames",
    caption: "Metal, insert and folding corflute A-frames for cafés and shops.",
    mockup: MOCKUPS.v4AFramePrinted,
  },
  {
    href: "/table-covers/",
    label: "Fitted table covers",
    caption: "Full-colour stretch and fitted cloths for expos and stalls.",
    mockup: MOCKUPS.v4TableCover,
  },
];

/**
 * Honest mockup gallery in place of social proof/reviews (we do not publish fake reviews or stats).
 * Every image is clearly labelled as a product mockup shown with our own branding.
 */
export default function MockupShowcase() {
  return (
    <section
      aria-labelledby="mockups-heading"
      data-band="light"
      className="bg-[#f5f5f7] py-24 text-[#1d1d1f] sm:py-32"
    >
      <div className="mx-auto max-w-site px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0066cc]">
            Product mockups
          </p>
          <h2
            id="mockups-heading"
            className="mt-3 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#1d1d1f] sm:text-6xl"
          >
            Built to look sharp up close.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#6e6e73] sm:text-lg">
            Product mockups shown with our own branding. Your print uses your artwork, and we send a
            digital proof before anything goes to print.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group block overflow-hidden rounded-[24px] bg-white ring-1 ring-black/[0.06] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.28)]"
              >
                <div className="overflow-hidden bg-[#ececef]">
                  <MockupImage
                    mockup={item.mockup}
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, calc(100vw - 32px)"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-base font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#6e6e73]">
                    {item.caption}
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
