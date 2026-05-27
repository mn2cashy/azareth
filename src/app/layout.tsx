import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Azareth — Coming Soon",
  description: "Something extraordinary is on the horizon. Be the first to know.",
  openGraph: {
    title: "Azareth — Coming Soon",
    description: "Something extraordinary is on the horizon. Be the first to know.",
    siteName: "Azareth",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-foreground antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}