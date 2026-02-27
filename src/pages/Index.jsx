import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProductsSection from "@/components/ProductsSection";
import FeaturesSection from "@/components/FeaturesSection";
import BrandsSection from "@/components/BrandsSection";
import PromoSection from "@/components/PromoSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        {/*<FeaturesSection />*/}
        <BrandsSection />
        <ProductsSection />
        <PromoSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
