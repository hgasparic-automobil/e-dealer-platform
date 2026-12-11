import "./style.css";

export const metadata = {
  title: "E-Dealer Platform",
  description: "Peugeot & Citroën E-Dealer CMS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}