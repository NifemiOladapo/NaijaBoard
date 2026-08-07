import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@mdxeditor/editor/style.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ClerkProvider } from "@/services/clerk/components/ClerkProvider";
import { Toaster } from "sonner";
import { UploadThingSSR } from "@/services/uploadthing/components/UploadThingSSR";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NaijaBoard",
  description:
    "FInd the latest jobs in Nigeria. NaijaBoard connects job seekers with top compoanies across tech,finance,healtcare and more. Apply today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <ClerkProvider>
          <TooltipProvider>
            {children}

            <Toaster />
            <UploadThingSSR />
          </TooltipProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
