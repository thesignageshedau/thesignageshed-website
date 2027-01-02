export default function TrustStrip({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ul
      aria-label="Key facts"
      className={`flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium tracking-[-0.01em] sm:text-sm ${
        dark
          ? "border-y border-white/10 bg-[#0a0a0b] px-4 py-3.5 text-[#a1a1a6]"
          : "text-charcoal/80"
      }`}
    >
      <li className="flex items-center gap-2">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#2997ff]" />
        Delivered Australia-wide
      </li>
      <li className="flex items-center gap-2">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#2997ff]" />
        Quote by email, no payment now
      </li>
      <li className="flex items-center gap-2">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#2997ff]" />
        Digital proof before we print
      </li>
    </ul>
  );
}
