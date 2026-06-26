import "./globals.css";

import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { Toaster } from "sonner";

import { AuthProvider } from "../providers/auth-provider";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CRM App",
  description: "Intrix-style CRM system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`
          ${inter.className}
          bg-slate-100
        `}
      >
        <AuthProvider>

          {children}

          <Toaster
            position="top-right"
            richColors
            closeButton
            expand
          />

        </AuthProvider>
      </body>
    </html>
  );
}