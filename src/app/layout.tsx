import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: " Icognito | Random video and voice Chat with rendom people",
  description: "Random video and voice Chat with rendom people",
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
