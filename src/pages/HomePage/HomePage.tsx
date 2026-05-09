import Loader from '../../shared/components/Loader/Loader';
import Navbar from '../../shared/components/Navbar/Navbar';
import WhatsAppFloat from '../../shared/components/WhatsAppFloat/WhatsAppFloat';
import Footer from '../../shared/components/Footer/Footer';
import MobileMenu from '../../shared/components/MobileMenu/MobileMenu';

import HeroSection from '../../features/home/sections/HeroSection/HeroSection';
import StatsBar from '../../features/home/sections/StatsBar/StatsBar';
import AboutSection from '../../features/home/sections/AboutSection/AboutSection';
import VarietiesSection from '../../features/home/sections/VarietiesSection/VarietiesSection';
import WhySection from '../../features/home/sections/WhySection/WhySection';
import GallerySection from '../../features/home/sections/GallerySection/GallerySection';
import ReviewsSection from '../../features/home/sections/ReviewsSection/ReviewsSection';
import OrderSection from '../../features/order/sections/OrderSection/OrderSection';
import InstagramSection from '../../features/home/sections/InstagramSection/InstagramSection';
import ContactSection from '../../features/home/sections/ContactSection/ContactSection';
import { useMobileMenu } from '../../shared/hooks/useMobileMenu';
import { useRevealOnScroll } from '../../shared/hooks/useRevealOnScroll';
import { useStatsCounter } from '../../shared/hooks/useStatsCounter';

export default function HomePage() {
  const mobileMenu = useMobileMenu();
  useRevealOnScroll();
  useStatsCounter();

  return (
    <>
      <Loader />
      <MobileMenu isOpen={mobileMenu.isOpen} onClose={mobileMenu.close} />
      <Navbar onOpenMobileMenu={mobileMenu.open} />

      <main>
        <HeroSection />
        <StatsBar />
        <AboutSection />
        <VarietiesSection />
        <WhySection />
        <GallerySection />
        <ReviewsSection />
        <OrderSection />
        <InstagramSection />
        <ContactSection />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}

