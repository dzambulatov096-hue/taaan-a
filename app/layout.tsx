import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TAAAN.A | Женская одежда",
  description: "Открой свою коллекцию женской одежды TAAAN.A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}