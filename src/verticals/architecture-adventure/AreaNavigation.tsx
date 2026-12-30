import { useLayoutEffect, useRef, useState } from "react";

const areas = [
  ["topics", "Themenübersicht"],
  ["projects", "Projekte"],
  ["adventure", "Architektur-Abenteuer"],
  ["help", "Hilfe"],
  ["imprint", "Impressum"],
] as const;

export type Area = (typeof areas)[number][0];

export function AreaNavigation({
  active,
  select,
}: {
  active: Area;
  select: (area: Area) => void;
}) {
  const strip = useRef<HTMLDivElement>(null);
  const projectDestination = useRef<Area | null>(null);
  const [left, setLeft] = useState(false);
  const [right, setRight] = useState(false);
  const overflow = left || right;

  function activate(area: Area) {
    projectDestination.current =
      active === "projects" && area !== active ? area : null;
    select(area);
  }

  useLayoutEffect(() => {
    if (active !== projectDestination.current) return;
    projectDestination.current = null;
    // The normal project return restores the original trigger in the next frame.
    // An explicit switch should keep keyboard focus on its destination instead.
    const frame = requestAnimationFrame(() => {
      strip.current
        ?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
        ?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [active]);

  useLayoutEffect(() => {
    const bar = strip.current!;
    function measure() {
      setLeft(bar.scrollLeft > 1);
      setRight(bar.scrollLeft + bar.clientWidth < bar.scrollWidth - 1);
    }
    function reveal() {
      const current = bar.querySelector<HTMLElement>('[aria-pressed="true"]')!;
      const start = current.offsetLeft;
      const end = start + current.offsetWidth;
      if (start < bar.scrollLeft) bar.scrollLeft = start;
      else if (end > bar.scrollLeft + bar.clientWidth)
        bar.scrollLeft = end - bar.clientWidth;
      measure();
    }
    reveal();
    window.addEventListener("resize", reveal);
    bar.addEventListener("scroll", measure);
    return () => {
      window.removeEventListener("resize", reveal);
      bar.removeEventListener("scroll", measure);
    };
  }, [active, overflow]);

  function scroll(direction: number) {
    const bar = strip.current!;
    bar.scrollBy({ left: direction * bar.clientWidth * 0.8 });
  }
  return (
    <div className="area-strip">
      {overflow && (
        <button
          disabled={!left}
          className="area-scroll"
          type="button"
          aria-label="Weitere Bereiche links"
          onClick={() => scroll(-1)}
        >
          ‹
        </button>
      )}
      <div
        className="adventure-navigation"
        ref={strip}
        role="group"
        aria-label="Lernbereiche"
      >
        {areas.map(([id, label], index) => (
          <button
            key={id}
            type="button"
            aria-label={
              id === "help" || id === "imprint" ? label + " öffnen" : undefined
            }
            aria-pressed={active === id}
            onClick={() => activate(id)}
            onKeyDown={(event) => {
              const next = {
                ArrowLeft: (index + areas.length - 1) % areas.length,
                ArrowRight: (index + 1) % areas.length,
                Home: 0,
                End: areas.length - 1,
              }[event.key];
              if (
                next === undefined ||
                event.altKey ||
                event.ctrlKey ||
                event.metaKey
              )
                return;
              event.preventDefault();
              strip.current!.querySelectorAll("button")[next].focus();
              activate(areas[next][0]);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {overflow && (
        <button
          disabled={!right}
          className="area-scroll"
          type="button"
          aria-label="Weitere Bereiche rechts"
          onClick={() => scroll(1)}
        >
          ›
        </button>
      )}
    </div>
  );
}
