import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/header";
import Footer from "./components/layout/footer";

const inter = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

const SITE_URL = "https://udayteja10.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Divya Udaya Teja (Uday Teja) | Full-Stack Software Engineer",
  description:
    "Portfolio of Divya Udaya Teja (Uday Teja), a Full-Stack Software Engineer in Hyderabad specializing in Java 21, Spring Boot, React, Next.js, REST APIs, MySQL, JWT, and Docker.",
  keywords: [
    "Divya Udaya Teja",
    "Uday Teja",
    "Udayteja10",
    "Full-Stack Software Engineer",
    "Java Developer",
    "Spring Boot Developer",
    "React Developer",
    "Next.js",
    "Hyderabad",
    "CampusNexus",
    "ClubIQ Bayern",
    "SubTrack AI",
  ],
  authors: [{ name: "Divya Udaya Teja", url: SITE_URL }],
  creator: "Divya Udaya Teja",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Divya Udaya Teja (Uday Teja) | Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer specializing in Java 21, Spring Boot, React, Next.js, REST APIs, MySQL, and Docker.",
    siteName: "Divya Udaya Teja Portfolio",
    images: [
      {
        url: "/portfolio_pfp.png",
        alt: "Divya Udaya Teja",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Divya Udaya Teja (Uday Teja) | Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer specializing in Java 21, Spring Boot, React, Next.js, REST APIs, MySQL, and Docker.",
    images: ["/portfolio_pfp.png"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Divya Udaya Teja",
  alternateName: "Uday Teja",
  url: SITE_URL,
  image: `${SITE_URL}/portfolio_pfp.png`,
  jobTitle: "Full-Stack Software Engineer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "MLR Institute of Technology",
  },
  sameAs: [
    "https://github.com/Udayteja10",
    "https://www.linkedin.com/in/udayteja1910/",
  ],
  knowsAbout: [
    "Java 21",
    "Spring Boot",
    "Spring Security",
    "React",
    "Next.js",
    "TypeScript",
    "REST APIs",
    "MySQL",
    "Docker",
    "JWT Authentication",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('typefolio-theme');
                  if (saved === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`${inter.className} transition-colors duration-300`}>
        <Header/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
