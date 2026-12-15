import type { ReactNode } from "react";
import { helpLink } from "../components/HelpParts";
import SpecTable from "../components/SpecTable";
import { aud } from "./mediaWalls";
import { ARTWORK_RULES, SIZES, SPECS, eachFor } from "./pullUpBanners";

export type Guide = {
  slug: string;
  title: string;
  /** Title tag, when it should differ from the page heading. */
  seoTitle?: string;
  summary: string;
  sections: { id: string; title: string; body: ReactNode }[];
  faqs?: { q: string; a: ReactNode }[];
  /** Quote form product slug for the closing button. */
  quoteProduct?: string;
};
const S850 = SIZES.find((s) => s.width === 850)!;
const S1200 = SIZES.find((s) => s.width === 1200)!;
const L = (href: string, t: string) => <a className={helpLink} href={href}>{t}</a>;

export const GUIDES: Guide[] = [
  {
    slug: "pull-up-banner-size",
    title: "What size pull up banner do I need?",
    seoTitle: "Pull Up Banner Size: 850 vs 1200mm Guide | The Signage Shed",
    summary: "850mm or 1200mm wide, single or double sided: how to pick the right pull up banner size for your space, with the artwork size and prices.",
    quoteProduct: "pull-up-banners",
    sections: [
      { id: "answer", title: "Quick answer", body: <>
        <p>Most people choose an <strong>850 × 2000mm</strong> pull up banner, which fits foyers, counters, classroom doors and small expo booths. Choose <strong>1200 × 2000mm</strong> if you have a wide logo, a longer message or a bigger stand. Both have a 2000mm tall visible graphic, and the stand adds the base.</p>
        <p>A pull up banner is also called a retractable banner, roll up banner or pop up banner. The sizes below are the same whichever name you search for. Our {L("/pull-up-banners/", "pull up banners")} start at {aud(S850.price.luxury)}.</p>
      </> },
      { id: "sizes", title: "The two sizes we print", body: <>
        <SpecTable
          caption="The two pull up banner widths"
          head={["", "850 × 2000mm", "1200 × 2000mm"]}
          rows={[
            ["Visible graphic", S850.visible.luxury, S1200.visible.luxury],
            ["Support poles", SPECS[850].poles, SPECS[1200].poles],
            ["Luxury packed in the carry bag", SPECS[850].packed.luxury, SPECS[1200].packed.luxury],
            ["Best for", SPECS[850].bestFor, SPECS[1200].bestFor],
          ]}
        />
        <p>Both sizes come as a luxury (single sided) or a double sided stand. The 850mm luxury stand has a silver or black base. The other stands have a silver base.</p>
      </> },
      { id: "height", title: "What the 2000mm means", body: <>
        <p>The 2000mm is the height of the visible graphic, the part with your artwork on it. The stand adds the base, so it stands a little taller than 2000mm. At that height the top of the banner sits above head height, so a logo placed up high can be seen across a room.</p>
      </> },
      { id: "choose", title: "850mm or 1200mm: which fits?", body: <>
        <ul>
          <li><strong>Choose 850mm</strong> for a foyer, a counter, a classroom door or a small booth. It is the narrower stand and the easier fit in a tight spot.</li>
          <li><strong>Choose 1200mm</strong> for a wide logo, a longer message or a bigger stand. It gives your message more room.</li>
        </ul>
        <p>If you are using two banners side by side, think about how the artwork lines up. Matching layouts look tidy and read as one display.</p>
      </> },
      { id: "space", title: "Measure your space first", body: <>
        <p>Before you choose, check these:</p>
        <ul>
          <li>The width of the spot where the banner will stand.</li>
          <li>Room for people to walk past it.</li>
          <li>Which direction people approach from.</li>
          <li>Whether it will stand beside a door, a counter or another banner.</li>
        </ul>
        <p>In a tight foyer or beside a door, the narrower 850mm is the easier fit.</p>
      </> },
      { id: "artwork", title: "Artwork size, bleed and safe area", body: <>
        <p>These numbers come from our own artwork guides. Double sided stands use the same sizes for the front and the back.</p>
        <SpecTable
          caption="Pull up banner artwork size, bleed and safe area"
          head={["", "850mm wide", "1200mm wide"]}
          rows={[
            ["Artwork including bleed", SPECS[850].artworkWithBleed, SPECS[1200].artworkWithBleed],
            ["Finished visible size", S850.visible.luxury, S1200.visible.luxury],
            ["Bleed", ARTWORK_RULES.bleed, ARTWORK_RULES.bleed],
            ["Safe area", SPECS[850].safeArea, SPECS[1200].safeArea],
            ["Safe area margins", ARTWORK_RULES.safeMargin, ARTWORK_RULES.safeMargin],
            ["Base zone", ARTWORK_RULES.baseZone, ARTWORK_RULES.baseZone],
          ]}
        />
        <p>Put your logo and key message in the top part, where people look first. Keep the bottom 100mm to background only, because it sits low near the base. Our {L("/artwork-help/#guides", "artwork guides")} and templates have the exact numbers for each stand, and you can run your file through the {L("/check-artwork/?product=pull-up-banners", "artwork checker")} before you send it.</p>
      </> },
      { id: "sides", title: "Single or double sided?", body: <>
        <p>A <strong>luxury</strong> stand has one printed banner, so it suits a spot against a wall, a counter or the back of a stand. A <strong>double sided</strong> stand has a banner rolling out of each side of the base, so people see your message from both directions. That suits the middle of a room, a walkway or a shopfront.</p>
      </> },
      { id: "price", title: "What it costs", body: <>
        <p>Luxury banners are {aud(S850.price.luxury)} for 850 × 2000mm and {aud(S1200.price.luxury)} for 1200 × 2000mm. Double sided banners are {aud(S850.price.double)} and {aud(S1200.price.double)}. Prices are per stand and include the stand, the print and a carry bag. Delivery is extra, and we quote it to your postcode.</p>
        <p>Luxury banners cost less each as the quantity grows: at 10, the price each is {aud(eachFor(S850, "luxury", 10))} for 850mm and {aud(eachFor(S1200, "luxury", 10))} for 1200mm. Every quantity price is in the {L("/pull-up-banners/#prices", "pull up banner prices")} table.</p>
      </> },
    ],
    faqs: [
      { q: "What is the standard pull up banner size?", a: <>The most common size is 850 × 2000mm. We also print 1200 × 2000mm for wider artwork.</> },
      { q: "What size is the graphic file?", a: <>For 850mm wide, {SPECS[850].artworkWithBleed} including bleed. For 1200mm wide, {SPECS[1200].artworkWithBleed} including bleed. The finished visible size is 850 × 2000mm or 1200 × 2000mm.</> },
      { q: "Is a roll up banner the same size?", a: <>Yes. Roll up, retractable, pop up and pull up banner are different names for the same kind of stand, so the same sizes apply.</> },
      { q: "Does the stand add height?", a: <>Yes. The 2000mm is the visible graphic. The stand adds the base, so it stands a little taller than that.</> },
    ],
  },
  {
    slug: "corflute-vs-rigid-signs",
    title: "Corflute vs other rigid signs: which to choose",
    summary: "Corflute, aluminium composite A-frame panels and insert A-frames compared, so you can pick the right sign for the job.",
    sections: [
      { id: "corflute", title: "Corflute: light, tough and great value", body: <>
        <p>Corflute is a fluted plastic board, like a plastic version of cardboard. It's light, waterproof and cheap to print in quantity, which is why it's the go-to for event signs, directional signs, site boards and short to medium term promotions.</p>
        <p>We print on premium Australian-made corflute, built for outdoor use, in 5mm or 3mm. Choose 5mm when the sign needs to stay flat and stiff, and 3mm for lighter, lower cost runs. Signs come in 600 × 450mm, 600 × 900mm and 900 × 1200mm, single or double sided, with optional eyelets for tying to fences and posts.</p>
        <p>Corflute is priced in bundles: 1 to 5 signs from $200, with the price per sign dropping as your quantity grows. Our {L("/corflute-signs/", "custom corflute signs")} page has an instant price calculator.</p>
      </> },
      { id: "acm", title: "Aluminium composite: our sturdiest option", body: <>
        <p>Aluminium composite panel (often called ACM) is two thin sheets of aluminium bonded to a solid core. It's rigid, flat and much heavier duty than corflute, so it's the choice for signs that need to look sharp for longer.</p>
        <p>Our printed aluminium A-frame uses aluminium composite panels on both faces, printed in full colour and gloss laminated, so they wipe clean and handle the weather.</p>
      </> },
      { id: "inserts", title: "Insert A-frames: the best of both", body: <>
        <p>An insert A-frame has a strong frame with printed 5mm corflute inserts that slide in from the top. You get a sturdy footpath sign, and you can change your message in seconds by re-ordering just the inserts. If you only need a sign for an event or a short promotion, our folding corflute A-frame is light, budget friendly and folds flat.</p>
      </> },
      { id: "choose", title: "Quick way to choose", body: <>
        <ul>
          <li><strong>Lots of signs, short to medium term:</strong> corflute.</li>
          <li><strong>One hard-working footpath sign:</strong> printed aluminium A-frame.</li>
          <li><strong>A message that changes often:</strong> insert A-frame.</li>
          <li><strong>Events and markets on a budget:</strong> folding corflute A-frame.</li>
        </ul>
        <p>See every option and price on our {L("/a-frames/", "A-frame signs")} page. Need something taller to catch eyes from the road? Our {L("/flags/", "feather and teardrop flags")} stand 2.3m to 4.0m tall.</p>
      </> },
    ],
  },
  {
    slug: "print-ready-artwork",
    title: "How to set up print-ready artwork",
    summary: "Size, bleed, safe area, resolution, colour, fonts and file types: a quick checklist before you send your file.",
    sections: [
      { id: "size", title: "1. Start at the right size", body: <>
        <p>Set up your document at the finished size of the product, or use our template. Some of our templates are full size and some are at 10% scale for very large items like media walls. Each product's {L("/artwork-help/#guides", "artwork guide")} tells you which.</p>
      </> },
      { id: "bleed", title: "2. Add bleed", body: <>
        <p>Printers can't cut exactly on the edge every time, so we print a little bigger and trim it back. Run any background colour or image past the finished edge, out to the bleed. If you stop at the edge, a thin white line can show after trimming. The bleed is different for each product.</p>
      </> },
      { id: "safe", title: "3. Keep important things in the safe area", body: <>
        <p>The safe area is the zone inside the finished edge where nothing gets trimmed, folded, hemmed or hidden by a frame or base. Keep text, logos, phone numbers and faces inside it.</p>
      </> },
      { id: "resolution", title: "4. Check your resolution", body: <>
        <p>Images need at least <strong>130 ppi</strong> at the full printed size, and <strong>150 ppi or more</strong> prints crisp. A photo that looks sharp on screen can still be too small for a 2 metre banner. Logos and text are best as vectors, which stay sharp at any size.</p>
      </> },
      { id: "colour", title: "5. Use CMYK colour", body: <>
        <p>Screens show colour in RGB, and printers use CMYK. Supply CMYK for the most accurate colour. RGB files get converted, and very bright greens, blues and oranges can come out duller than on screen.</p>
      </> },
      { id: "fonts", title: "6. Outline or embed your fonts", body: <>
        <p>If we don't have your font, the text can change when we open your file. Convert text to outlines or embed all fonts in your PDF before you export.</p>
      </> },
      { id: "files", title: "7. Send the right file type", body: <>
        <p>A print-ready <strong>PDF</strong> is best. <strong>AI or EPS</strong> files are fine with fonts outlined, and <strong>JPG, PNG or TIFF</strong> files are fine when they're high resolution at full size. Before you send, run your file through our free {L("/check-artwork/", "artwork checker")}. We also check every file and send a digital proof before anything is printed.</p>
        <p>No artwork yet? We can help: a flat $150 to assist with your artwork, or $599 for full design with 2 revisions.</p>
      </> },
    ],
  },
];
