import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://pm-play-book.vercel.app"),
  title: "PM Play Book",
  description: "An interactive Product Development Lifecycle guide for product managers, founders, and teams.",
  applicationName: "PM Play Book",
  openGraph: {
    type: "website",
    url: "https://pm-play-book.vercel.app",
    siteName: "PM Play Book",
    title: "PM Play Book",
    description: "An interactive Product Development Lifecycle guide for product managers, founders, and teams.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PM Play Book",
    description: "An interactive Product Development Lifecycle guide for product managers, founders, and teams.",
  },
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