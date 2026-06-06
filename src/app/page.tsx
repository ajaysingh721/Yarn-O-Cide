import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import CartDrawer from '@/components/ui/CartDrawer';
import HeroBanner from '@/components/home/HeroBanner';
import CategoryGrid from '@/components/home/CategoryGrid';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import SocialProof from '@/components/home/SocialProof';
import ReferralSection from '@/components/home/ReferralSection';
import NewsletterPopup from '@/components/home/NewsletterPopup';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main>
        <HeroBanner />
        <CategoryGrid />
        <FeaturedProducts />
        <SocialProof />
        <ReferralSection />
      </main>
      <Footer />
      <NewsletterPopup />
    </>
  );
}
