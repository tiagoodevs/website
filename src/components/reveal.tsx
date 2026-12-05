"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { usePrefersReducedMotion } from "@/lib/dither";
import { ditherMaskStyle } from "@/lib/dither/pattern";
import { cn } from "@/lib/utils";

export function DitherReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(true);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion) {
      setRevealed(true);
      return;
    }

    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      setRevealed(true);
      return;
    }

    setRevealed(false);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      className={cn("relative", className)}
      data-revealed={revealed ? "true" : "false"}
    >
      {children}
      <span
        aria-hidden="true"
        className="dither-reveal-cover"
        style={ditherMaskStyle(0.55, { matrix: "bayer8" })}
      />
    </div>
  );
}
