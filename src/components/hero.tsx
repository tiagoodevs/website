"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent, RefObject } from "react";

import { DitherShader, fillStyle, useFrameLoop } from "@/lib/dither";
import { DitherReveal } from "@/components/reveal";

const FIELD = `
float heroHeight(vec2 p) {
  return 0.5 + 0.35 * snoise(p * 0.9) + 0.15 * snoise(p * 2.1);
}

float heroContour(float h, float hx, float hy, float count, float width) {
  float v = h * count;
  float offset = abs(fract(v + 0.5) - 0.5);
  float perCell = max(length(vec2(hx - h, hy - h)) * count, 1e-4);
  float d = offset / perCell;
  float line = 1.0 - smoothstep(width * 0.5 - 0.5, width * 0.5 + 0.5, d);
  return line * (1.0 - smoothstep(0.06, 0.1, offset));
}

float field(vec2 uv, vec2 res, float t) {
  float aspect = res.x / res.y;
  vec2 p = vec2(uv.x * aspect, uv.y) * heroScale;

  vec2 pointer = vec2(heroPointer.x * aspect, heroPointer.y) * heroScale;
  vec2 pointerDelta = p - pointer;
  float pointerDistance = length(pointerDelta);
  float pointerInfluence = exp(-pointerDistance * pointerDistance * 16.0) * heroPointerStrength;
  vec2 away = normalize(pointerDelta + vec2(0.00001));

  vec2 rippleCentre = vec2(heroRippleCenter.x * aspect, heroRippleCenter.y) * heroScale;
  vec2 rippleDelta = p - rippleCentre;
  float rippleDistance = length(rippleDelta);
  float rippleBand = exp(-pow((rippleDistance - heroRippleRadius) / 0.055, 2.0)) * heroRippleStrength;
  vec2 rippleAway = normalize(rippleDelta + vec2(0.00001));

  vec2 drift = vec2(t * 0.018, t * 0.007);
  vec2 q = p + drift
    + away * pointerInfluence * 0.10
    + rippleAway * rippleBand * 0.06;

  float cellStep = heroScale / res.y;
  float h = heroHeight(q);
  float hx = heroHeight(q + vec2(cellStep, 0.0));
  float hy = heroHeight(q + vec2(0.0, cellStep));
  float lines = heroContour(h, hx, hy, 9.0, 1.5);

  float tone = lines * 0.82;
  tone = max(tone, pointerInfluence * 0.30);
  tone += rippleBand * 0.55;

  vec2 box = abs((uv - heroBox.xy) * res) - heroBox.zw * res + heroRadius;
  float boxDistance = length(max(box, 0.0)) + min(max(box.x, box.y), 0.0) - heroRadius;
  float clear = mix(0.045, 1.0, smoothstep(0.0, heroFeather, boxDistance));
  float bottomFade = smoothstep(0.0, 0.2, uv.y);
  float topFade = 1.0 - smoothstep(0.86, 1.0, uv.y);

  return clamp(tone * clear * bottomFade * topFade, 0.0, 0.92);
}
`;

type Box = readonly [number, number, number, number];

const useClearBox = (
  section: RefObject<HTMLElement | null>,
  text: RefObject<HTMLElement | null>,
  pad = 20
): Box => {
  const [box, setBox] = useState<Box>([0.5, 0.5, 0, 0]);

  useEffect(() => {
    const host = section.current;
    const block = text.current;
    if (!(host && block)) {
      return;
    }

    const measure = () => {
      const hostRect = host.getBoundingClientRect();
      const textRect = block.getBoundingClientRect();
      if (hostRect.width === 0 || hostRect.height === 0) {
        return;
      }
      setBox([
        (textRect.left - hostRect.left + textRect.width / 2) / hostRect.width,
        1 - (textRect.top - hostRect.top + textRect.height / 2) / hostRect.height,
        (textRect.width / 2 + pad) / hostRect.width,
        (textRect.height / 2 + pad) / hostRect.height,
      ]);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(host);
    observer.observe(block);
    return () => observer.disconnect();
  }, [section, text, pad]);

  return box;
};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const box = useClearBox(sectionRef, contentRef);

  const uniforms = useRef({
    heroBox: [0.5, 0.5, 0.5, 0.5] as [number, number, number, number],
    heroFeather: 12,
    heroPointer: [0.5, 0.5] as [number, number],
    heroPointerStrength: 0,
    heroRadius: 10,
    heroRippleCenter: [0.5, 0.5] as [number, number],
    heroRippleRadius: 0,
    heroRippleStrength: 0,
    heroScale: 1,
  });

  const pointerTarget = useRef({ active: false, x: 0.5, y: 0.5 });
  const pointerSmoothed = useRef({ x: 0.5, y: 0.5 });
  const pointerStrength = useRef(0);
  const ripple = useRef({ age: -1, x: 0.5, y: 0.5 });

  useEffect(() => {
    uniforms.current.heroBox[0] = box[0];
    uniforms.current.heroBox[1] = box[1];
    uniforms.current.heroBox[2] = box[2];
    uniforms.current.heroBox[3] = box[3];
  }, [box]);

  useFrameLoop(
    (_time, delta) => {
      const target = pointerTarget.current;
      const smoothed = pointerSmoothed.current;
      const pointerEase = 1 - Math.exp(-delta * 9);
      smoothed.x += (target.x - smoothed.x) * pointerEase;
      smoothed.y += (target.y - smoothed.y) * pointerEase;

      const strengthEase = 1 - Math.exp(-delta * 6);
      pointerStrength.current +=
        ((target.active ? 1 : 0) - pointerStrength.current) * strengthEase;

      const current = uniforms.current;
      current.heroPointer[0] = smoothed.x;
      current.heroPointer[1] = smoothed.y;
      current.heroPointerStrength = pointerStrength.current;

      const activeRipple = ripple.current;
      if (activeRipple.age >= 0) {
        activeRipple.age += delta;
        const progress = Math.min(activeRipple.age / 1.6, 1);
        current.heroRippleCenter[0] = activeRipple.x;
        current.heroRippleCenter[1] = activeRipple.y;
        current.heroRippleRadius = progress * 0.72;
        current.heroRippleStrength = Math.pow(1 - progress, 2) * 0.9;
        if (progress >= 1) {
          activeRipple.age = -1;
          current.heroRippleStrength = 0;
        }
      }
    },
    { target: sectionRef, fps: 30 }
  );

  const pointFromEvent = (event: PointerEvent<HTMLElement>) => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }
    const rect = section.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }
    const x = clamp01((event.clientX - rect.left) / rect.width);
    const y = clamp01(1 - (event.clientY - rect.top) / rect.height);
    pointerTarget.current.x = x;
    pointerTarget.current.y = y;
    pointerTarget.current.active = true;
  };

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    pointFromEvent(event);
    ripple.current.x = pointerTarget.current.x;
    ripple.current.y = pointerTarget.current.y;
    ripple.current.age = 0;
  };

  const handlePointerUp = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") {
      pointerTarget.current.active = false;
    }
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={pointFromEvent}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => {
        pointerTarget.current.active = false;
      }}
      onPointerCancel={() => {
        pointerTarget.current.active = false;
      }}
      className="relative isolate overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <DitherShader
          className="h-full w-full"
          field={FIELD}
          matrix="bayer8"
          speed={1}
          fps={30}
          stillTime={8}
          uniforms={uniforms.current}
          fallback={
            <div className="absolute inset-0 bg-paper">
              <div
                className="absolute inset-0 opacity-35"
                style={fillStyle("gradient", {
                  color: "--dither-ink",
                  edge: "bottom",
                  from: 0.7,
                  length: 130,
                  matrix: "bayer8",
                  to: 0.05,
                })}
              />
            </div>
          }
        />
      </div>

      <div className="relative mx-auto flex min-h-[68svh] w-full max-w-2xl flex-col justify-center px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
        <div ref={contentRef}>
          <p className="font-mono text-[10.5px] text-muted">
            Tiago Santos / Portugal
          </p>

          <DitherReveal className="mt-6">
            <h1 className="max-w-xl text-[clamp(3rem,10vw,5.2rem)] font-medium leading-[0.92] tracking-[-0.055em]">
              Full-stack
              <br />
              developer<span className="text-muted">.</span>
            </h1>
          </DitherReveal>

          <p className="mt-7 max-w-[46ch] text-[15px] leading-7 text-muted sm:text-base">
            I&apos;m Tiago. I build clear, considered products end to end:
            polished interfaces, solid APIs, and deployments that stay out of
            the way.
          </p>

          <p className="mt-6 max-w-[52ch] font-mono text-[10.5px] leading-6 text-muted">
            Currently COO at{" "}
            <a className="underline decoration-muted hover:decoration-accent" href="https://paddlewheel.org">
              Paddlewheel Inc.
            </a>{" "}
            and Director at{" "}
            <a className="underline decoration-muted hover:decoration-accent" href="https://monitry.net">
              Monitry Ltd.
            </a>
          </p>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px]">
            <li>
              <a
                className="underline decoration-muted hover:decoration-accent"
                href="https://github.com/tiagoodevs"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                className="underline decoration-muted hover:decoration-accent"
                href="https://discord.com/users/901562525294927932"
                target="_blank"
                rel="noreferrer"
              >
                Discord
              </a>
            </li>
            <li>
              <a
                className="underline decoration-muted hover:decoration-accent"
                href="mailto:hello@breaddevv.cc"
              >
                Email
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
