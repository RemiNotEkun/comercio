
import type { Metadata } from "next";
import "./globals.css";
import WelcomeIntro from "@/components/WelcomeIntro";

export const metadata: Metadata = {
  title: "Comercio International Limited",
  description:
    "Water tanks, fire pumps and integrated safety systems engineered for excellence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <WelcomeIntro />
        {children}
      </body>
    </html>
  );
}
