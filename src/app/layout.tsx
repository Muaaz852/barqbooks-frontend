import "./globals.scss";
import "@mantine/notifications/styles.css";
import "@mantine/charts/styles.css";
import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import AppProviders from "@/components/providers/AppProviders";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: "BarqBooks",
  description: "Finance Management",
};

export const dynamic = "force-dynamic";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className={`tw-font-manrope antialiased`}>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
