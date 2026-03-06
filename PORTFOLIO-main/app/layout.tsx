import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

export const metadata: Metadata = {
  title: "NS | PORTFOLIO",
  description:
    "Portfolio of Nallakukkala Supriya, a Full Stack Developer building scalable and user-focused web applications.",
  keywords: [
    "Nallakukkala Supriya",
    "Full Stack Developer",
    "UI UX",
    "Framer Motion",
    "Portfolio Website",
    "React",
    "Node.js",
  ],
  openGraph: {
    title: "Nallakukkala Supriya | Full Stack Developer",
    description: "Premium, motion-rich portfolio showcasing projects, skills, education, and contact details.",
    type: "website",
    siteName: "Supriya Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nallakukkala Supriya | Full Stack Developer",
    description: "Premium developer portfolio with projects, tech stack, and contact.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} overflow-x-hidden antialiased`}>
        {children}
      </body>
    </html>
  );
}
