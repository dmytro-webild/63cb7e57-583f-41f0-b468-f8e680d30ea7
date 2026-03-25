import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Raleway } from "next/font/google";



export const metadata: Metadata = {
  title: 'AERRATRIC TECHNOLOGY INC | Custom Software & AI Solutions',
  description: 'AERRATRIC TECHNOLOGY INC builds smarter digital systems for modern businesses. Specializing in custom software, AI, web, mobile, and cloud solutions. Get a free consultation.',
  keywords: ["AERRATRIC TECHNOLOGY INC, custom software, AI solutions, web development, mobile apps, cloud solutions, digital transformation, software engineering, UI/UX design, product strategy, tech company"],
  openGraph: {
    "title": "AERRATRIC TECHNOLOGY INC | Custom Software & AI Solutions",
    "description": "AERRATRIC TECHNOLOGY INC builds smarter digital systems for modern businesses. Specializing in custom software, AI, web, mobile, and cloud solutions. Get a free consultation.",
    "url": "/",
    "siteName": "AERRATRIC TECHNOLOGY INC",
    "images": [
      {
        "url": "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/a-sleek-modern-software-dashboard-interf-1774449397118-b4e4b82e.png",
        "alt": "Modern software dashboard interface"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "AERRATRIC TECHNOLOGY INC | Custom Software & AI Solutions",
    "description": "AERRATRIC TECHNOLOGY INC builds smarter digital systems for modern businesses. Specializing in custom software, AI, web, mobile, and cloud solutions. Get a free consultation.",
    "images": [
      "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BRQDoIB9NyK61wKPrMx774LuGA/a-sleek-modern-software-dashboard-interf-1774449397118-b4e4b82e.png"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${raleway.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
