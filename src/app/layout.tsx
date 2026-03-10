import type { Metadata } from "next"; import { Inter } from "next/font/google"; import "./globals.css";
const inter = Inter({ subsets: ["latin"] });
export const metadata: Metadata = {
  title: { default: "Personal Finance Templates — Free & Premium Spreadsheets (2026)", template: "%s | Personal Finance Templates" },
  description: "Free and premium personal finance templates for 2026. Budget planners, debt trackers, investment spreadsheets, and savings goal templates — Excel and Google Sheets.",
  metadataBase: new URL("https://personalfinancetemplates.com"),
  openGraph: { siteName: "Personal Finance Templates", type: "website" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className={inter.className}>{children}</body></html>);
}
