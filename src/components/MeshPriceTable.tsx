import { BANNERS, money } from "../data/eventGear";
import { quoteHref } from "../data/quoteProducts";
import { QuoteButton, td, th, priceTd } from "./PriceParts";

// /mesh-banners/ price table. Reads the mesh rows straight from BANNERS (the /banners/ price data),
// so the two pages can't show different prices.
export const MESH_ITEMS = BANNERS.items.filter((i) => i.group === "mesh");

export default function MeshPriceTable() {
  return (
    <div data-mesh-prices>
      <p className="mt-4 text-sm font-semibold text-charcoal/70 sm:hidden" aria-hidden="true">Swipe sideways to see all prices →</p>
      <div className="relative mt-4 overflow-x-auto rounded-xl border-2 border-charcoal/15 bg-white">
        <table className="w-full text-left text-base">
          <caption className="sr-only">Mesh banner prices each, by quantity</caption>
          <thead className="bg-charcoal text-cream">
            <tr>
              <th scope="col" className={th}>Size</th>
              {BANNERS.bands.map((b) => (
                <th key={b.label} scope="col" className={th}>
                  <span className="whitespace-nowrap">{b.label}</span>
                  <span className="block whitespace-nowrap text-xs font-normal text-cream/75">each</span>
                </th>
              ))}
              <th scope="col" className={th}><span className="sr-only">Quote</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-charcoal/10">
            {MESH_ITEMS.map((i) => (
              <tr key={i.id}>
                <th scope="row" className={`${td} min-w-[11rem] font-bold`}>
                  {i.short}
                  <span className="block text-xs font-normal text-charcoal/70">{i.includes}</span>
                </th>
                {/* Render by column, as on /banners/, so a short price row shows "Quote" instead of crashing. */}
                {BANNERS.bands.map((b, n) => (
                  <td key={b.label} className={priceTd}>{i.price[n] === undefined ? "Quote" : money(i.price[n]!)}</td>
                ))}
                <td className={td}>
                  <QuoteButton label={i.label} href={quoteHref("banners", i.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
