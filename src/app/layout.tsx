import Link from "next/link"
import Navigation from "@/components/Navigation";
import "./globals.css"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="max-w-5xl mx-auto p-6">
          <header className="border-b pb-4 mb-6">
            <h1 className="text-4xl font-bold">
              Invoice App
            </h1>
            <Navigation />
          </header>
          <main>
            {children}
        </main>
        </div>
      </body>
    </html>
  );
}