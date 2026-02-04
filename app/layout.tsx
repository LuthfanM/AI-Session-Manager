import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { Providers } from "@/libs/QueryClient";
import ThemesToggle from "@/themes/ThemesToggle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Session Manager",
  description:
    "Connects people through shared commonalities and meaningful interactions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Providers>
            <header className="appHeader">
              <div className="brand">AI Session Manager</div>
              <div className="headerRight">
                <ThemesToggle />
              </div>
            </header>

            <main className="container">{children}</main>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
