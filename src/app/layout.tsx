import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from 'next/link';
import NavBar from "./Components/NavBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Project Tracker",
  description: "Software development project tracker.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased h-screen`}
      >
        <div className="flex flex-col h-[100%]">
          <header className="h-[8%] p-5 bg-[#1E1E1E] text-[#E0E0E0]">
            <p>Project Tracker</p>
          </header>
          <div className="flex flex-row columns-2 h-[92%]">
            <nav className="bg-[#1E1E1E] text-white w-[20%] p-5 flex justify-center ">
              <NavBar />
            </nav>
            <section className="bg-[#121212] w-[100%] text-[#E0E0E0] p-5">
              {children}
            </section>
          </div>
        </div>
      </body>
    </html>
  );
}
