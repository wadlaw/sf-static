import "~/styles/globals.css";

import { type Metadata } from "next";
import { Geist, Noto_Sans, Bebas_Neue } from "next/font/google";
import { Navbar } from "~/components/sf/navbar";
import Footer from "~/components/sf/footer";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-heading",
});

const notoSans = Noto_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Standard Fire Limited",
  description: "Professional Fire Protection Solutions",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${notoSans.variable} ${bebasNeue.variable} flex justify-center bg-gray-400 font-sans`}
    >
      <body className="grid min-h-screen w-full max-w-7xl grid-rows-[auto_1fr_auto] bg-white">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
