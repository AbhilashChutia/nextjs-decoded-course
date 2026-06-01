import { ReactNode } from "react";
import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <head>
                <title>NextJs Decoded</title>
            </head>
            <body className="p-2">
                <header className="p-2 bg-gray-700">
                    Navbar
                    <nav className="flex gap-6">
                        <Link href="/">Home</Link>
                        <Link href="/about">About</Link>
                        <Link href="/contact">Contact</Link>
                        <Link href="/dashboard">Dashboard</Link>
                        <Link href="/blog">Blog</Link>
                        <Link href="/products">Products</Link>
                    </nav>
                </header>
                {children}
                <footer className="p-2 bg-gray-700">Footer</footer>
            </body>
        </html>
    );
}
