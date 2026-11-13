import SiteHeader from "@/components/layout/SiteHeader";
import HeroSection from "@/components/home/HeroSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import NewsletterSignup from "@/components/ui/NewsletterSignup";
import SiteFooter from "@/components/ui/SiteFooter";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <TestimonialsSection />
        <NewsletterSignup />
      </main>
      <SiteFooter />
    </>
  );
}
