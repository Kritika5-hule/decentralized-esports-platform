import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import FeaturesSection from "@/components/FeaturesSection";
import TournamentsSection from "@/components/TournamentsSection";
import LeaderboardSection from "@/components/LeaderboardSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <TournamentsSection />
      <LeaderboardSection />
      <Footer />
    </div>
  );
};

export default Index;