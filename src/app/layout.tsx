import { Backdrop } from "@/gl/Backdrop";
import { Shell } from "@/components/layout/Shell";
import font from "next/font/local";
import "@/styles/index.css";
import { Provider } from "@/components/layout/Provider";
import { siteOrigin, shareImages } from "@/lib/origin";
import { site } from "@/content/site";
const serif = font({
  src: [
    { path: "../fonts/Regular.ttf", style: "normal" },
    { path: "../fonts/Italic.ttf", style: "italic" },
  ],
  display: "swap",
  variable: "--serif",
});
const sans = font({
  src: "../fonts/geist-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--sans",
});
const mono = font({
  src: "../fonts/geist-mono-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--mono",
});
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};
export const metadata = {
  title: {
    default: site.name + " · " + site.role,
    template: "%s · " + site.name,
  },
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  description: site.pitch,
  alternates: siteOrigin ? { canonical: siteOrigin + "/" } : undefined,
  openGraph: {
    title: site.name + " · " + site.role,
    description: site.pitch,
    url: siteOrigin,
    type: "website",
    images: shareImages,
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.pitch,
    images: shareImages,
  },
  icons: {
    icon: ["/favicon.svg", "/icon-32.png", "/icon-16.png"],
    apple: "/icon-180.png",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={[serif.variable, sans.variable, mono.variable].join(" ")}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: site.name,
              jobTitle: site.role,
              url: siteOrigin,
              sameAs: Object.values(site.links),
              image: (siteOrigin || "") + "/prithviraj.webp",
              address: {
                "@type": "PostalAddress",
                addressLocality: site.city,
                addressCountry: "IN",
              },
            }),
          }}
        />
        <Provider>
          <Backdrop />
          <Shell>{children}</Shell>
        </Provider>
      </body>
    </html>
  );
}
