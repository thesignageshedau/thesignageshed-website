import { useEffect, useRef, useState } from "react";
import MockupImage from "./MockupImage";
import { MOCKUPS, type Mockup } from "../data/mockups";
import * as MW from "../data/mediaWalls";
import * as PB from "../data/pullUpBanners";
import { FLAGS, GAZEBOS, fromPrice } from "../data/eventGear";

const money = (n: number) => `$${n.toLocaleString("en-AU", { maximumFractionDigits: 2 })}`;

type StoryStep = {
  title: string;
  body: string;
  image: Mockup;
};

type Story = {
  id: string;
  band: "dark" | "light";
  eyebrow: string;
  headline: string;
  lead: string;
  priceLine: string;
  primaryHref: string;
  primaryLabel: string;
  quoteHref: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  steps: StoryStep[];
};

const STORIES: Story[] = [
  {
    id: "story-media-walls",
    band: "dark",
    eyebrow: "Media walls",
    headline: "Command the room.",
    lead: "Seamless tension fabric backdrops engineered to assemble in minutes and travel in a carry bag.",
    priceLine: `From ${money(MW.FROM_PRICE)}`,
    primaryHref: "/media-walls/",
    primaryLabel: "Explore media walls",
    quoteHref: "/quote/?product=media-walls",
    steps: [
      {
        title: "Straight or curved frames",
        body: "Lightweight anodised aluminium tube frames clip together without tools.",
        image: MOCKUPS.v4MediaWall,
      },
      {
        title: "Single or double sided",
        body: "Zip-on stretch fabric pulls taut for a clean, glare-free photographic backdrop.",
        image: MOCKUPS.v4MediaWallDouble,
      },
      {
        title: "Optional backlit LED",
        body: "Step up to illuminated frames when your display needs to stand out in any hall.",
        image: MOCKUPS.v4MediaWallLed,
      },
    ],
  },
  {
    id: "story-pull-up-banners",
    band: "light",
    eyebrow: "Pull up banners",
    headline: "Up in thirty seconds.",
    lead: "Retractable banner stands with matte, anti-curl print and a padded carry bag included.",
    priceLine: `From ${money(PB.FROM_PRICE)}`,
    primaryHref: "/pull-up-banners/",
    primaryLabel: "Explore pull up banners",
    quoteHref: "/quote/?product=pull-up-banners",
    steps: [
      {
        title: "Clean, glare-free finish",
        body: "Full-colour print on curl-resistant stock that stays flat under event lighting.",
        image: MOCKUPS.v4PullUp,
      },
      {
        title: "Single or double sided",
        body: "Reach people walking past from both directions in foyers, expos and retail spaces.",
        image: MOCKUPS.v4PullUpDouble,
      },
      {
        title: "Widths from 850mm to 2000mm",
        body: "Compact solo stands or wide backdrops, all packed ready to carry.",
        image: MOCKUPS.v4PullUpScale,
      },
    ],
  },
  {
    id: "story-flags-gazebos",
    band: "dark",
    eyebrow: "Flags & gazebos",
    headline: "Own the outdoors.",
    lead: "Heavy-duty printed marquees and high-visibility flags built for sports ovals, markets and open-air events.",
    priceLine: `Flags from ${money(fromPrice(FLAGS))} · Gazebos from ${money(fromPrice(GAZEBOS))}`,
    primaryHref: "/gazebos/",
    primaryLabel: "Explore gazebos",
    quoteHref: "/quote/?product=gazebos",
    secondaryHref: "/flags/",
    secondaryLabel: "Explore flags",
    steps: [
      {
        title: "3×3m and 6×3m gazebos",
        body: "Full-colour printed canopies with optional full or half walls for shade and presence.",
        image: MOCKUPS.v4Gazebo,
      },
      {
        title: "Back and side walls",
        body: "Turn a standard pop-up shelter into a dedicated brand pavilion.",
        image: MOCKUPS.v4Gazebo3x3Wall,
      },
      {
        title: "Teardrop and feather flags",
        body: "Draw eyes from across the field with single or double sided outdoor flags.",
        image: MOCKUPS.v4Flags,
      },
    ],
  },
];

function StoryChapter({ story }: { story: Story }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopMq = window.matchMedia("(min-width: 768px)");
    const updateMode = () => setReduced(mq.matches || !desktopMq.matches);
    updateMode();

    let cleanup: (() => void) | null = null;
    let cancelled = false;

    const bind = () => {
      if (cleanup) {
        cleanup();
        cleanup = null;
      }
      if (mq.matches || !desktopMq.matches || !trackRef.current) {
        setProgress(0);
        return;
      }
      import("../lib/scrollStory").then(({ attachScrollStory }) => {
        if (cancelled || !trackRef.current) return;
        cleanup = attachScrollStory(trackRef.current, setProgress);
      });
    };

    bind();
    mq.addEventListener("change", () => { updateMode(); bind(); });
    desktopMq.addEventListener("change", () => { updateMode(); bind(); });

    return () => {
      cancelled = true;
      if (cleanup) cleanup();
    };
  }, []);

  const isDark = story.band === "dark";
  const stepIndex = Math.min(story.steps.length - 1, Math.floor(progress * story.steps.length));
  const scale = reduced ? 1 : 0.94 + progress * 0.08;
  const tilt = reduced ? 0 : (progress - 0.5) * -3.5;

  return (
    <section
      id={story.id}
      aria-labelledby={`${story.id}-heading`}
      data-band={story.band}
      ref={trackRef}
      className={`relative ${isDark ? "bg-black text-[#f5f5f7]" : "bg-[#f5f5f7] text-[#1d1d1f]"} ${
        reduced ? "py-20 sm:py-28" : "md:min-h-[210vh]"
      }`}
    >
      <div
        className={`mx-auto max-w-site px-4 sm:px-6 ${
          reduced
            ? ""
            : "md:sticky md:top-14 md:flex md:h-[calc(100vh-3.5rem)] md:items-center md:py-10"
        }`}
      >
        <div className="grid w-full items-center gap-10 md:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${isDark ? "text-[#2997ff]" : "text-[#0066cc]"}`}>
              {story.eyebrow}
            </p>
            <h2
              id={`${story.id}-heading`}
              className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-6xl"
            >
              {story.headline}
            </h2>
            <p className={`mt-5 text-lg leading-relaxed ${isDark ? "text-[#a1a1a6]" : "text-[#6e6e73]"}`}>
              {story.lead}
            </p>
            <p className={`mt-3 text-sm font-medium ${isDark ? "text-[#f5f5f7]" : "text-[#1d1d1f]"}`}>
              {story.priceLine}
            </p>

            {/* Step highlights synced to scroll */}
            <ol className="mt-7 space-y-3">
              {story.steps.map((step, idx) => {
                const active = reduced || idx === stepIndex;
                return (
                  <li
                    key={step.title}
                    className={`rounded-2xl border px-4 py-3.5 transition-all duration-300 ${
                      active
                        ? isDark
                          ? "border-white/20 bg-white/[0.06] opacity-100"
                          : "border-black/15 bg-white opacity-100 shadow-sm"
                        : isDark
                          ? "border-white/5 bg-transparent opacity-45"
                          : "border-black/5 bg-transparent opacity-45"
                    }`}
                  >
                    <p className="text-sm font-semibold tracking-[-0.01em]">{step.title}</p>
                    <p className={`mt-1 text-sm leading-relaxed ${isDark ? "text-[#a1a1a6]" : "text-[#6e6e73]"}`}>
                      {step.body}
                    </p>
                  </li>
                );
              })}
            </ol>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={story.quoteHref} className="btn-rust">
                Get a quote
              </a>
              <a
                href={story.primaryHref}
                className={isDark ? "btn-ghost-light" : "btn-ghost-dark"}
              >
                {story.primaryLabel}
              </a>
              {story.secondaryHref && story.secondaryLabel && (
                <a
                  href={story.secondaryHref}
                  className={`px-2 text-sm font-medium underline-offset-4 hover:underline ${
                    isDark ? "text-[#2997ff]" : "text-[#0066cc]"
                  }`}
                >
                  {story.secondaryLabel} →
                </a>
              )}
            </div>
          </div>

          {/* Sculptural gallery frame with scroll-driven transform & variant crossfade */}
          <div className="relative" style={{ perspective: "1200px" }}>
            <div
              className={`relative overflow-hidden rounded-[28px] border transition-transform duration-150 ease-out ${
                isDark
                  ? "border-white/10 bg-[#111113] shadow-[0_30px_80px_-25px_rgba(0,0,0,0.9)]"
                  : "border-black/10 bg-white shadow-[0_30px_70px_-30px_rgba(0,0,0,0.22)]"
              }`}
              style={
                reduced
                  ? undefined
                  : {
                      transform: `scale(${scale.toFixed(4)}) rotateY(${tilt.toFixed(2)}deg)`,
                      willChange: "transform",
                    }
              }
            >
              <div className="relative aspect-[4/3] w-full">
                {story.steps.map((step, idx) => {
                  const shown = reduced ? idx === 0 : idx === stepIndex;
                  return (
                    <div
                      key={step.image.slug}
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        shown ? "opacity-100" : "pointer-events-none opacity-0"
                      }`}
                    >
                      <MockupImage
                        mockup={step.image}
                        sizes="(min-width: 1152px) 620px, (min-width: 768px) 52vw, calc(100vw - 32px)"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  );
                })}
              </div>

              {/* Subtle chapter progress pill on desktop */}
              {!reduced && (
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-full border border-white/15 bg-black/60 px-4 py-2 backdrop-blur-xl">
                  <span className="text-xs font-medium text-[#f5f5f7]">
                    {story.steps[stepIndex]?.title}
                  </span>
                  <div className="flex items-center gap-1.5" aria-hidden>
                    {story.steps.map((s, i) => (
                      <span
                        key={s.title}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i === stepIndex ? "w-6 bg-[#2997ff]" : "w-1.5 bg-white/35"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ProductStories() {
  return (
    <div aria-label="Featured product stories">
      {STORIES.map((story) => (
        <StoryChapter key={story.id} story={story} />
      ))}
    </div>
  );
}
