import type { Metadata } from "next";
import "../globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Script from "next/script";
import { GA_ID } from "@/lib/ga";

export const metadata: Metadata = {
  title: "PlayLoop — Mini Games Portal",
  description: "Play casual web games. Quick, fun, and free.",
  openGraph: {
    title: "PlayLoop — Mini Games Portal",
    description: "Play casual web games. Quick, fun, and free.",
    images: ["/og.jpg"],
  },
  metadataBase: new URL("https://playloop.example") // TODO: replace with real domain
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className="container">
          <SiteHeader />
          <main className="py-6 min-h-[70vh]">{children}</main>
          <SiteFooter />
        </div>
        {GA_ID && (
          <>
            <Script
              id="ga"
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);} 
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
