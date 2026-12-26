import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://flortactech.com/";
const title = "Edison Flores | Desarrollo web en Macas, Ecuador | FlorTaTech";
const description = "Portafolio de Edison Flores, ingeniero en TI en Macas, Ecuador. Proyectos de desarrollo web, mapas interactivos, aplicaciones y visualización de datos.";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}#website`,
      name: "FlorTaTech",
      alternateName: "Portafolio de Edison Flores",
      url: siteUrl,
      inLanguage: "es-EC",
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}#profile`,
      url: siteUrl,
      name: title,
      description,
      isPartOf: { "@id": `${siteUrl}#website` },
      mainEntity: {
        "@type": "Person",
        "@id": `${siteUrl}#edison-flores`,
        name: "Edison Flores",
        url: siteUrl,
        jobTitle: "Ingeniero en Tecnologías de la Información",
        description,
        sameAs: [
          "https://github.com/EdisonFlores",
          "https://www.linkedin.com/in/edison-flores-8a7b61268/",
          "https://www.instagram.com/3d150n_f10r35/",
        ],
        knowsAbout: ["Desarrollo web", "Visualización de datos", "Cartografía interactiva", "Soporte técnico"],
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.CF_PAGES === "1" ? "https://flortactech.com" : "https://edisonflores.vercel.app")),
  title,
  description,
  keywords: [
    "Edison Flores",
    "Ingeniero TI",
    "desarrollo web",
    "soporte técnico",
    "Morona Santiago",
    "Ecuador",
  ],
  authors: [{ name: "Edison Flores" }],
  alternates: {
    canonical: siteUrl,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  verification: {
    google: "WX_Q8WmJPBwpoLSF3mRrtiiQ0_Vpd_JfVrfmjyG2Rqs",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "FlorTaTech",
    type: "website",
    locale: "es_EC",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Portafolio de Edison Flores" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-EC">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
