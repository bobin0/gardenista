import dynamic from "next/dynamic";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Cursor } from "@/components/Cursor";
import { BackToTop } from "@/components/BackToTop";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Stats } from "@/components/sections/Stats";
import { Footer } from "@/components/sections/Footer";

// Heavier, below-the-fold sections are code-split to protect first paint.
const ScrollStory = dynamic(() =>
  import("@/components/sections/ScrollStory").then((m) => m.ScrollStory)
);
const Gallery = dynamic(() =>
  import("@/components/sections/Gallery").then((m) => m.Gallery)
);
const WhyUs = dynamic(() =>
  import("@/components/sections/WhyUs").then((m) => m.WhyUs)
);
const Testimonials = dynamic(() =>
  import("@/components/sections/Testimonials").then((m) => m.Testimonials)
);
const CTA = dynamic(() => import("@/components/sections/CTA").then((m) => m.CTA));

export default function Home() {
  return (
    <>
      <Loader />
      <Cursor />
      <ScrollProgress />
      <Navbar />
      <BackToTop />
      <SmoothScroll>
        <main>
          <Hero />
          <Services />
          <ScrollStory />
          <Gallery />
          <WhyUs />
          <Stats />
          <Testimonials />
          <CTA />
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
