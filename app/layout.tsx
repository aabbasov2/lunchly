import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fizuli — Grill-restoran Kehras",
  description: "Grill-restoran Kehras, peod meie saalides ja catering sinu ettevõttele.",
  metadataBase: new URL("https://fizuli.ee"),
  openGraph: {
    title: "Fizuli — Hea toit. Head hetked.",
    description: "Grill-restoran Kehras, peod meie saalides ja catering sinu ettevõttele.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#171916",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="et">
      <body>{children}</body>
    </html>
  );
}
