import "./globals.css";
import { Poppins, Inter } from "next/font/google";
import { Metadata } from "next";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Rony Multimarcas",
  description:
    "Rony Multimarcas - perfumes, cosméticos e moda íntima das melhores marcas.",
  keywords: [
    "cosméticos",
    "perfumaria",
    "multimarcas",
    "Natura",
    "Boticário",
  ],
  openGraph: {
    title: "Rony Multimarcas",
    description: "Beleza e qualidade em um só lugar",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body className={`${poppins.variable} ${inter.variable} bg-light text-primary`}>
        {children}
      </body>
    </html>
  );
}