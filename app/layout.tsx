import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/header/Header";
import Footer from "./components/footer/footer";
import Intro from "./Intro";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Grill House Batumi",
  description:
    "Grill House Batumi is a restaurant that offers a variety of delicious grilled dishes, including meats and vegetables. Our menu features traditional Georgian flavors as well as international cuisine, all prepared with the freshest ingredients. Enjoy a cozy atmosphere and exceptional service at Grill House Batumi.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Intro />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
