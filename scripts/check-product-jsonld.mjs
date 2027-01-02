// Checks every prerendered application/ld+json block parses as JSON (Google's
// "Unparsable structured data" report), and that Product / Offer / FAQPage /
// BreadcrumbList / Organization shapes match what Google expects.
// Product blocks are also checked against Google's Product snippet and Merchant
// listing required fields: name, image (crawlable local file), Offer or
// AggregateOffer with a direct numeric AUD price or lowPrice,
// and no invented reviews or shipping claims.
// Also checks that marked-up prices and meta/OG/Twitter "From" figures match the
// visible "From" prices on the page.
import { readFile, access } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const DIST = fileURLToPath(new URL("../dist/", import.meta.url));
const SITE = "https://thesignageshed.au";
const ROUTES = [
  "", "media-walls", "table-covers", "pull-up-banners", "corflute-signs", "a-frames", "gazebos", "flags",
  "market-umbrellas", "banners", "stretch-fabric-displays", "table-top-banners", "acm-signs", "rectangle-flags", "lightbox-displays", "big-head-cutouts", "seg-fabric-frames", "crowd-barriers", "selfie-frames", "car-magnets", "business-cards", "printed-vinyl", "wall-murals", "posters", "foam-pvc-signs", "window-clings", "x-banner-stands", "fabric-display-cubes", "printed-chairs", "arch-banners", "clothing", "packs", "quote", "check-artwork", "for-sign-shops", "delivery", "faq", "artwork-help", "about",
  "guides", "guides/pull-up-banner-size", "guides/corflute-vs-rigid-signs", "guides/print-ready-artwork",
  "cafe-a-frame-signs", "corflute-event-signs", "shop-window-wall-signs",
  "media-walls-australia", "event-signage-australia", "school-and-sports-club-signs", "mesh-banners", "shops-and-cafes", "tradies", "markets-and-stalls", "clubs-and-teams",
  "refund-policy", "privacy-policy", "terms", "quote-thanks",
];
const errors = [];
const fail = (route, msg) => errors.push(`/${route}${route ? "/" : ""}: ${msg}`);

function products(html) {
  const out = [];
  const re = /<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gis;
  for (const m of html.matchAll(re)) {
    let data;
    try {
      data = JSON.parse(m[1]);
    } catch (e) {
      out.push({ parseError: String(e) });
      continue;
    }
    const items = Array.isArray(data) ? data : [data];
    for (const it of items) if (it && it["@type"] === "Product") out.push(it);
  }
  return out;
}

function visibleFrom(html) {
  const vis = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
  const all = [];
  for (const m of vis.matchAll(/from\s+\$\s*([\d,]+(?:\.\d{2})?)(?:\s*per\s*m(?:²|2))?/gi)) {
    all.push({ amount: Number(m[1].replace(/,/g, "")), perM2: /per\s*m/i.test(m[0]) });
  }
  return all;
}

async function fileExists(absUrl) {
  if (!absUrl.startsWith(SITE + "/")) return false;
  const rel = absUrl.slice(SITE.length + 1);
  try {
    await access(join(DIST, rel));
    return true;
  } catch {
    return false;
  }
}

function offerPrice(offers) {
  if (!offers) return null;
  const spec = offers.priceSpecification;
  const unit = spec?.referenceQuantity?.unitCode || spec?.referenceQuantity?.unitText;
  const perM2 = unit === "MTK" || String(unit).toLowerCase() === "sqm";
  // A price only inside priceSpecification is reported by Search Console as missing.
  if (offers.price != null) return { amount: Number(offers.price), perM2, source: "price" };
  if (offers.lowPrice != null) return { amount: Number(offers.lowPrice), perM2: false, source: "lowPrice" };
  return null;
}


function ldBlocks(html) {
  const out = [];
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  for (const m of html.matchAll(re)) {
    if (!/type\s*=\s*["']application\/ld\+json["']/i.test(m[1])) continue;
    out.push({ attrs: m[1], raw: m[2] });
  }
  return out;
}

function typesOf(obj) {
  const typ = obj?.["@type"];
  return typ == null ? [] : Array.isArray(typ) ? typ : [typ];
}

function itemsOf(data) {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data["@graph"])) return [data, ...data["@graph"]];
  return data ? [data] : [];
}

function priceValue(val, label, route) {
  if (val == null || val === "") {
    fail(route, `${label} is empty`);
    return;
  }
  if (typeof val === "number") {
    if (!Number.isFinite(val) || val < 0) fail(route, `${label} is not a valid number (${val})`);
    return;
  }
  if (typeof val === "string") {
    if (!/^\d+(\.\d+)?$/.test(val)) fail(route, `${label} has a bad price format (${val})`);
    return;
  }
  fail(route, `${label} has an unexpected type (${typeof val})`);
}

function checkShape(obj, route, path) {
  if (!obj || typeof obj !== "object") return;
  const types = typesOf(obj);
  for (const [k, v] of Object.entries(obj)) {
    if (v === "" || v == null) fail(route, `${path}.${k} is empty`);
  }
  if (types.includes("Organization") && !obj.name) fail(route, `${path} Organization is missing name`);
  if (types.includes("FAQPage")) {
    const entities = Array.isArray(obj.mainEntity) ? obj.mainEntity : obj.mainEntity ? [obj.mainEntity] : [];
    if (!entities.length) fail(route, `${path} FAQPage has no mainEntity questions`);
    entities.forEach((q, i) => {
      if (!typesOf(q).includes("Question")) fail(route, `${path} FAQ item ${i} is not a Question`);
      if (!q?.name) fail(route, `${path} Question ${i} is missing name`);
      const text = q?.acceptedAnswer?.text;
      if (!text) fail(route, `${path} Question ${i} is missing acceptedAnswer.text`);
    });
  }
  if (types.includes("BreadcrumbList")) {
    const els = Array.isArray(obj.itemListElement) ? obj.itemListElement : [];
    if (!els.length) fail(route, `${path} BreadcrumbList has no itemListElement`);
    els.forEach((el, i) => {
      const name = el?.name || el?.item?.name;
      if (!name) fail(route, `${path} breadcrumb ${i} is missing a name`);
    });
  }
  const offers = obj.offers ? (Array.isArray(obj.offers) ? obj.offers : [obj.offers]) : [];
  if (types.includes("Product") || types.includes("ProductGroup")) {
    // Detailed Product checks run later; here just catch empty offers early.
    if (!offers.length) fail(route, `${path} Product is missing offers`);
  }
  for (const [j, off] of offers.entries()) checkShape(off, route, `${path}.offers[${j}]`);
  if (types.includes("Offer") || types.includes("AggregateOffer")) {
    const currency = obj.priceCurrency || obj.priceSpecification?.priceCurrency;
    if (currency && currency !== "AUD") fail(route, `${path} priceCurrency should be AUD, got ${currency}`);
    if ("price" in obj) priceValue(obj.price, `${path}.price`, route);
    if ("lowPrice" in obj) priceValue(obj.lowPrice, `${path}.lowPrice`, route);
    if ("highPrice" in obj) priceValue(obj.highPrice, `${path}.highPrice`, route);
    const spec = obj.priceSpecification;
    if (spec?.price != null) priceValue(spec.price, `${path}.priceSpecification.price`, route);
  }
}

function checkAllJsonLd(html, route) {
  const blocks = ldBlocks(html);
  if (!blocks.length) fail(route, "no application/ld+json blocks");
  blocks.forEach((block, i) => {
    const raw = block.raw.trim();
    if (!raw) {
      fail(route, `JSON-LD block ${i} is empty`);
      return;
    }
    if (raw.startsWith("&quot;") || raw.startsWith("&amp;") || raw.startsWith("&#")) {
      fail(route, `JSON-LD block ${i} is HTML-escaped and will not parse as JSON`);
      return;
    }
    let data;
    try {
      data = JSON.parse(raw);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      fail(route, `unparsable JSON-LD block ${i} (${msg})`);
      return;
    }
    for (const [j, item] of itemsOf(data).entries()) {
      if (!item || typeof item !== "object") {
        fail(route, `JSON-LD block ${i} item ${j} is not an object`);
        continue;
      }
      if (!typesOf(item).length && !item["@graph"]) fail(route, `JSON-LD block ${i} item ${j} is missing @type`);
      checkShape(item, route, `block ${i}`);
    }
  });
}

for (const route of ROUTES) {
  const html = await readFile(join(DIST, route, "index.html"), "utf8");
  checkAllJsonLd(html, route);
  const found = products(html);
  const froms = visibleFrom(html);
  for (const p of found) {
    if (p.parseError) {
      fail(route, `unparsable JSON-LD (${p.parseError})`);
      continue;
    }
    if (!p.name) fail(route, "Product is missing name");
    if (!p.image || typeof p.image !== "string") fail(route, "Product is missing image");
    else if (!(await fileExists(p.image))) fail(route, `Product image is not in the build: ${p.image}`);
    if (p.aggregateRating || p.review) fail(route, "must not include reviews or ratings");
    const offers = p.offers;
    if (!offers) {
      fail(route, "Product is missing offers");
      continue;
    }
    if (offers.shippingDetails || offers.hasMerchantReturnPolicy || p.hasMerchantReturnPolicy) {
      fail(route, "must not invent shipping or return policy markup");
    }
    const currency = offers.priceCurrency;
    if (currency !== "AUD") fail(route, `priceCurrency should be AUD, got ${currency}`);
    const typ = offers["@type"];
    if (typ !== "Offer" && typ !== "AggregateOffer") fail(route, `unexpected offers type ${typ}`);
    if (typ === "AggregateOffer") {
      if (typeof offers.lowPrice !== "number" || !(offers.lowPrice > 0)) fail(route, "AggregateOffer needs a numeric lowPrice > 0");
      if (typeof offers.highPrice !== "number" || offers.highPrice < offers.lowPrice) {
        fail(route, "AggregateOffer needs highPrice >= lowPrice");
      }
    }
    const marked = offerPrice(offers);
    if (!marked || !Number.isFinite(marked.amount) || marked.amount <= 0) {
      fail(route, "offer is missing a numeric price greater than zero");
      continue;
    }
    if (offers.priceSpecification?.price != null && Number(offers.priceSpecification.price) !== marked.amount) {
      fail(route, "offer price does not match priceSpecification price");
    }
    const match = froms.find((f) => f.amount === marked.amount && f.perM2 === marked.perM2);
    if (froms.length && !match) {
      fail(
        route,
        `marked-up ${marked.perM2 ? "per-m² " : ""}price ${marked.amount} does not match visible From prices (${froms
          .map((f) => `${f.amount}${f.perM2 ? "/m²" : ""}`)
          .join(", ")})`,
      );
    }
  }

  const attrs = (name, key = "name") => {
    const out = [];
    const re = new RegExp(`<meta[^>]+${key}="${name}"[^>]+content="([^"]*)"`, "gi");
    for (const m of html.matchAll(re)) out.push(m[1].replaceAll("&amp;", "&"));
    return out;
  };
  const title = (html.match(/<title>(.*?)<\/title>/is) || ["", ""])[1].replace(/<[^>]+>/g, "");
  const metaTexts = [
    ["title", title],
    ...["description", "twitter:title", "twitter:description"].flatMap((n) => attrs(n).map((v) => [n, v])),
    ...["og:title", "og:description"].flatMap((n) => attrs(n, "property").map((v) => [n, v])),
  ];
  for (const [field, text] of metaTexts) {
    if (!text) continue;
    for (const m of text.matchAll(/from\s+\$\s*([\d,]+(?:\.\d{2})?)(?:\s*per\s*m(?:²|2))?/gi)) {
      const amount = Number(m[1].replace(/,/g, ""));
      const perM2 = /per\s*m/i.test(m[0]);
      const match = froms.find((f) => f.amount === amount && f.perM2 === perM2);
      if (froms.length && !match) {
        fail(
          route,
          `${field} "From $${amount}${perM2 ? " per m²" : ""}" does not match visible From prices (${froms
            .map((f) => `${f.amount}${f.perM2 ? "/m²" : ""}`)
            .join(", ")})`,
        );
      }
    }
  }
}

{
  const html = await readFile(join(DIST, "404.html"), "utf8");
  checkAllJsonLd(html, "404.html");
}

if (errors.length) {
  console.error(`Product JSON-LD check failed (${errors.length}):\n` + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
console.log(`Product JSON-LD ok (${ROUTES.length} pages + 404.html)`);
