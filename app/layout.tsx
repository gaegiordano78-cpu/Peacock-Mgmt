import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Peacock Mgmt",
  description: "Peacock Models Management",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Peacock",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="theme-color" content="#FFFFFF" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Peacock" />
        <style>{`
          html, body { margin: 0; padding: 0; background: #FFFFFF; }
          #splash-loader {
            position: fixed; inset: 0; background: #0B0B0B;
            z-index: 9999;
            transition: opacity 0.5s ease;
          }
          #splash-loader .pk-light {
            position: absolute; inset: 0; background: #FFFFFF;
            display: flex; align-items: center; justify-content: center;
            clip-path: circle(150vmax at 50% 50%);
            animation: pkScout 2.2s cubic-bezier(0.6, 0, 0.3, 1) forwards;
          }
          #splash-loader img {
            width: 65%;
            object-fit: contain;
            margin-left: 8px;
          }
          #splash-loader.hidden { opacity: 0; pointer-events: none; }
          @keyframes pkScout {
            0% { clip-path: circle(0vmin at 28% 46%); }
            8% { clip-path: circle(11vmin at 28% 46%); }
            26% { clip-path: circle(11vmin at 72% 44%); }
            44% { clip-path: circle(11vmin at 58% 55%); }
            60% { clip-path: circle(11vmin at 36% 52%); }
            92%, 100% { clip-path: circle(150vmax at 50% 50%); }
          }
          @media (prefers-reduced-motion: reduce) {
            #splash-loader .pk-light { animation: none; }
          }
        `}</style>
      </head>
      <body style={{ margin: 0, padding: 0, background: "#FFFFFF" }}>
        <div id="splash-loader">
          <div className="pk-light">
            <img src="/logo-peacock.png" alt="Peacock" />
          </div>
        </div>
        <script dangerouslySetInnerHTML={{ __html: `
          window.__peacockAuthReturn = /(?:^|[?&#])(?:access_token|refresh_token|token_hash|code|error|error_code|error_description|type)=/.test(window.location.search + window.location.hash) || window.location.pathname.startsWith("/auth/");
          window.__peacockPasswordLink = /(?:^|[&#])type=(?:invite|recovery)(?:&|$)/.test(window.location.hash);
          window.__hideSplash = function() {
            var el = document.getElementById('splash-loader');
            if (el) {
              el.classList.add('hidden');
              setTimeout(function() { if (el) el.remove(); }, 500);
            }
          };
        `}} />

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18059680840"
          strategy="afterInteractive"
        />
        <Script id="google-ads" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            if (!window.__peacockAuthReturn) gtag('config', 'AW-18059680840');
          `}
        </Script>

        {children}
      </body>
    </html>
  );
}
