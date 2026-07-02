import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ប្រព័ន្ធគ្រប់គ្រងសិស្ស",
  description: "សាងសង់ឡើងដោយ Next.js និង Tailwind CSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="km">
      <body className="bg-gray-100 min-h-screen text-gray-900">
        <nav className="bg-blue-600 text-white shadow-md">
          <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold">Student Management</h1>
            <div className="space-x-4">
              <a href="/" className="hover:underline">ទំព័រដើម</a>
              <a href="/students" className="hover:underline">បញ្ជីសិស្ស</a>
            </div>
          </div>
        </nav>
        <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}