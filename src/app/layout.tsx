import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { AuthProvider } from "@/context/AuthContext";
import { Header } from "@/components/Header";
import { SiteDirectoryNav } from "@/components/SiteDirectoryNav";
import { Footer } from "@/components/Footer";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Fortnite Chest Tracker — Free Online Chest Counter",
    template: "%s | TrackChest",
  },
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
  other: {
    "google-adsense-account": "ca-pub-3924907645674919",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  authors: [{ name: "TrackChest Studio", url: siteConfig.url }],
  creator: "TrackChest Studio",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: "Fortnite Chest Tracker — Free Online Chest Counter",
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Fortnite Chest Tracker — TrackChest",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fortnite Chest Tracker — Free Online Chest Counter",
    description: siteConfig.description,
    creator: "@trackchest",
    images: [`${siteConfig.url}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hasValidGA =
    siteConfig.gaMeasurementId &&
    siteConfig.gaMeasurementId.startsWith("G-") &&
    siteConfig.gaMeasurementId !== "G-XXXXXXXXXX";

  return (
    <html lang="en" className="scroll-smooth dark">
      <head>
        {/* Google Fonts: Inter (Body) + Chakra Petch (Logo Only) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />

        {/* Google AdSense (ca-pub-3924907645674919) */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3924907645674919"
          crossOrigin="anonymous"
        />

        {/* Google Analytics & Tag Manager (GTM-THLFJFWJ) */}
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-THLFJFWJ"
          strategy="afterInteractive"
        />
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>

        {/* Google Analytics 4 (环境变量备用) */}
        {hasValidGA && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${siteConfig.gaMeasurementId}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}

        {/* Umami 自建流量统计（2KB 极轻量、免 Cookie、抗拦截） */}
        {process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID && (
          <Script
            src={`${process.env.NEXT_PUBLIC_UMAMI_HOST_URL || "https://umami-pied-six.vercel.app"}/script.js`}
            data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
            strategy="afterInteractive"
          />
        )}

        {/* PVUV.ai 流量统计与 Milestones 转化埋点 */}
        <link rel="preconnect" href="https://www.pvuv.ai" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://in.pvuv.ai" />
        <Script
          id="pvuv-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.pvuv=window.pvuv||function(){(window.pvuv.q=window.pvuv.q||[]).push(arguments)}`,
          }}
        />
        <Script
          src="https://www.pvuv.ai/f.js"
          data-site={process.env.NEXT_PUBLIC_PVUV_SITE_ID || "ptg9njdN"}
          data-api="https://in.pvuv.ai"
          strategy="afterInteractive"
        />
        <Script
          id="pvuv-milestones"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){if(window.__pvuvMs)return;window.__pvuvMs=1;var track=function(n,p){if(typeof window.pvuv==='function')window.pvuv('event',n,p);};document.addEventListener('click',function(e){var el=e.target&&e.target.closest?e.target.closest('a,button'):null;if(!el)return;var tag=el.tagName,href=el.getAttribute('href')||'',txt=(el.innerText||'').trim().slice(0,50).toLowerCase(),page=location.pathname;if(tag==='A'&&/^https?:\\/\\//i.test(href)&&href.indexOf(location.hostname)===-1){track('outbound_click',{target:href,page:page});return;}if(/pricing|upgrade|checkout|subscribe|pro\\b/i.test(href+' '+txt)){track('checkout_intent',{label:txt,page:page});return;}if(/sign\\s*in|log\\s*in|google/i.test(txt)){track('auth_intent',{label:txt,page:page});return;}if(tag==='BUTTON'&&/\\+|add|track|chest|reset|export|calculate|save/i.test(txt)){track('tracker_interact',{label:txt,page:page});}},{passive:true});document.addEventListener('submit',function(){track('form_submit',{page:location.pathname});},{passive:true});var s75=0;window.addEventListener('scroll',function(){if(s75)return;var h=document.documentElement;if((window.scrollY+window.innerHeight)/Math.max(h.scrollHeight,1)>=0.75){s75=1;track('scroll_75',{page:location.pathname});}},{passive:true});})();`,
          }}
        />
      </head>
      <body className="antialiased bg-[#121212] text-white selection:bg-[#ffc93c] selection:text-black flex flex-col min-h-screen">
        <AuthProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <SiteDirectoryNav />
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
