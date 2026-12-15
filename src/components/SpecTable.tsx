// Plain comparison table used on the pull up banner page and the size guide.
export default function SpecTable({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: string[];
  rows: string[][];
}) {
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border-2 border-charcoal/15 bg-white">
      <table className="w-full text-left text-sm sm:text-base">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-charcoal text-cream">
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col" className="px-2 py-3 font-slab font-bold sm:px-4">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-charcoal/10">
          {rows.map((r) => (
            <tr key={r[0]} className="odd:bg-cream-light/60">
              {r.map((c, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-2 py-3 font-bold sm:px-4">
                    {c}
                  </th>
                ) : (
                  <td key={i} className="px-2 py-3 sm:px-4">
                    {c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
