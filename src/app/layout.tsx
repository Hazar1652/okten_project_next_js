import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";



const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Serivia App",
    description: "Movies app built with Next.js",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <body className={inter.className}>
        <div className="app-layout">


            <main className="main">


                <section className="main-content">
                    {children}
                </section>
            </main>

        </div>
        </body>
        </html>
    );
}