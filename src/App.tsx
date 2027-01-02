import RecentWork from "./components/RecentWork";
import Reviews from "./components/Reviews";
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
// The artwork checker (and pdf.js) only loads when someone opens it.
const ArtworkCheckPage = lazy(() => import("./components/ArtworkCheckPage"));
import Header from "./components/Header";
import Hero from "./components/Hero";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LegalPage from "./components/LegalPage";
import MediaWallsPage from "./components/MediaWallsPage";
import MediaWallsTeaser from "./components/MediaWallsTeaser";
import PullUpBannersPage from "./components/PullUpBannersPage";
import PullUpBannersTeaser from "./components/PullUpBannersTeaser";
import CorfluteSignsPage from "./components/CorfluteSignsPage";
import CorfluteSignsTeaser from "./components/CorfluteSignsTeaser";
import AFramesPage from "./components/AFramesPage";
import AFramesTeaser from "./components/AFramesTeaser";
import GearPage from "./components/GearPage";
import EventGearTeaser from "./components/EventGearTeaser";
import { ACM_SIGNS, BANNERS, FLAGS, GAZEBOS, RECTANGLE_FLAGS, STRETCH_FABRIC, TABLE_TOP_BANNERS, UMBRELLAS } from "./data/eventGear";
import { PACKS } from "./data/packs";
import { LIGHTBOX, BIG_HEADS, SEG_AFRAMES, BARRIERS, SELFIE_FRAMES, CAR_MAGNETS, BUSINESS_CARDS, PRINTED_VINYL, WALL_MURALS, POSTERS, FOAM_PVC, WINDOW_CLINGS, X_BANNERS, FABRIC_CUBES, PRINTED_CHAIRS, ARCH_BANNERS } from "./data/newProducts";
import ProductGrid from "./components/ProductGrid";
import HowItWorks from "./components/HowItWorks";
import QuoteBar from "./components/QuoteBar";
import TrustStrip from "./components/TrustStrip";
import FaqSchema from "./components/FaqSchema";
import { QUOTE_PRODUCTS } from "./data/quoteProducts";
import AboutPage from "./components/AboutPage";
import DeliveryPage from "./components/DeliveryPage";
import FaqPage from "./components/FaqPage";
import { GuidesIndex, GuidePage } from "./components/GuidesPage";
import { GUIDES } from "./data/guides";
import { SEO_PAGES } from "./data/seoPages";
import SeoProductPage from "./components/SeoProductPage";
import ArtworkHelpPage from "./components/ArtworkHelpPage";
import ForSignShopsPage from "./components/ForSignShopsPage";
import QuotePage from "./components/QuotePage";
import NotFound from "./components/NotFound";
import { PAGE_DESCRIPTIONS } from "./data/pageMeta";
import { FROM_PRICE as PB_FROM_PRICE } from "./data/pullUpBanners";
import { FROM_PRICE as CF_FROM_PRICE } from "./data/corfluteSigns";
import { FROM_PRICE as AFRAMES_FROM } from "./data/aFrames";
import { OG_IMAGES } from "./data/ogImages";
import QuoteThanks from "./components/QuoteThanks";
import TableCoversPage from "./components/TableCoversPage";
import ClothingPage from "./components/ClothingPage";
import IndustryPage from "./components/IndustryPage";
import IndustryTiles from "./components/IndustryTiles";
import { INDUSTRY_HUBS } from "./data/industries";
import { PAGE as CLOTHING } from "./data/clothing";
import TableCoversTeaser from "./components/TableCoversTeaser";
import { legalDocs } from "./data/legal";
import { LEGAL_PAGES, SITE_COPY, type LegalSlug } from "./data/products";
import { useReveal } from "./lib/reveal";
import { trackPageView } from "./lib/gads";

// GitHub Pages only serves files, so pages other than home use hash routes: /#/refund-policy,
// /#/media-walls, /#/table-covers, /#/pull-up-banners, /#/corflute-signs, /#/a-frames, /#/gazebos, /#/flags, /#/market-umbrellas, /#/banners, /#/quote-thanks.
// (public/404.html also sends clean links like /refund-policy to the hash route.)
// Section links such as #products keep working as normal in-page anchors.
type Route =
  | LegalSlug
  | "media-walls"
  | "table-covers"
  | "pull-up-banners"
  | "corflute-signs"
  | "a-frames"
  | "gazebos"
  | "flags"
  | "market-umbrellas"
  | "stretch-fabric-displays"
  | "table-top-banners"
  | "acm-signs"
  | "rectangle-flags"
  | "lightbox-displays"
  | "big-head-cutouts"
  | "seg-fabric-frames"
  | "crowd-barriers"
  | "selfie-frames"
  | "car-magnets"
  | "packs"
  | "business-cards"
  | "printed-vinyl"
  | "wall-murals"
  | "posters"
  | "foam-pvc-signs"
  | "window-clings"
  | "x-banner-stands"
  | "fabric-display-cubes"
  | "printed-chairs"
  | "arch-banners"
  | "clothing"
  | "banners"
  | "quote-thanks"
  | "quote"
  | "check-artwork"
  | "for-sign-shops"
  | "delivery"
  | "faq"
  | "artwork-help"
  | "about"
  | "guides"
  | `guides/${string}`
  | "cafe-a-frame-signs"
  | "corflute-event-signs"
  | "shop-window-wall-signs"
  | "media-walls-australia"
  | "event-signage-australia"
  | "school-and-sports-club-signs"
  | "mesh-banners"
  | "shops-and-cafes"
  | "tradies"
  | "markets-and-stalls"
  | "clubs-and-teams";
const slugs = [
  ...LEGAL_PAGES.map((p) => p.slug),
  "media-walls",
  "table-covers",
  "pull-up-banners",
  "corflute-signs",
  "a-frames",
  "gazebos",
  "flags",
  "market-umbrellas",
  "stretch-fabric-displays",
  "table-top-banners",
  "acm-signs",
  "rectangle-flags",
  "lightbox-displays",
  "big-head-cutouts",
  "seg-fabric-frames",
  "crowd-barriers",
  "selfie-frames",
  "car-magnets",
  "packs",
  "business-cards",
  "printed-vinyl",
  "wall-murals",
  "posters",
  "foam-pvc-signs",
  "window-clings",
  "x-banner-stands",
  "fabric-display-cubes",
  "printed-chairs",
  "arch-banners",
  "clothing",
  "banners",
  "quote-thanks",
  "quote",
  "check-artwork",
  "for-sign-shops",
  "delivery",
  "faq",
  "artwork-help",
  "about",
  "guides",
  ...GUIDES.map((g) => `guides/${g.slug}`),
  ...SEO_PAGES.map((p) => p.slug),
  ...INDUSTRY_HUBS.map((p) => p.slug),
] as readonly string[];
/** True for a #/ address that isn't one of our pages (section links like #faq don't count). */
function isUnknownRoute(): boolean {
  return window.location.pathname !== "/" && routeFromHash() === null;
}
/** Old home page anchors for the sign shop content now live on #/for-sign-shops. */
export const SIGN_SHOP_SECTIONS = ["products", "free", "etsy", "why"];
/** Renamed pages: old path -> new path (kept so old links still land on the right page). */
const RENAMED: Record<string, string> = { "expandable-seg-a-frames": "seg-fabric-frames", "barrier-covers": "crowd-barriers", "pull-up-banners-australia": "pull-up-banners", "corflute-signs-australia": "corflute-signs" };
function routeFromHash(): Route | null {
  const old = window.location.pathname.match(/^\/([a-z-]+)\/?$/)?.[1];
  if (old && RENAMED[old]) history.replaceState(null, "", `/${RENAMED[old]}/${window.location.search}${window.location.hash}`);
  const m = window.location.pathname.match(/^\/([a-z-]+(?:\/[a-z-]+)?)\/?$/);
  return m?.[1] && slugs.includes(m[1]) ? (m[1] as Route) : null;
}
const PAGE_TITLES: Partial<Record<Route, string>> = {
  "media-walls": "Media Walls Australia: Printed Backdrops | The Signage Shed",
  "table-covers": "Printed Table Covers & Throws Australia | The Signage Shed",
  "pull-up-banners": "Pull Up Banners Australia: From $" + PB_FROM_PRICE + " | The Signage Shed",
  "corflute-signs": "Custom Corflute Signs Australia: From $" + CF_FROM_PRICE + " for 5 | The Signage Shed",
  "a-frames": `A-Frame Signs Australia: From $${AFRAMES_FROM} | The Signage Shed`,
  gazebos: GAZEBOS.pageTitle,
  flags: FLAGS.pageTitle,
  "market-umbrellas": UMBRELLAS.pageTitle,
  banners: BANNERS.pageTitle,
  "stretch-fabric-displays": STRETCH_FABRIC.pageTitle,
  "table-top-banners": TABLE_TOP_BANNERS.pageTitle,
  "acm-signs": ACM_SIGNS.pageTitle,
  "rectangle-flags": RECTANGLE_FLAGS.pageTitle,
  "lightbox-displays": LIGHTBOX.pageTitle,
  "big-head-cutouts": BIG_HEADS.pageTitle,
  "seg-fabric-frames": SEG_AFRAMES.pageTitle,
  "crowd-barriers": BARRIERS.pageTitle,
  "selfie-frames": SELFIE_FRAMES.pageTitle,
  "car-magnets": CAR_MAGNETS.pageTitle,
  packs: PACKS.pageTitle,
  "business-cards": BUSINESS_CARDS.pageTitle,
  "printed-vinyl": PRINTED_VINYL.pageTitle,
  "wall-murals": WALL_MURALS.pageTitle,
  "posters": POSTERS.pageTitle,
  "foam-pvc-signs": FOAM_PVC.pageTitle,
  "window-clings": WINDOW_CLINGS.pageTitle,
  "x-banner-stands": X_BANNERS.pageTitle,
  "fabric-display-cubes": FABRIC_CUBES.pageTitle,
  "printed-chairs": PRINTED_CHAIRS.pageTitle,
  "arch-banners": ARCH_BANNERS.pageTitle,
  clothing: CLOTHING.pageTitle,
  "quote-thanks": "Quote request sent | The Signage Shed",
  "for-sign-shops": "Pricing Spreadsheets for Sign Shops | The Signage Shed",
  "check-artwork": "Free Print File Checker | The Signage Shed",
  about: "About Us: Online Print Studio, Australia | The Signage Shed",
  faq: "Questions: Quotes, Artwork & Freight | The Signage Shed",
  delivery: "Delivery Australia-wide: How It Works | The Signage Shed",
  "artwork-help": "Artwork Help: Bleed, Resolution & Files | The Signage Shed",
  guides: "Buying Guides: Signs, Banners and Artwork | The Signage Shed",
  ...Object.fromEntries(GUIDES.map((g) => [`guides/${g.slug}`, g.seoTitle ?? (`${g.title} | The Signage Shed`.length <= 60 ? `${g.title} | The Signage Shed` : g.title)])),
  quote: "Request a Quote: Printed Signage | The Signage Shed",
  ...Object.fromEntries(INDUSTRY_HUBS.map((p) => [p.slug, p.title])),
  ...Object.fromEntries(SEO_PAGES.map((p) => [p.slug, p.title])),
};

const SITE_URL = "https://thesignageshed.au/";

export default function App() {
  const [route, setRoute] = useState<Route | null>(routeFromHash);
  const [missing, setMissing] = useState(isUnknownRoute);

  useEffect(() => {
    const onHash = () => {
      setRoute(routeFromHash());
      setMissing(isUnknownRoute());
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const doc =
    route && route in legalDocs ? legalDocs[route as LegalSlug] : null;

  useEffect(() => {
    document.title = doc
      ? `${doc.title} | The Signage Shed`
      : missing
        ? "Page not found | The Signage Shed"
        : (route && PAGE_TITLES[route]) || SITE_COPY.title;
    const desc = doc?.description ?? ((route && (PAGE_DESCRIPTIONS[route] ?? SEO_PAGES.find((p) => p.slug === route)?.description)) || SITE_COPY.description);
    const url = `${SITE_URL}${route ? `${route}/` : ""}`;
    const set = (sel: string, attr: string, val: string) => document.querySelector(sel)?.setAttribute(attr, val);
    set('meta[name="description"]', "content", desc);
    for (const s of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) set(s, "content", document.title);
    for (const s of ['meta[property="og:description"]', 'meta[name="twitter:description"]']) set(s, "content", desc);
    if (missing) document.querySelector('link[rel="canonical"]')?.remove();
    else set('link[rel="canonical"]', "href", url);
    set('meta[property="og:url"]', "content", url);
    const og = missing ? undefined : (route ?? "home");
    const ogImg = og && OG_IMAGES[og] ? `${SITE_URL}og/${og}.jpg` : `${SITE_URL}og-image.jpg`;
    const ogAlt = (og && OG_IMAGES[og]) || "The Signage Shed logo: printed signs, banners and event gear";
    set('meta[property="og:image"]', "content", ogImg);
    set('meta[name="twitter:image"]', "content", ogImg);
    set('meta[property="og:image:alt"]', "content", ogAlt);
    set('meta[name="twitter:image:alt"]', "content", ogAlt);
    let robots = document.querySelector('meta[name="robots"]');
    if (missing || route === "quote-thanks") {
      if (!robots) {
        robots = document.createElement("meta");
        robots.setAttribute("name", "robots");
        document.head.appendChild(robots);
      }
      robots.setAttribute("content", "noindex");
    } else robots?.remove();
  }, [doc, route, missing]);

  // The head snippet already sends the first page_view; only send again on in-app navigations.
  const firstPageView = useRef(true);
  useEffect(() => {
    if (firstPageView.current) {
      firstPageView.current = false;
      return;
    }
    trackPageView();
  }, [route, missing]);

  // After switching page: other pages start at the top; on the home page, scroll to the
  // section in the hash (e.g. #products) once it has rendered.
  useLayoutEffect(() => {
    const anchor = route === "for-sign-shops" ? document.getElementById(window.location.hash.slice(1)) : null;
    if (anchor) {
      anchor.scrollIntoView({ behavior: "instant" });
      return;
    }
    if (route) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const id = window.location.hash.slice(1);
    const el = id && !id.startsWith("/") ? document.getElementById(id) : null;
    if (el) el.scrollIntoView({ behavior: "instant" });
  }, [route]);

  const barProduct = QUOTE_PRODUCTS.find((p) => p.slug === route);

  useReveal(route ?? (missing ? "missing" : "home"));

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 btn-cream"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        {doc ? (
          <LegalPage doc={doc} />
        ) : route === "media-walls" ? (
          <MediaWallsPage />
        ) : route === "table-covers" ? (
          <TableCoversPage />
        ) : route === "pull-up-banners" ? (
          <PullUpBannersPage />
        ) : route === "corflute-signs" ? (
          <CorfluteSignsPage />
        ) : route === "a-frames" ? (
          <AFramesPage />
        ) : route === "gazebos" ? (
          <GearPage key="gazebos" product={GAZEBOS} />
        ) : route === "flags" ? (
          <GearPage key="flags" product={FLAGS} />
        ) : route === "market-umbrellas" ? (
          <GearPage key="market-umbrellas" product={UMBRELLAS} />
        ) : route === "banners" ? (
          <GearPage key="banners" product={BANNERS} />
        ) : route === "stretch-fabric-displays" ? (
          <GearPage key="stretch-fabric-displays" product={STRETCH_FABRIC} />
        ) : route === "table-top-banners" ? (
          <GearPage key="table-top-banners" product={TABLE_TOP_BANNERS} />
        ) : route === "acm-signs" ? (
          <GearPage key="acm-signs" product={ACM_SIGNS} />
        ) : route === "rectangle-flags" ? (
          <GearPage key="rectangle-flags" product={RECTANGLE_FLAGS} />
        ) : route === "lightbox-displays" ? (
          <GearPage key="lightbox-displays" product={LIGHTBOX} />
        ) : route === "big-head-cutouts" ? (
          <GearPage key="big-head-cutouts" product={BIG_HEADS} />
        ) : route === "seg-fabric-frames" ? (
          <GearPage key="seg-fabric-frames" product={SEG_AFRAMES} />
        ) : route === "crowd-barriers" ? (
          <GearPage key="crowd-barriers" product={BARRIERS} />
        ) : route === "selfie-frames" ? (
          <GearPage key="selfie-frames" product={SELFIE_FRAMES} />
        ) : route === "packs" ? (
          <GearPage key="packs" product={PACKS} />
        ) : route === "car-magnets" ? (
          <GearPage key="car-magnets" product={CAR_MAGNETS} />
        ) : route === "business-cards" ? (
          <GearPage key="business-cards" product={BUSINESS_CARDS} />
        ) : route === "printed-vinyl" ? (
          <GearPage key="printed-vinyl" product={PRINTED_VINYL} />
        ) : route === "wall-murals" ? (
          <GearPage key="wall-murals" product={WALL_MURALS} />
        ) : route === "posters" ? (
          <GearPage key="posters" product={POSTERS} />
        ) : route === "foam-pvc-signs" ? (
          <GearPage key="foam-pvc-signs" product={FOAM_PVC} />
        ) : route === "window-clings" ? (
          <GearPage key="window-clings" product={WINDOW_CLINGS} />
        ) : route === "x-banner-stands" ? (
          <GearPage key="x-banner-stands" product={X_BANNERS} />
        ) : route === "fabric-display-cubes" ? (
          <GearPage key="fabric-display-cubes" product={FABRIC_CUBES} />
        ) : route === "printed-chairs" ? (
          <GearPage key="printed-chairs" product={PRINTED_CHAIRS} />
        ) : route === "arch-banners" ? (
          <GearPage key="arch-banners" product={ARCH_BANNERS} />
        ) : route === "clothing" ? (
          <ClothingPage />
        ) : route && INDUSTRY_HUBS.some((p) => p.slug === route) ? (
          <IndustryPage key={route} slug={route} />
        ) : route && SEO_PAGES.some((p) => p.slug === route) ? (
          <SeoProductPage key={route} slug={route} />
        ) : route === "about" ? (
          <AboutPage />
        ) : route === "guides" ? (
          <GuidesIndex />
        ) : route?.startsWith("guides/") ? (
          <GuidePage key={route} slug={route.slice(7)} />
        ) : route === "faq" ? (
          <FaqPage />
        ) : route === "delivery" ? (
          <DeliveryPage />
        ) : route === "artwork-help" ? (
          <ArtworkHelpPage />
        ) : route === "for-sign-shops" ? (
          <ForSignShopsPage />
        ) : route === "check-artwork" ? (
          <Suspense fallback={<p className="mx-auto max-w-site px-4 py-20 text-lg sm:px-6">Loading the artwork checker…</p>}>
            <ArtworkCheckPage />
          </Suspense>
        ) : route === "quote" ? (
          <QuotePage />
        ) : route === "quote-thanks" ? (
          <QuoteThanks />
        ) : missing ? (
          <NotFound />
        ) : (
          <>
            <Hero />
            <TrustStrip tone="dark" />
            <IndustryTiles />
            <div id="signage" className="scroll-mt-20" />
            <ProductGrid />
            <div className="hidden md:block">
              <MediaWallsTeaser />
              <TableCoversTeaser />
              <PullUpBannersTeaser />
              <CorfluteSignsTeaser />
              <AFramesTeaser />
              <EventGearTeaser />
            </div>
            <RecentWork />
            <HowItWorks />
            <Reviews />
            <Faq />
            <Contact />
          </>
        )}
      </main>
      <FaqSchema page={route ?? (missing ? "missing" : "home")} />
      <Footer />
      {barProduct && <div aria-hidden className="h-20 md:hidden" />}
      {barProduct && <QuoteBar slug={barProduct.slug} label={barProduct.label} />}
    </>
  );
}
