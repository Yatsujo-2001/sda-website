import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "sDA | State Design Associates",
  description: "Tokyo interior design studio. 空間の状態を、やわらかく設計する。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
