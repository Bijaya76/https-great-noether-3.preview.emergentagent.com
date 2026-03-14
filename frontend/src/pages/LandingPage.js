import { HeroSection } from '../components/HeroSection';
import { ProblemAwareness } from '../components/ProblemAwareness';
import { SalesStory } from '../components/SalesStory';
import { DestructionMethods } from '../components/DestructionMethods';
import { ProductShowcase } from '../components/ProductShowcase';
import { IngredientsGrid } from '../components/IngredientsGrid';
import { TransformationStory } from '../components/TransformationStory';
import { VideoTestimonials } from '../components/VideoTestimonials';
import { TestimonialCarousel } from '../components/TestimonialCarousel';
import { PricingSection } from '../components/PricingSection';
import { GuaranteeSection } from '../components/GuaranteeSection';
import { FAQAccordion } from '../components/FAQAccordion';
import { UrgencySection } from '../components/UrgencySection';
import { FinalCTA } from '../components/FinalCTA';
import { SocialShare } from '../components/SocialShare';
import { ScientificReferences } from '../components/ScientificReferences';
import { StickyCTA } from '../components/StickyCTA';
import { Footer } from '../components/Footer';

export const LandingPage = () => {
  return (
    <main className="min-h-screen bg-[#050505]" data-testid="landing-page">
      <HeroSection />
      <ProblemAwareness />
      <SalesStory />
      <DestructionMethods />
      <ProductShowcase />
      <IngredientsGrid />
      <TransformationStory />
      <VideoTestimonials />
      <TestimonialCarousel />
      <PricingSection />
      <GuaranteeSection />
      <FAQAccordion />
      <UrgencySection />
      <FinalCTA />
      <SocialShare />
      <ScientificReferences />
      <Footer />
      <StickyCTA />
    </main>
  );
};

export default LandingPage;
