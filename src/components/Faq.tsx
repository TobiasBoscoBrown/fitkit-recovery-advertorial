import { useId, useState } from "react";

type QA = { q: string; a: string };

function Item({ qa, open, onToggle }: { qa: QA; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-b border-ink/10">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal/40 rounded-md"
        >
          <span className="font-display text-[17px] font-bold uppercase tracking-tight text-ink">
            {qa.q}
          </span>
          <svg
            width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"
            className={`shrink-0 text-teal transition-transform duration-300 ${open ? "rotate-45" : ""}`}
          >
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        hidden={!open}
        className="pb-5 -mt-1 text-[15.5px] leading-relaxed text-ink/70"
      >
        {qa.a}
      </div>
    </div>
  );
}

export default function Faq({ items }: { items: QA[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <div>
      {items.map((qa, i) => (
        <Item
          key={qa.q}
          qa={qa}
          open={openIdx === i}
          onToggle={() => setOpenIdx(openIdx === i ? null : i)}
        />
      ))}
    </div>
  );
}
