import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fort Valley Rising | Agro-Tourism & Economic Opportunity",
  description:
    "Fort Valley Rising is a community-focused nonprofit initiative working to expand economic opportunity through agro-tourism and sustainable agriculture in partnership with Fort Valley State University.",
  keywords: [
    "Fort Valley",
    "agro-tourism",
    "sustainable agriculture",
    "FVSU",
    "Fort Valley State University",
    "circular economy",
    "agrovoltaics",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans bg-[#F2F2F2]">
        <Header />
        <AnnouncementBar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
