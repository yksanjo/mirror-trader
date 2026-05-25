import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mirror Trader — pump.fun trader track records",
  description:
    "Every pump.fun trader gets a public on-chain track record. Every call gets an AI thesis. The Mirror family, narrowed to traders.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
