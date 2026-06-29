import { useEffect, useState } from "react";
import { shopProps } from "../lib";

export default function StickyBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-white/95 backdrop-blur transition-transform duration-300 ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="band-wrap flex items-center justify-between gap-3 py-3">
        <div className="min-w-0">
          <p className="truncate font-display text-[13px] font-bold uppercase tracking-tight text-ink">
            Ultimate Fit Kit
          </p>
          <p className="text-[13px] leading-none">
            <span className="font-bold text-teal-dark">£47.21</span>{" "}
            <span className="text-ink/40 line-through">£62.94</span>
          </p>
        </div>
        <a
          {...shopProps()}
          className="shrink-0 rounded-full bg-teal px-6 py-3 font-display text-[13px] font-bold uppercase tracking-wide text-white shadow-soft transition-colors hover:bg-teal-dark"
        >
          Shop Now →
        </a>
      </div>
    </div>
  );
}
