import "./globals.css";

export const metadata = {
  title: "My Blog App",
  description: "A simple blog app built with Next.js App Router",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}