import { asset } from "../lib/asset";
import { LEGAL_PAGES, SHOP } from "../data/products";
import { useTheme } from "../lib/theme";

export default function Footer() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const linkCls = isDark
    ? "transition-colors hover:text-white underline-offset-4 hover:underline"
    : "transition-colors hover:text-black underline-offset-4 hover:underline";

  return (
    <footer
      className={`border-t py-14 text-sm transition-colors duration-200 ${
        isDark
          ? "border-white/10 bg-black text-[#a1a1a6]"
          : "border-black/10 bg-[#f5f5f7] text-[#6e6e73]"
      }`}
    >
      <div className="mx-auto max-w-site px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <img
              src={asset("images/badge-96.webp")}
              srcSet={`${asset("images/badge-96.webp")} 1x, ${asset("images/badge-192.webp")} 2x`}
              width={40}
              height={40}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-10 w-10 rounded-full"
            />
            <div>
              <p className={`text-base font-semibold tracking-[-0.02em] ${isDark ? "text-[#f5f5f7]" : "text-[#1d1d1f]"}`}>
                The Signage Shed
              </p>
              <p className="text-xs">Printed signage &amp; event gear · Shipped Australia-wide</p>
            </div>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium">
            <a href="/about/" className={linkCls}>About</a>
            <a href="/guides/" className={linkCls}>Guides</a>
            <a href="/delivery/" className={linkCls}>Delivery</a>
            <a href="/artwork-help/" className={linkCls}>Artwork help</a>
            <a href="/check-artwork/" className={linkCls}>Check your artwork</a>
            <a href="/faq/" className={linkCls}>FAQ</a>
            <a href={`mailto:${SHOP.email}`} className={linkCls}>Email us</a>
            {LEGAL_PAGES.map((p) => (
              <a key={p.slug} href={`/${p.slug}/`} className={linkCls}>
                {p.label}
              </a>
            ))}
          </nav>
        </div>

        <div className={`mt-10 border-t pt-6 text-xs leading-relaxed ${isDark ? "border-white/10" : "border-black/10"}`}>
          <nav aria-label="Products" className="leading-loose">
            <span className={`font-semibold ${isDark ? "text-[#f5f5f7]" : "text-[#1d1d1f]"}`}>Products: </span>
            <a href="/media-walls/" className={linkCls}>media walls</a>,{" "}
            <a href="/table-covers/" className={linkCls}>table covers</a>,{" "}
            <a href="/pull-up-banners/" className={linkCls}>pull up banners</a>,{" "}
            <a href="/banners/" className={linkCls}>vinyl and mesh banners</a>,{" "}
            <a href="/corflute-signs/" className={linkCls}>corflute signs</a>,{" "}
            <a href="/a-frames/" className={linkCls}>A-frames</a>,{" "}
            <a href="/gazebos/" className={linkCls}>gazebos</a>,{" "}
            <a href="/flags/" className={linkCls}>teardrop and feather flags</a>,{" "}
            <a href="/market-umbrellas/" className={linkCls}>market umbrellas</a>,{" "}
            <a href="/stretch-fabric-displays/" className={linkCls}>stretch fabric displays</a>,{" "}
            <a href="/table-top-banners/" className={linkCls}>table-top banners</a>,{" "}
            <a href="/acm-signs/" className={linkCls}>ACM signs</a>,{" "}
            <a href="/rectangle-flags/" className={linkCls}>rectangle flags</a>,{" "}
            <a href="/lightbox-displays/" className={linkCls}>lightbox displays</a>,{" "}
            <a href="/big-head-cutouts/" className={linkCls}>big head cutouts</a>,{" "}
            <a href="/seg-fabric-frames/" className={linkCls}>SEG fabric frames</a>,{" "}
            <a href="/crowd-barriers/" className={linkCls}>crowd barrier frames and covers</a>,{" "}
            <a href="/selfie-frames/" className={linkCls}>selfie frames</a>,{" "}
            <a href="/car-magnets/" className={linkCls}>car magnets</a>,{" "}
            <a href="/business-cards/" className={linkCls}>business cards</a>,{" "}
            <a href="/printed-vinyl/" className={linkCls}>printed vinyl stickers</a>,{" "}
            <a href="/posters/" className={linkCls}>posters</a>,{" "}
            <a href="/foam-pvc-signs/" className={linkCls}>foam PVC signs and counter cards</a>,{" "}
            <a href="/window-clings/" className={linkCls}>window clings</a>,{" "}
            <a href="/x-banner-stands/" className={linkCls}>X-banner stands</a>,{" "}
            <a href="/fabric-display-cubes/" className={linkCls}>fabric display cubes</a>,{" "}
            <a href="/printed-chairs/" className={linkCls}>director's and deck chairs</a>,{" "}
            <a href="/arch-banners/" className={linkCls}>arch banners</a>,{" "}
            <a href="/packs/" className={linkCls}>signage packs</a>,{" "}
            <a href="/clothing/" className={linkCls}>printed clothing</a>.
          </nav>

          <p className="mt-4 leading-relaxed">
            © {new Date().getFullYear()} The Signage Shed.{" "}
            <a href="/for-sign-shops/" className={linkCls}>Digital products for sign shops</a>.{" "}
            Popular:{" "}
            <a href="/cafe-a-frame-signs/" className={linkCls}>café A-frame signs</a>,{" "}
            <a href="/corflute-event-signs/" className={linkCls}>corflute event signs</a>,{" "}
            <a href="/shop-window-wall-signs/" className={linkCls}>shop window and wall signs</a>,{" "}
            <a href="/pull-up-banners/" className={linkCls}>pull up and retractable banners</a>,{" "}
            <a href="/corflute-signs/" className={linkCls}>corflute signs</a>,{" "}
            <a href="/media-walls-australia/" className={linkCls}>media walls and step and repeat backdrops</a>,{" "}
            <a href="/event-signage-australia/" className={linkCls}>event signage</a>,{" "}
            <a href="/mesh-banners/" className={linkCls}>printed mesh banners</a>,{" "}
            <a href="/school-and-sports-club-signs/" className={linkCls}>school and sports club signs</a>.
            General information only, not tax or financial advice. Excel and Google Sheets are trademarks of their owners.
          </p>
          <p className="mt-2">The Signage Shed Co · ABN 51 879 534 008 · Prices in AUD.</p>
        </div>
      </div>
    </footer>
  );
}
