import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "How is our government doing?",
  description:
    "Nine charts, one per plank, measuring how the United States is performing — each with its source. Open any chart, or jump to the plank that addresses it.",
  alternates: { canonical: "/platform/gallery/" },
  openGraph: {
    type: "website",
    title: "How is our government doing?",
    description:
      "Nine charts, one per plank, measuring how the US performs against peer democracies — each with its source.",
    url: "/platform/gallery/",
    images: [{ url: "/og-image.png", width: 1200, height: 627 }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export default function GalleryPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main id="main-content" className="flex-1">
        <GalleryClient />
      </main>
      <Footer />
    </div>
  );
}
