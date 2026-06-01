import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "VibrantHive — One Coordinated Marketing System for Growing Businesses",
  description:
    "VibrantHive helps growing businesses turn scattered marketing into coordinated growth — with clear strategy, connected execution, and measurable performance.",
  metadataBase: new URL("https://www.vibranthive.com"),
  openGraph: {
    title: "VibrantHive",
    description:
      "Marketing is a blur. We make it buzz. One team that brings structure, execution, and accountability to your whole marketing engine.",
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
