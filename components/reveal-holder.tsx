"use client";

import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { animate } from "motion/react";

const RevealedContext = createContext(false);

// True once every child has finished sliding in
export const useRevealed = () => useContext(RevealedContext);

export default function RevealHolder({ children, className }: { children: ReactNode, className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useLayoutEffect(() => {
    const holder = ref.current!;
    const items = Array.from(holder.children) as HTMLElement[];
    let controls: ReturnType<typeof animate> | undefined;
    let cancelled = false;

    const reset = (el: HTMLElement) => {
      el.style.visibility = "";
      el.style.transform = "";
      el.style.willChange = "";
      el.style.position = "";
      el.style.zIndex = "";
      el.style.background = "";
      el.style.alignSelf = "";
    };

    const cleanUp = () => {
      items.forEach(reset);
      holder.style.overflow = "";
    };

    async function run() {
      // Wait for images so the measurements are correct
      const images = Array.from(holder.querySelectorAll("img"));
      await Promise.all(images.map((img) => img.decode().catch(() => {})));
      if (cancelled) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        holder.style.visibility = "visible";
        setRevealed(true);
        return;
      }

      // One fixed clip at the holder's edges, so nothing is repainted per frame
      holder.style.overflow = "clip";

      items.forEach((el, i) => {
        // Earlier children sit on top, so later ones can slide out from under them
        el.style.position = "relative";
        el.style.zIndex = `${items.length - i}`;
        // Every child that covers another needs to be solid and full height
        if (i < items.length - 1) {
          el.style.background = "var(--background)";
          el.style.alignSelf = "stretch";
        }
        el.style.willChange = "transform";
        el.style.visibility = "hidden";
      });
      holder.style.visibility = "visible";

      for (const [i, el] of items.entries()) {
        // The first child comes from the holder's left edge, the rest from
        // the right edge of the previous child
        const prev = items[i - 1];
        const wall = prev ? prev.offsetLeft + prev.offsetWidth : 0;
        const start = `translateX(${wall - (el.offsetLeft + el.offsetWidth)}px)`;

        el.style.transform = start;
        el.style.visibility = "";

        controls = animate(
          el,
          { transform: [start, "translateX(0px)"] },
          { delay: 0, duration: (1.6 / items.length), ease: "easeInOut" },
        );
        await controls;
        if (cancelled) return;

        el.style.transform = "";
      }

      cleanUp();
      setRevealed(true);
    }

    run();

    return () => {
      cancelled = true;
      controls?.stop();
      cleanUp();
    };
  }, []);

  return (
    <div ref={ref} className={className} style={{ visibility: "hidden" }}>
      <RevealedContext.Provider value={revealed}>
        {children}
      </RevealedContext.Provider>
    </div>
  );
}