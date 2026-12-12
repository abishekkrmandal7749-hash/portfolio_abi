import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: " | Software & Full-Stack Developer",

  description:
    "Software and full-stack application developer building web and mobile applications using Python, Django, Flutter and modern technologies.",

  keywords: [
    "Software Developer",
    "Full Stack Developer",
    "Flutter Developer",
    "Python Developer",
    "Django Developer",
    "Web Developer Nepal",
    "Software Developer Dubai",
  ],

  authors: [
    {
      name: "Abishek Kumar Mandal",
    },
  ],

  openGraph: {
    title: "Abishek Kumar Mandal | Software Developer",
    description:
      "Building practical web and mobile applications and digital solutions.",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
