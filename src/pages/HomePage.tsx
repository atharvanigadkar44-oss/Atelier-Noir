import { Section01Hero } from '../components/sections/Section01Hero';
import { Section02StudioIntro } from '../components/sections/Section02StudioIntro';
import { Section03FeaturedProjects } from '../components/sections/Section03FeaturedProjects';
import { Section04Services } from '../components/sections/Section04Services';
import { Section05BeforeAfter } from '../components/sections/Section05BeforeAfter';
import { Section06Philosophy } from '../components/sections/Section06Philosophy';
import { Section07Process } from '../components/sections/Section07Process';
import { Section08Interlude } from '../components/sections/Section08Interlude';
import { Section09Testimonials } from '../components/sections/Section09Testimonials';
import { Section10Journal } from '../components/sections/Section10Journal';
import { Section11FinalCta } from '../components/sections/Section11FinalCta';
import { Section12Footer } from '../components/sections/Section12Footer';

interface HomePageProps {
  onOpenInquiry: (defaultType?: string) => void;
}

export function HomePage({ onOpenInquiry }: HomePageProps) {
  const scrollToWork = () => {
    const target = document.getElementById('featured-projects');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Section01Hero onExploreWork={scrollToWork} onStartProject={() => onOpenInquiry()} />
      <Section02StudioIntro />
      <Section03FeaturedProjects />
      <Section04Services />
      <Section05BeforeAfter />
      <Section06Philosophy />
      <Section07Process />
      <Section08Interlude />
      <Section09Testimonials />
      <Section10Journal />
      <Section11FinalCta onOpenInquiry={() => onOpenInquiry()} />
      <Section12Footer />
    </>
  );
}
