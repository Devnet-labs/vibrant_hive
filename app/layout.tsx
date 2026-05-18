import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "VibrantHive — AI-Powered Marketing for Regulated Brands",
  description:
    "VibrantHive empowers brand and marketing teams to create and launch content faster with built-in compliance, brand integrity, and AI precision.",
  metadataBase: new URL("https://www.vibranthive.com"),
  openGraph: {
    title: "VibrantHive",
    description:
      "From idea to launch — faster, safer, on-brand. AI-powered marketing for regulated industries.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="font-sans">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
