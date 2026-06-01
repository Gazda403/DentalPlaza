import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServiceOrbit from "@/components/ServiceOrbit";
import BeforeAfterGallery from "@/components/BeforeAfterGallery";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServiceOrbit />
      <BeforeAfterGallery />
      <AboutSection />
      <TestimonialsSection />
      <FaqSection />
      <Footer />
    </main>
  );
}
