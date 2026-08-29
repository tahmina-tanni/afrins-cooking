import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Afrin's Cooking — Homemade Culinary Stories by Tahmina Tanni",
  description:
    "Explore authentic homemade recipes, regional delicacies, and artisan cooking techniques by Tahmina Tanni and a passionate food community.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${jakarta.variable} ${playfair.variable} scroll-smooth`}>
      <body
        className="min-h-full flex flex-col bg-[#F8FAFC] text-slate-900 font-sans antialiased selection:bg-brand-500 selection:text-white relative"
      >
        <div className="fixed inset-0 pointer-events-none radial-emerald-glow opacity-60 z-0" />
        <div className="relative z-10 flex flex-col min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
