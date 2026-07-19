import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";


export const metadata: Metadata = {
  title: "SignSpeak - AI Sign Language Translator",
  description: "Break communication barriers with real-time AI sign language translation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${GeistSans.className} font-sans antialiased text-[#111111] bg-white`}>
        <div className="min-h-screen flex flex-col">

          
          <div className="flex-1">{children}</div>

        </div>
      </body>
    </html>
  );
}