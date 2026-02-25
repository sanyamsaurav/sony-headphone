import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Or use Geist Sans if preferred
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
    title: "Sony WH-1000XM6 || Silence, Perfected",
    description: "Experience the next generation of noise cancelling.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body className={`${inter.variable} antialiased bg-background text-white selection:bg-primary selection:text-white`}>
                {children}
            </body>
        </html>
    );
}
