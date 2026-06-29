import { useEffect, useRef, useState, type ReactNode, type ElementType } from "react";

export const SHOP_URL = "https://fitkitbodycare.com/collections/all";

export function shopProps() {
  return { href: SHOP_URL, target: "_blank", rel: "noopener noreferrer" } as const;
}

/* Lightweight scroll-reveal using IntersectionObserver */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Comp = Tag as any;
  return (
    <Comp
      ref={ref as any}
      className={`transition-all duration-700 ease-out will-change-transform ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
    >
      {children}
    </Comp>
  );
}

/* FIT KIT wordmark with teal heartbeat pulse between the words */
export function Wordmark({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const color = light ? "#FFFFFF" : "#141414";
  return (
    <span
      className={`inline-flex items-center gap-2 font-display font-black uppercase tracking-tight ${className}`}
      style={{ color }}
      aria-label="Fit Kit"
    >
      <span>FIT</span>
      <svg
        width="26"
        height="16"
        viewBox="0 0 26 16"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M1 8h5l2.2-5.5L12 13.5 15 2.5 17.2 8H25"
          stroke="#4FA89C"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>KIT</span>
    </span>
  );
}

/* Bottle silhouette card used as tasteful image placeholder */
export function BottleCard({
  name,
  tone = "teal",
  tag,
}: {
  name: string;
  tone?: "teal" | "cream" | "coral" | "mint";
  tag?: string;
}) {
  const grads: Record<string, string> = {
    teal: "linear-gradient(150deg,#E5F1EF 0%,#CFE7E2 60%,#B9DCD5 100%)",
    cream: "linear-gradient(150deg,#FBFAF7 0%,#F0EEE7 100%)",
    coral: "linear-gradient(150deg,#FDEBE9 0%,#F7D2CD 100%)",
    mint: "linear-gradient(150deg,#EAF5F0 0%,#D4ECE2 100%)",
  };
  return (
    <div
      className="relative flex h-full min-h-[180px] flex-col items-center justify-end overflow-hidden rounded-2xl p-5"
      style={{ background: grads[tone] }}
    >
      {tag && (
        <span className="absolute left-3 top-3 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-teal-dark backdrop-blur">
          {tag}
        </span>
      )}
      <svg
        width="64"
        height="104"
        viewBox="0 0 64 104"
        fill="none"
        aria-hidden="true"
        className="mb-3 drop-shadow-sm"
      >
        <rect x="24" y="2" width="16" height="12" rx="3" fill="#141414" opacity="0.85" />
        <rect x="20" y="13" width="24" height="8" rx="3" fill="#3E8E83" />
        <path
          d="M16 30c0-5 4-9 9-9h14c5 0 9 4 9 9v62c0 5-4 9-9 9H25c-5 0-9-4-9-9V30z"
          fill="#FFFFFF"
          stroke="#141414"
          strokeOpacity="0.12"
          strokeWidth="1.5"
        />
        <rect x="22" y="46" width="20" height="34" rx="5" fill="#4FA89C" opacity="0.22" />
        <rect x="22" y="46" width="20" height="13" rx="5" fill="#4FA89C" opacity="0.3" />
      </svg>
      <span className="text-center font-display text-[13px] font-bold uppercase tracking-wide text-ink/80">
        {name}
      </span>
    </div>
  );
}

/* Star rating row */
export function Stars({ size = 16 }: { size?: number }) {
  return (
    <span className="inline-flex" aria-label="5 out of 5 stars" role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" fill="#F5B301" aria-hidden="true">
          <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 15l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z" />
        </svg>
      ))}
    </span>
  );
}
