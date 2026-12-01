import "./globals.css";

import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/SideBar";
import { SidebarProvider } from "@/components/context/SidebarContext";
import { Providers } from "@/components/provider/query";
import { Suspense } from "react";
import { AppToaster } from "@/components/lib/toaster/AppToaster";

const oswald = Fredoka({
  style: "normal",
  weight: "500",
});

export const metadata: Metadata = {
  title: "All-mart",
  description: "Marketplace website - All-mart",
  icons: {
    apple: "/icon.png",
    icon: "/icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${oswald.className} h-full antialiased select-none`}
    >
      <body className="min-h-full flex">
        <Providers>
          <SidebarProvider>
            <Suspense>
              <Navbar />
            </Suspense>
            <Suspense>
              <Sidebar />
            </Suspense>
            <main>
              {children}
              <AppToaster />
            </main>
          </SidebarProvider>
        </Providers>
      </body>
    </html>
  );
}
