import type { Metadata } from "next";
import "./globals.css";

import TopBar from "../componenets/TopBar";
import Navbar from "../componenets/Navbar";
import Header from "../componenets/Header";
import HeroSection from "../componenets/HeroSection"
import Footer from "../componenets/Footer";

export const metadata: Metadata = {
  title: "My Company",
  description: "Company Website",
};
 
export default function RootLayout({
  children, 
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <TopBar />
          <Navbar />
          <HeroSection />
           {children}
        <Footer />
        
      </body>
    </html>
  );
}