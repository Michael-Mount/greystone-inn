import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Nav from "./components/layout/Header/Nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "The Greystone Inn | Luxury Hotel in Lake Toxaway, NC",
  description:
    "Stay at The Greystone Inn, a historic luxury hotel in Lake Toxaway, NC, offering elegant accommodations, lakeside dining, mountain views, weddings, and relaxing Blue Ridge getaways.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        <Nav />
        {children}
      </body>
    </html>
  );
}
