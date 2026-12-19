import "./globals.css";
import "./styles/layout.css";
import "./styles/components.css";
import "./styles/sections.css";

export const metadata = {
  title: {
    default:
      "Digital Marketing & Advertising Agency in Global | Mindframe Global",
    template: "%s | Mindframe Global",
  },
  description:
    "Leading digital marketing & advertising agency in Global offering web development, mobile app development, branding, SEO, and media buying. Grow your business with Mindframe.",
  keywords:
    "digital marketing agency, advertising agency Global, web development, mobile app development, branding services, media buying, SEO company",
  authors: [{ name: "Mindframe Global" }],
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "https://mindframeglobal.com",
  ),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Mindframe Global",
    title: "Mindframe Global - Digital Marketing & Advertising Agency",
    description:
      "Leading digital marketing & advertising agency in Global offering web development, mobile app development, branding, and media buying services.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@mindframeglobal",
    creator: "@mindframeglobal",
  },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
  icons: {
    icon: "/assets/favicon.png",
    apple: "/assets/favicon.png",
  },
  other: {
    "theme-color": "#c9a84c",
    language: "English",
    "revisit-after": "7 days",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
