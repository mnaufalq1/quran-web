import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/provider/theme-provider";
import { Geist, Geist_Mono } from "next/font/google";
import { cn } from "@/lib/utils";
import { AppLayout } from "@/components/layout/app-layout";
import { arabicFontVariables } from "@/lib/fonts";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});
const geistSans = Geist({subsets:['latin'],variable:'--font-sans'});
const geistMono = Geist_Mono({subsets:['latin'],variable:'--font-mono'});

export const metadata: Metadata = {
  title: {
    default: "QuranWeb",
    template: "%s | QuranWeb",
  },
  description:
    "Al-Qur'an digital dan pendamping ibadah harian dengan pengalaman membaca layaknya mushaf fisik.",
  applicationName: "QuranWeb",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <body className={`${geistSans.variable} ${geistMono.variable} ${arabicFontVariables} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AppLayout>
          {children}
          </AppLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}
