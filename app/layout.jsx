import "./globals.css";

export const metadata = {
  title: "PDLC Guide",
  description: "An interactive Product Development Lifecycle guide for product managers.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}