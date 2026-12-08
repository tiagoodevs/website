import type { PreviewVariant } from "@/components/dither";

export interface Project {
  name: string;
  description: string;
  stack: readonly string[];
  year: string;
  href: string;
  variant: PreviewVariant;
}

export const projects: readonly Project[] = [
  {
    name: "Orbit",
    description: "The operating system for community teams.",
    stack: ["React", "Next.js", "Tailwind CSS", "Supabase"],
    year: "2025",
    href: "https://github.com/planetaryorbit/orbit",
    variant: "orbit",
  },
  {
    name: "Monitry",
    description: "Know the moment something breaks.",
    stack: ["React", "Next.js", "Tailwind CSS", "Postgres"],
    year: "2026",
    href: "https://monitry.net",
    variant: "monitry",
  },
  {
    name: "Usercue",
    description: "Feedback, finally in one place.",
    stack: ["React", "Next.js", "Tailwind CSS", "Postgres"],
    year: "2026",
    href: "https://github.com/Paddlewheel-inc/usercue",
    variant: "usercue",
  },
  {
    name: "Boostify",
    description: "Server boosts without the busywork.",
    stack: ["Postgres", "Prisma", "discord.js"],
    year: "2026",
    href: "https://github.com/teamboostify/boostify",
    variant: "boostify",
  },
  {
    name: "This Website",
    description:
      "A personal portfolio built to get out of the way and let the work speak.",
    stack: ["React", "Next.js", "Tailwind CSS"],
    year: "2026",
    href: "https://github.com/tiagoodevs/website",
    variant: "website",
  },
];

export interface Role {
  title: string;
  company: string;
  href: string;
  dates: string;
  description: string;
}

export const roles: readonly Role[] = [
  {
    title: "Chief Operating Officer",
    company: "Paddlewheel Inc.",
    href: "https://paddlewheel.org",
    dates: "Since Jul 2026",
    description:
      "Day-to-day operations, teams, projects, and company-wide decisions. Still contributes to development and infrastructure when it counts.",
  },
  {
    title: "Independent Contractor",
    company: "Sleepy Lab Innovations Inc.",
    href: "https://sleepylab.ca",
    dates: "Since Dec 2026",
    description:
      "Builds and ships products across the stack, working directly with Sleepy Lab Innovations's executives.",
  },
  {
    title: "Director",
    company: "Monitry Ltd.",
    href: "https://monitry.net",
    dates: "Since May 2026",
    description:
      "Operations, team, product, and organisational decisions across the platform.",
  },
];
