import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const themeScript = `(function(){try{var stored=localStorage.getItem("theme");var dark=stored?stored==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",dark);}catch(error){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://tiagodevs.net"),
  title: {
    default: "Tiago Santos — Full-stack developer",
    template: "%s — tiagodevs",
  },
  description:
    "Tiago Santos is a full-stack developer building clear, considered products from Portugal. Polished interfaces, solid APIs, and reliable deployments.",
  applicationName: "tiagodevs",
  authors: [{ name: "Tiago Santos", url: "https://github.com/tiagoodevs" }],
  creator: "Tiago Santos",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: "tiagodevs",
    title: "Tiago Santos — Full-stack developer",
    description:
      "Full-stack developer building clear, considered products from Portugal.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tiago Santos — Full-stack developer",
    description:
      "Full-stack developer building clear, considered products from Portugal.",
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f2ed" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0f12" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full bg-paper text-ink">{children}</body>
    </html>
  );
}
