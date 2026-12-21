import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "How is our government doing? | Common Ground",
  description:
    "Nine charts, one per plank, measuring how the United States is performing — each with its source. Open any chart, or jump to the plank that addresses it.",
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
