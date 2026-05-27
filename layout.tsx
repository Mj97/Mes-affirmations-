import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mes Affirmations 🌸",
  description: "Affirmations positives générées par l'IA pour ton bien-être quotidien",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
