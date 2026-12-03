import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Geist, Geist_Mono, Oswald, Playball, Poppins } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const oswald = Oswald({
  variable: "--font-team",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const playfair = Playball({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

const poppins = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to your live domain so social previews resolve.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Nathaniel | Design & Development",
    template: "%s | Nathaniel",
  },
  description:
    "A team of designers and developers bringing thoughtful digital experiences to life.",
  openGraph: {
    title: "Nathaniel | Design & Development",
    description:
      "A team of designers and developers bringing thoughtful digital experiences to life.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nathaniel | Design & Development",
    description:
      "A team of designers and developers bringing thoughtful digital experiences to life.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0b0c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${bebas.variable} ${oswald.variable} ${playfair.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
