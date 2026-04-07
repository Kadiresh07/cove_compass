import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import CategorySection from '../components/CategorySection';
import ExperienceSection from '../components/ExperienceSection';
import WhyChooseUs from '../components/WhyChooseUs';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <CategorySection />
      <ExperienceSection />
      <WhyChooseUs />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default HomePage;