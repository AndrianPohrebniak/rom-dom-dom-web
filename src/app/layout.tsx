import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ROMDOMDOM — автошкола категорії B у Львові",
  description:
    "Автошкола ROMDOMDOM у Львові: теорія онлайн або на Сихівській 20, практика 40 годин, власний додаток iOS / Android / Web. Авто приїздить до тебе.",
  icons: {
    icon: "/brand/favicon-32.png",
    apple: "/brand/favicon-256.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
