import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/ds/SiteHeader";
import SiteFooter from "@/components/ds/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://publicai.us"),
  title: "Public AI USA",
  description:
    "We're trying to build community sourced compute in Maine: a small data center where the host community has a real stake.",
  openGraph: {
    title: "Community sourced compute in Maine",
    description:
      "A planned small data center where the host community has a real stake.",
    siteName: "Public AI USA",
    type: "website",
    images: [{ url: "/share.png", width: 1200, height: 630, alt: "Public AI: community sourced compute in Maine" }],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
