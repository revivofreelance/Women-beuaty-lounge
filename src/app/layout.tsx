import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lumiere-salon.example.com"),
  title: {
    default: "Lumière Beauty Lounge — Premier Women's Salon & Spa",
    template: "%s | Lumière Beauty Lounge",
  },
  description:
    "Lumière Beauty Lounge is a modern women's salon offering expert hair, skin, makeup, bridal, spa and nail services. Book your appointment with our certified stylists today.",
  keywords: [
    "women's salon",
    "hair salon",
    "bridal makeup",
    "spa",
    "facial",
    "hair coloring",
    "manicure",
    "salon near me",
    "beauty lounge",
    "Lumière salon",
  ],
  authors: [{ name: "Lumière Beauty Lounge" }],
  openGraph: {
    title: "Lumière Beauty Lounge — Premier Women's Salon & Spa",
    description:
      "Expert hair, skin, makeup, bridal, spa & nail services by certified stylists. Book your appointment today.",
    siteName: "Lumière Beauty Lounge",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumière Beauty Lounge — Premier Women's Salon & Spa",
    description:
      "Expert hair, skin, makeup, bridal, spa & nail services by certified stylists.",
  },
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
