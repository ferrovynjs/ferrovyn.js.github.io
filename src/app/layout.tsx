import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "ferrovyn.js",
  description:
    "A powerful JavaScript library for interacting with the Ferrovyn API.",
  applicationName: "ferrovyn.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
