import { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";
import { Inter } from "next/font/google";
import { Metadata } from "next";

const inter = Inter({
    subsets: ["latin"],
    weight: ["400", "700"],
    display: "swap",
});

export const metadata: Metadata = {
    title: {
        default: "Decodes",
        template: "%s | Decodes",
    },
    description: "Learn NextJs Full Stack Web Development",
    openGraph: {
        siteName: "Decodes",
    },
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <head>
                <title>NextJs Decoded</title>
            </head>
            <body className={`${inter.className} p-2`}>
                <header className="p-2 bg-gray-700">
                    Navbar
                    <nav className="flex gap-6 text-white">
                        <Link href="/">Home</Link>
                        <Link href="/about">About</Link>
                        <Link href="/contact">Contact</Link>
                        <Link href="/dashboard">Dashboard</Link>
                        <Link href="/blog">Blog</Link>
                        <Link href="/products">Products</Link>
                        <Link href="/server-client-demo">Server-Client</Link>
                        <Link href="/posts">Posts</Link>
                    </nav>
                </header>
                {children}
                <footer className="p-2 bg-gray-700">Footer</footer>
            </body>
        </html>
    );
}
