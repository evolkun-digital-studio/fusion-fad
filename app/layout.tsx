import type { Metadata, Viewport } from "next";
import { Google_Sans_Flex } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { TransitionProvider } from "@/components/Transition";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import BoardProvider from "@/components/board/BoardProvider";

const sans = Google_Sans_Flex({
  subsets: ["latin"],
  axes: ["opsz", "slnt", "wdth"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "FusionFad — The doctor for clothing brands", template: "%s — FusionFad" },
  description:
    "A studio for fashion brands in the UK, Europe and the US: Shopify, Wix, WordPress and custom stores, SEO, AEO and GEO, performance marketing, brand building and sales.",
  openGraph: { title: "FusionFad", description: "The doctor for clothing brands.", type: "website" },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={sans.variable}>
      <body>
        <SmoothScroll>
          <TransitionProvider>
            <BoardProvider>
              <Header />
              <main>{children}</main>
              <Footer />
              <Cursor />
            </BoardProvider>
          </TransitionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
