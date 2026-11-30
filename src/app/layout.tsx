
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Northbridge Solutions | Business & Technology Consulting",
  description:
    "We help businesses simplify operations, embrace technology, and grow with confidence through professional digital solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
