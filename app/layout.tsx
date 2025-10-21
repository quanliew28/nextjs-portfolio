import type { Metadata } from "next";
import { Geist, Geist_Mono, Lusitana } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const lusitanaRegular = Lusitana({
  weight: "400",
  style: "normal",
})

const lusitanaBold = Lusitana({
  weight: "700",
  style: "normal",
})


export const metadata: Metadata = {
  title: "Dr Darren Liew's Portfolio",
  description: "A portfolio website built with Next.js and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${lusitanaRegular.className} ${geistMono.variable} antialiased`}
      >
        
        {children}
      </body>
    </html>
  );
}
