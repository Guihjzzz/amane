import HeroSection from "@/components/HeroSection";
import QualitiesSection from "@/components/QualitiesSection";
import MasonryGallery from "@/components/MasonryGallery";
import SpecialPlacesSection from "@/components/SpecialPlacesSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <QualitiesSection />
      <MasonryGallery />
      <SpecialPlacesSection />
      <FooterSection />
    </main>
  );
};

export default Index;