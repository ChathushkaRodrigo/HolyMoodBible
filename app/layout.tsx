import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Holy Mood Bible — A quiet place to begin",
  description:
    "A serene Bible app that meets you where you are. Choose how you feel, tap the face, receive a verse for this moment.",
  metadataBase: new URL("https://chathushkarodrigo.github.io/HolyMoodBible"),
  openGraph: {
    title: "Holy Mood Bible",
    description: "Choose how you feel. Receive a verse for this moment.",
    siteName: "Holy Mood Bible",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col font-sans">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
