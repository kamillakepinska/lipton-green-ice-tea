import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Lipton Green Ice Tea – Orzeźwienie z naturą",
  description:
    "Odkryj wyjątkowy smak Lipton Green Ice Tea. Zielona herbata mrożona pełna antyoksydantów, naturalnego smaku i orzeźwienia.",
  keywords: ["Lipton", "Green Ice Tea", "herbata zielona", "mrożona herbata", "napój"],
  openGraph: {
    title: "Lipton Green Ice Tea",
    description: "Orzeźwienie z naturą w każdym łyku",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
