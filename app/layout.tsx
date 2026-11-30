import type { Metadata, Viewport } from "next";
import { Google_Sans_Flex } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { TransitionProvider } from "@/components/Transition";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";

const sans = Google_Sans_Flex({
  subsets: ["latin"],
  axes: ["opsz", "slnt", "wdth"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "FusionFad — The fashion journal", template: "%s — FusionFad" },
  description: "FusionFad is a slow fashion magazine about cut, cloth, craft and the people who wear them well.",
  openGraph: { title: "FusionFad", description: "The fashion journal.", type: "website" },
};

export const viewport: Viewport = { themeColor: "#f3f1ec", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <SmoothScroll>
          <TransitionProvider>
            <Header />
            <main>{children}</main>
            <Footer />
            <Cursor />
          </TransitionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
