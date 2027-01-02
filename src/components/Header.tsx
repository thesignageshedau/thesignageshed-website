import { useEffect, useRef, useState } from "react";
import { asset } from "../lib/asset";
import { quoteHref, QUOTE_PRODUCTS } from "../data/quoteProducts";
import { INDUSTRIES, SHOP_BY_LABEL } from "../data/industries";
import { MUCH_MORE_NAV } from "./MuchMore";
import { useTheme } from "../lib/theme";
import {
  A_FRAMES_HREF,
  CLOTHING_HREF,
  CORFLUTE_SIGNS_HREF,
  FLAGS_HREF,
  GAZEBOS_HREF,
  MARKET_UMBRELLAS_HREF,
  BANNERS_HREF,
  MEDIA_WALLS_HREF,
  PULL_UP_BANNERS_HREF,
  TABLE_COVERS_HREF,
} from "../lib/routes";

function useProductSlug() {
  const read = () => {
    const m = window.location.pathname.match(/^\/([a-z-]+)/);
    const slug = m?.[1] ?? "";
    return QUOTE_PRODUCTS.some((p) => p.slug === slug && slug !== "other") ? slug : undefined;
  };
  const [slug, setSlug] = useState(read);
  useEffect(() => {
    const on = () => setSlug(read());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return slug;
}

function usePathname() {
  const read = () => window.location.pathname.replace(/\/$/, "") || "/";
  const [path, setPath] = useState(read);
  useEffect(() => {
    const on = () => setPath(read());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return path;
}

const products: { href: string; label: string }[] = [
  { href: MEDIA_WALLS_HREF, label: "Media walls" },
  { href: TABLE_COVERS_HREF, label: "Table covers" },
  { href: PULL_UP_BANNERS_HREF, label: "Pull up banners" },
  { href: BANNERS_HREF, label: "Vinyl and mesh banners" },
  { href: CORFLUTE_SIGNS_HREF, label: "Corflute signs" },
  { href: A_FRAMES_HREF, label: "A-frames" },
  { href: GAZEBOS_HREF, label: "Gazebos" },
  { href: FLAGS_HREF, label: "Teardrop and feather flags" },
  { href: MARKET_UMBRELLAS_HREF, label: "Market umbrellas" },
  { href: "/stretch-fabric-displays/", label: "Stretch fabric displays" },
  { href: "/table-top-banners/", label: "Table-top banners" },
  { href: "/acm-signs/", label: "ACM signs" },
  { href: "/rectangle-flags/", label: "Rectangle flags" },
  { href: "/lightbox-displays/", label: "Lightbox displays" },
  { href: "/big-head-cutouts/", label: "Big head cutouts" },
  { href: "/seg-fabric-frames/", label: "SEG fabric frames" },
  { href: "/crowd-barriers/", label: "Crowd barrier frames and covers" },
  { href: "/selfie-frames/", label: "Selfie frames" },
  { href: "/car-magnets/", label: "Car magnets" },
  { href: "/business-cards/", label: "Business cards" },
  { href: "/printed-vinyl/", label: "Printed vinyl stickers" },
  { href: "/wall-murals/", label: "Wall murals" },
  { href: "/posters/", label: "Posters" },
  { href: "/foam-pvc-signs/", label: "Foam PVC signs and counter cards" },
  { href: "/window-clings/", label: "Window clings" },
  { href: "/x-banner-stands/", label: "X-banner stands" },
  { href: "/fabric-display-cubes/", label: "Fabric display cubes" },
  { href: "/printed-chairs/", label: "Director's and deck chairs" },
  { href: "/arch-banners/", label: "Arch banners" },
  { href: "/packs/", label: "Signage packs: clubs, schools, sites, events" },
];
const signShops = { href: "/for-sign-shops/", label: "For sign shops: pricing spreadsheets" };
const howItWorks = [
  { href: "/check-artwork/", label: "Check your artwork" },
  { href: "/artwork-help/", label: "Artwork help" },
  { href: "/delivery/", label: "Delivery" },
];
const links: { href: string; label: string; show: string }[] = [
  { href: "/for-sign-shops/", label: "For sign shops", show: "hidden lg:block" },
  { href: "/#faq", label: "FAQ", show: "hidden lg:block" },
  { href: "/#contact", label: "Contact", show: "hidden md:block" },
];

function ProductsMenu({ isDark }: { isDark: boolean }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onHash = () => setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onHash);
    };
  }, [open]);

  const menuBg = isDark
    ? "border-white/15 bg-[#161617]/95 text-[#f5f5f7]"
    : "border-black/10 bg-white/95 text-[#1d1d1f]";
  const itemHover = isDark ? "hover:bg-white/10" : "hover:bg-black/[0.05]";
  const divider = isDark ? "border-white/10" : "border-black/10";
  const labelColor = isDark ? "text-[#2997ff]" : "text-[#0066cc]";

  return (
    <li ref={wrap} className="relative">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="products-menu"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-xs font-medium tracking-[-0.01em] transition-colors hover:text-[#2997ff] sm:px-3 sm:text-sm"
      >
        Products
        <svg aria-hidden viewBox="0 0 12 12" className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <ul
        id="products-menu"
        hidden={!open}
        className={`fixed left-4 right-4 top-[4.25rem] z-50 max-h-[calc(100dvh-5.5rem)] w-auto overflow-y-auto overscroll-contain rounded-2xl border py-2 shadow-2xl backdrop-blur-2xl md:absolute md:left-auto md:right-0 md:top-full md:mt-2 md:w-72 ${menuBg}`}
      >
        <li className="pt-1" role="presentation">
          <span className={`block px-4 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.14em] ${labelColor}`}>{SHOP_BY_LABEL}</span>
        </li>
        {INDUSTRIES.map((p) => (
          <li key={p.href}>
            <a href={p.href} onClick={() => setOpen(false)} className={`flex min-h-10 items-center px-4 py-1.5 text-sm transition-colors ${itemHover}`}>
              {p.label}
            </a>
          </li>
        ))}
        <li className={`mt-1.5 border-t pt-1.5 ${divider}`} role="presentation">
          <span className={`block px-4 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.14em] ${labelColor}`}>Products</span>
        </li>
        {products.map((p) => (
          <li key={p.href}>
            <a href={p.href} onClick={() => setOpen(false)} className={`flex min-h-10 items-center px-4 py-1.5 text-sm transition-colors ${itemHover}`}>
              {p.label}
            </a>
          </li>
        ))}
        <li>
          <a href="/quote/" onClick={() => setOpen(false)} className={`flex min-h-10 items-center px-4 py-1.5 text-sm font-medium transition-colors ${labelColor} ${itemHover}`}>
            {MUCH_MORE_NAV}
          </a>
        </li>
        <li className={`mt-1.5 border-t pt-1.5 ${divider}`} role="presentation">
          <span className={`block px-4 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.14em] ${labelColor}`}>How it works</span>
        </li>
        {howItWorks.map((p) => (
          <li key={p.href}>
            <a href={p.href} onClick={() => setOpen(false)} className={`flex min-h-10 items-center px-4 py-1.5 text-sm transition-colors ${itemHover}`}>
              {p.label}
            </a>
          </li>
        ))}
        <li className={`mt-1.5 border-t pt-1.5 lg:hidden ${divider}`}>
          <a href={signShops.href} onClick={() => setOpen(false)} className={`flex min-h-10 items-center px-4 py-1.5 text-sm opacity-85 transition-colors ${itemHover}`}>
            {signShops.label}
          </a>
        </li>
      </ul>
    </li>
  );
}

export default function Header() {
  const slug = useProductSlug();
  const onClothing = usePathname() === "/clothing";
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const linkCls =
    "inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-2 py-2 text-xs font-medium tracking-[-0.01em] transition-colors hover:text-[#2997ff] sm:px-3 sm:text-sm";

  return (
    <header className={`glass-bar sticky top-0 z-40 border-b transition-colors duration-200 ${isDark ? "text-[#f5f5f7]" : "text-[#1d1d1f]"}`}>
      <div className="mx-auto flex max-w-site items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
        <a href="/" className="flex shrink-0 items-center gap-2.5" aria-label="The Signage Shed, back to top">
          <img
            src={asset("images/badge-96.webp")}
            srcSet={`${asset("images/badge-96.webp")} 1x, ${asset("images/badge-192.webp")} 2x`}
            width={36}
            height={36}
            alt="The Signage Shed badge"
            className="h-9 w-9 rounded-full"
          />
          <span className="whitespace-nowrap text-base font-semibold tracking-[-0.02em] max-[480px]:sr-only sm:text-[17px]">
            The Signage Shed
          </span>
        </a>
        <nav aria-label="Main">
          <ul className="flex items-center gap-0.5 sm:gap-1">
            <ProductsMenu isDark={isDark} />
            <li>
              <a
                href={CLOTHING_HREF}
                aria-current={onClothing ? "page" : undefined}
                className={`${linkCls}${onClothing ? " text-[#2997ff]" : ""}`}
              >
                Clothing
              </a>
            </li>
            {links.map((l) => (
              <li key={l.href} className={l.show}>
                <a href={l.href} className={linkCls}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                aria-pressed={!isDark}
                title={isDark ? "Light mode" : "Dark mode"}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                  isDark
                    ? "border-white/15 bg-white/[0.06] text-[#f5f5f7] hover:bg-white/[0.14]"
                    : "border-black/10 bg-black/[0.04] text-[#1d1d1f] hover:bg-black/[0.09]"
                }`}
              >
                {isDark ? (
                  <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </svg>
                ) : (
                  <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                )}
              </button>
            </li>
            <li>
              <a
                href={quoteHref(slug)}
                data-track="quote-header"
                className="ml-1 inline-flex min-h-10 items-center whitespace-nowrap rounded-full bg-[#0071e3] px-3.5 text-xs font-medium text-white transition-all hover:bg-[#0077ed] active:scale-[0.97] sm:px-4 sm:text-sm"
              >
                Get a quote
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
