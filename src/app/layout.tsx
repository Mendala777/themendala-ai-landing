import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "../../site/config";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: "%s | theMendala"
  },
  description: siteConfig.description,
  applicationName: "theMendala AI",
  keywords: [
    "szkolenia AI dla urzędów",
    "AI w administracji publicznej",
    "ChatGPT w urzędzie",
    "warsztaty AI dla samorządów",
    "Michał Mendala",
    "theMendala",
    "AI dla JST",
    "wdrażanie AI w urzędach"
  ],
  alternates: {
    canonical: siteConfig.pageUrl
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: siteConfig.pageUrl,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Szkolenia AI dla urzędów - theMendala"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage]
  },
  robots: {
    index: true,
    follow: true
  },
  category: "business"
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  founder: "Michał Mendala",
  email: siteConfig.email,
  sameAs: [siteConfig.linkedin],
  description:
    "Szkolenia i doradztwo z zakresu AI dla urzędów, administracji i organizacji."
};

const webpageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: siteConfig.title,
  url: siteConfig.pageUrl,
  description: siteConfig.description,
  inLanguage: "pl-PL",
  isPartOf: {
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url
  },
  about: {
    "@type": "Service",
    name: "Szkolenia AI dla urzędów"
  }
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Czy szkolenie jest przeznaczone dla osób nietechnicznych?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Tak. Szkolenie zostało zaprojektowane z myślą o pracownikach urzędów i kadrze kierowniczej, również bez zaplecza technicznego."
      }
    },
    {
      "@type": "Question",
      name: "Czy podczas szkolenia omawiane są kwestie bezpieczeństwa?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Tak. Jednym z kluczowych elementów szkolenia są zasady bezpiecznego i odpowiedzialnego korzystania z narzędzi AI w pracy urzędu."
      }
    },
    {
      "@type": "Question",
      name: "Czy program może być dopasowany do konkretnego urzędu?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Tak. Zakres warsztatów może zostać dopasowany do potrzeb konkretnego urzędu, działów oraz poziomu zaawansowania uczestników."
      }
    },
    {
      "@type": "Question",
      name: "Czy można zacząć od pilotażowego szkolenia?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Tak. Pilotażowe szkolenie to dobra forma wejścia w temat i sprawdzenia potrzeb zespołu przed dalszymi działaniami."
      }
    }
  ]
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <body className={`${inter.variable} ${manrope.variable} antialiased`}>
        <a href="#main-content" className="skip-link">
          Przejdź do treści
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {children}
      </body>
    </html>
  );
}