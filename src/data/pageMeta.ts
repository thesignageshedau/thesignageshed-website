// Per-page meta descriptions (also used for og:description and twitter:description).
import { FROM_PER_M2 } from "./customSize";
import { FROM_PRICE as AFRAMES_FROM } from "./aFrames";
import { CLOTHING_FROM_LINE, FROM_EACH_IN_TENS_TEXT } from "./clothing";
import { CAR_MAGNETS_FROM } from "./newProducts";
import { FROM_PRICE as PULL_UP_FROM } from "./pullUpBanners";
import * as CF from "./corfluteSigns";

export const PAGE_DESCRIPTIONS: Record<string, string> = {
  posters: "Full colour posters printed on 200gsm poster paper in A3, A2, A1 and A0, for shop windows, noticeboards, menus and events. Delivered Australia-wide.",
  "foam-pvc-signs": "Rigid 3mm foam PVC signs in A3, A1 and A0 for indoor walls, plus A5, A4 and A3 counter cards with a stand on the back. Delivered Australia-wide.",
  "window-clings": "Removable static window clings printed full colour on white cling, in 450 × 600mm, 600 × 900mm and 900 × 1200mm. No glue, easy to move or reuse. Delivered Australia-wide.",
  "x-banner-stands": "Low-cost X-banner stands with a printed 600 × 1600mm banner and carry bag. Light, quick to set up and easy to swap the banner. Delivered Australia-wide.",
  "fabric-display-cubes": "Printed stretch fabric display cubes on an aluminium frame, in 510, 610, 765 and 915mm, with a carry bag. For expo stands, shop displays and events. Delivered Australia-wide.",
  "printed-chairs": "Folding director's chairs and deck chairs with your logo printed on the fabric. For club sidelines, coaches' benches, markets and events. Delivered Australia-wide.",
  "arch-banners": "Walk-through printed arch banners, 3390mm wide and 1860mm or 2180mm tall, with poles and ground spikes. For fun runs, start and finish lines, and event entrances. Delivered Australia-wide.",
  "lightbox-displays": "Freestanding backlit SEG fabric lightbox displays in 1000 × 2000mm, 2000 × 2000mm and 3000 × 2000mm, single or double sided, with a carry bag. Delivered Australia-wide.",
  "big-head-cutouts": "Custom big head cutouts in small (380mm, with handle), medium (600mm) and large (900mm), printed and cut to shape. Great for footy, birthdays, weddings and parties.",
  "seg-fabric-frames": "Free-standing SEG fabric frame displays that link together, 717mm tall and 559mm to 2794mm long. Sponsor signage for pool decks, sidelines and fun runs, delivered Australia-wide.",
  "crowd-barriers": "Printed fabric barrier frames (1000, 1500 or 2000mm wide) and covers for standard 2100 × 1100mm steel crowd control barriers. For events, fun runs and sports clubs.",
  "selfie-frames": "Custom printed selfie frames (photo props) in 600 × 900mm and 850 × 1200mm, printed on waterproof 5mm corrugated plastic and cut out ready to use. Delivered Australia-wide.",
  packs: "Ready-made signage packs: sponsor banner packs for sports clubs, site safety corflute and fence mesh packs for building sites, school packs, event and expo packs, and teardrop flag 3-packs. Delivered Australia-wide.",
  "car-magnets": `Custom printed car magnets from $${CAR_MAGNETS_FROM}, delivered Australia-wide. Four sizes on 0.8mm magnet with gloss laminate. Quick quotes by email.`,
  "business-cards": "Premium 350gsm and luxury 420gsm business cards, 90 × 55mm, double sided full colour, with matte, gloss or velvet soft-touch laminate. Delivered Australia-wide.",
  "wall-murals": "Printed wall murals on removable adhesive wallpaper, made to your wall size for cafés, offices, shops and events. From $75 per m². Supplied ready to apply, delivered Australia-wide.",
  "printed-vinyl": `Printed self-adhesive vinyl (SAV) stickers and decals in standard or custom sizes from A4 to 1200 × 2400mm. Economy or premium white, with optional laminate. From $${FROM_PER_M2.sav} per m², delivered Australia-wide.`,
  "stretch-fabric-displays": "Stretch fabric display stands, 850 or 1200mm wide and 2000mm tall, single or double sided, with a carry case. Prices online, delivered Australia-wide.",
  "table-top-banners": "Printed table-top banner kits for 4ft and 6ft tables, 600mm or 800mm tall, single sided on a light frame. Prices online, delivered Australia-wide.",
  "acm-signs": `Printed ACM (aluminium composite) signs from 900 × 600mm to 2400 × 1200mm, white vinyl with gloss laminate. From $${FROM_PER_M2["acm-single"]} per m², delivered Australia-wide.`,
  "rectangle-flags": "Custom printed double sided rectangle flags in small, medium and large, with pole and ground spike or a cross base and water bag. Delivered Australia-wide.",
  "media-walls": "Custom printed fabric media walls from 2.4m to 4m wide, single or double sided, with optional LED lights. Frame and bag included. Delivered Australia-wide.",
  "table-covers": "Custom printed fitted and loose table throws for 6ft and 8ft tables, round throws and table runners. Machine-washable. Prices online, delivered Australia-wide.",
  "pull-up-banners": `Pull up banners from $${PULL_UP_FROM}: luxury or double sided, 850mm or 1200mm wide. See sizes, quantity prices and artwork setup. Proof before we print.`,
  "corflute-signs": `Custom printed corflute signs (flute board) in 600 × 450, 600 × 900 and 900 × 1200mm, 5mm or 3mm. From $${CF.FROM_PRICE} for up to 5 signs. Delivered Australia-wide.`,
  "a-frames": `Custom printed A-frame signs from $${AFRAMES_FROM}, delivered Australia-wide. Aluminium, insert and folding corflute, printed both sides. Quick quotes by email.`,
  "gazebos": "Custom printed 3 × 3m and 6 × 3m pop up gazebos with your logo on the canopy and valances, plus optional back walls. Prices online, delivered Australia-wide.",
  "flags": "Custom printed feather and teardrop flags in three heights with pole set and 10kg heavy duty base. Single or double sided. Prices online, delivered Australia-wide.",
  "market-umbrellas": "2m × 2m square market umbrellas printed on every panel, with a 10kg heavy duty base. Prices online, delivered Australia-wide.",
  "banners": `Printed PVC vinyl and fabric banners for shopfronts, walls and events. PVC vinyl from $${FROM_PER_M2.pvc} per m², fabric from $${FROM_PER_M2.fabric}. Delivered Australia-wide.`,
  "for-sign-shops": "Quoting, pricing and job costing spreadsheets for Australian sign shops and signwriters, plus a free pricing sheet. Excel and Google Sheets, instant download.",
  "check-artwork": "Check your print file before ordering: pick a product, size and PDF, JPG or PNG to see size, bleed, resolution and colour checks. The file stays on your device.",
  "faq": "Common questions about ordering from us: quotes, dispatch times, freight, payment, artwork help, file types and samples.",
  "delivery": "How delivery works: Australia-wide, freight by size and weight, quoted to your postcode before you pay. No pick up or installation: we deliver to your door.",
  "artwork-help": "Plain-English artwork help for print: bleed, safe area, resolution (130 ppi minimum), CMYK vs RGB, fonts, PDF files, vector vs raster and per-product guides.",
  "guides": "Short buying guides from The Signage Shed: choosing a pull up banner size, corflute vs rigid signs, and setting up print-ready artwork.",
  "guides/pull-up-banner-size": "850mm or 1200mm wide? See pull up banner sizes, the artwork size with bleed and safe area, and prices for single and double sided stands.",
  "guides/corflute-vs-rigid-signs": "Corflute vs aluminium composite and insert A-frames: which rigid sign suits your job, with sizes and prices.",
  "guides/print-ready-artwork": "How to set up print-ready artwork: size, bleed, safe area, 130 to 150 ppi resolution, CMYK, fonts and file types.",
  "about": "The Signage Shed is an online print studio for custom signs, banners and event gear, delivered Australia-wide. Quote first, a digital proof before we print.",
  "quote": "Request a quote for custom printed signs, banners, flags, gazebos and event gear, delivered Australia-wide. We reply by email, usually within one business day.",
  clothing: `Custom printed t-shirts, hoodies, trucker caps and tote bags, full colour, delivered Australia-wide. ${CLOTHING_FROM_LINE}`,
  "shops-and-cafes": `A-frame signs, ACM wall signs, printed vinyl and business cards for shops and cafés. A-frames from $${AFRAMES_FROM}, delivered Australia-wide.`,

  tradies: `Car magnets, corflute, ACM, banners and printed tees, hoodies and caps for tradies. Clothing from ${FROM_EACH_IN_TENS_TEXT} each in 10s, delivered Australia-wide.`,
  "markets-and-stalls": `Market umbrellas, teardrop flags, table covers, A-frames and banners for market stalls. A-frames from $${AFRAMES_FROM}, delivered Australia-wide.`,

  "clubs-and-teams": `Printed tees, hoodies, caps and totes, plus sponsor banners and flags for clubs and teams. Clothing from ${FROM_EACH_IN_TENS_TEXT} each in 10s, delivered Australia-wide.`,
};
