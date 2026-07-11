import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = {
  title: "ECE Interview Mentor",
  description: "Practical interview preparation for ECE students"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
        <Navigation />
        <div className="mx-auto flex max-w-7xl justify-end px-4 py-3 sm:px-6">
          <ThemeToggle />
        </div>
        {children}
      </body>
    </html>
  );
}
