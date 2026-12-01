import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import CurriculumSection from '../components/sections/CurriculumSection';
import ConceptsSection from '../components/sections/ConceptsSection';
import ActivitiesSection from '../components/sections/ActivitiesSection';
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection';
import CtaSection from '../components/sections/CtaSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <CurriculumSection />
      <ConceptsSection />
      <ActivitiesSection />
      <WhyChooseUsSection />
      <CtaSection />
    </>
  );
}
