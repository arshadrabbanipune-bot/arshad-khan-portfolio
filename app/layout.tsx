import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "./enhancer.css";
import "./ridgeline.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.arshad-khan.com"),
  title: {
    default: "Arshad Khan | Designer & Product Builder",
    template: "%s | Arshad Khan",
  },
  description:
    "Industrial designer and product builder creating human-centered digital products, AI experiences, and memorable offline games.",
  openGraph: {
    title: "Arshad Khan | Designer & Product Builder",
    description:
      "Human-centered products by Arshad Khan: Imposter Arcade, KeyTrek, Northstar and Enhancer.io — a local image and PDF workspace.",
    images: [{ url: "/og.png", width: 1536, height: 1024 }],
    type: "website",
  },
  // The AK mark from the header. The KeyTrek pages show the KeyTrek icon instead (app/keytrek/layout.tsx).
  icons: {
    icon: [
      { url: "/icons/arshad-khan-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icons/arshad-khan.svg", type: "image/svg+xml" },
    ],
    apple: "/icons/arshad-khan-180.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07080d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
