import BannerSection from "./components/BannerSection";
import CollectionsSection from "./components/CollectionsSection";
import FeaturedGrid from "./components/FeaturedGrid";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import { collections, featuredItems, metrics, navLinks } from "./data/content";

export default function App() {
  return (
    <div className="page-shell">
      <Header links={navLinks} />

      <main>
        <HeroSection metrics={metrics} />
        <FeaturedGrid items={featuredItems} />
        <CollectionsSection items={collections} />
        <BannerSection />
      </main>
    </div>
  );
}
