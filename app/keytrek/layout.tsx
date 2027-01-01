import type { Metadata } from "next";

// Every KeyTrek page shows the app's own icon in the browser tab.
export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/icons/keytrek-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icons/keytrek.svg", type: "image/svg+xml" },
    ],
    apple: "/icons/keytrek-180.png",
  },
};

export default function KeyTrekLayout({ children }: { children: React.ReactNode }) {
  return children;
}
