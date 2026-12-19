"use client";

import { useId, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { gsap, useGSAP, EASE } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type Item = { q: string; a: string };

function Row({ item, open, onToggle, tone }: { item: Item; open: boolean; onToggle: () => void; tone: "ivory" | "dark" }) {
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useGSAP(
    () => {
      if (first.current) {
        first.current = false;
        gsap.set(panel.current, { height: open ? "auto" : 0 });
        return;
      }
      gsap.to(panel.current, { height: open ? "auto" : 0, duration: 0.5, ease: EASE.inOut });
    },
    { dependencies: [open] },
  );

  return (
    <div className={cn("border-b", tone === "ivory" ? "border-ink/15" : "border-ivory/15")}>
      <h3>
        <button
          type="button"
          id={`${id}-b`}
          aria-expanded={open}
          aria-controls={`${id}-p`}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-6 py-6 text-start text-lg font-medium md:text-xl"
        >
          <span>{item.q}</span>
          <span
            className={cn(
              "grid size-9 shrink-0 place-items-center rounded-full border transition-[transform,background-color,color] duration-500",
              tone === "ivory" ? "border-ink/20 group-hover:bg-ink group-hover:text-ivory" : "border-ivory/25 group-hover:bg-ivory group-hover:text-ink",
              open && "rotate-45",
            )}
            aria-hidden
          >
            <Plus className="size-4" />
          </span>
        </button>
      </h3>
      <div
        ref={panel}
        id={`${id}-p`}
        role="region"
        aria-labelledby={`${id}-b`}
        className="overflow-hidden"
        style={{ height: open ? "auto" : 0 }}
        inert={!open}
      >
        <p className={cn("max-w-2xl pb-6 leading-relaxed", tone === "ivory" ? "text-mute-l" : "text-mute-d")}>{item.a}</p>
      </div>
    </div>
  );
}

export default function Accordion({ items, tone = "ivory", defaultOpen = 0 }: { items: Item[]; tone?: "ivory" | "dark"; defaultOpen?: number }) {
  const [open, setOpen] = useState<number>(defaultOpen);
  return (
    <div className={cn("border-t", tone === "ivory" ? "border-ink/15" : "border-ivory/15")}>
      {items.map((item, i) => (
        <Row key={item.q} item={item} tone={tone} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
      ))}
    </div>
  );
}
