import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lettre d'augmentation",
  description: "Modèle de lettre pour demander une augmentation de salaire"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
