import type { ReactNode } from "react";

import { FillPattern } from "@/lib/dither";
import { ditherMaskStyle } from "@/lib/dither/pattern";

export type PreviewVariant =
  | "orbit"
  | "monitry"
  | "usercue"
  | "boostify"
  | "website";

export function DitherRule() {
  return (
    <div
      aria-hidden="true"
      className="h-0.75 w-full opacity-60"
      style={{
        ...ditherMaskStyle(0.45, { matrix: "bayer8" }),
        backgroundColor: "var(--ink)",
      }}
    />
  );
}

export function DitherMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className="mt-1 h-14 w-14 shrink-0"
    >
      <defs>
        <FillPattern
          id="about-mark"
          fill="gradient"
          color="--dither-ink"
          cell={3}
          matrix="bayer8"
          level={0.92}
          floor={0.06}
          ramp={{ edge: "bottom", at: 64, length: 58 }}
        />
      </defs>
      <circle cx="32" cy="32" r="30" fill="url(#about-mark)" />
      <circle cx="32" cy="32" r="10" fill="var(--paper)" />
      <circle cx="32" cy="32" r="3" fill="var(--ink)" />
    </svg>
  );
}

const MOTIFS: Record<PreviewVariant, ReactNode> = {
  orbit: (
    <g fill="none" stroke="var(--paper)" strokeWidth="6">
      <circle cx="64" cy="36" r="21" />
      <circle cx="64" cy="36" r="7" fill="var(--paper)" stroke="none" />
      <circle cx="95" cy="19" r="3" fill="var(--paper)" stroke="none" />
    </g>
  ),
  monitry: (
    <path
      d="M12 42h20l7-17 10 30 9-22 7 9h51"
      fill="none"
      stroke="var(--paper)"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  usercue: (
    <g fill="none" stroke="var(--paper)" strokeWidth="6">
      <path d="M26 18h76v30H58L44 60V48H26z" strokeLinejoin="round" />
    </g>
  ),
  boostify: (
    <path
      d="M64 15l29 29H77v15H51V44H35z"
      fill="var(--paper)"
      strokeLinejoin="round"
    />
  ),
  website: (
    <g fill="none" stroke="var(--paper)" strokeWidth="5">
      <rect x="20" y="17" width="88" height="40" rx="3" />
      <path d="M20 29h88" />
      <circle cx="27" cy="23" r="1.5" fill="var(--paper)" stroke="none" />
      <circle cx="33" cy="23" r="1.5" fill="var(--paper)" stroke="none" />
      <circle cx="39" cy="23" r="1.5" fill="var(--paper)" stroke="none" />
    </g>
  ),
};

export function ProjectPreview({ variant }: { variant: PreviewVariant }) {
  const id = `project-preview-${variant}`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 128 72"
      className="h-14.5 w-26"
    >
      <defs>
        <FillPattern
          id={id}
          fill="gradient"
          color="--dither-ink"
          cell={3}
          matrix="bayer8"
          level={0.92}
          floor={0.08}
          ramp={{ edge: "bottom", at: 72, length: 62 }}
        />
      </defs>
      <rect width="128" height="72" fill={`url(#${id})`} />
      {MOTIFS[variant]}
    </svg>
  );
}
