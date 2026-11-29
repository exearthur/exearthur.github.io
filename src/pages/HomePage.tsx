import type { ComponentType } from 'react';
import { Layout } from '../components/Layout';
import { Intro } from '../components/ui/Intro';
import { PageBackground } from '../components/ui/PageBackground';
import type { SectionProps } from '../components/Section';
import { enabledSections, NAV_HEIGHT, type SectionId } from '../config/site';
import { useInView } from '../hooks/useInView';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { ContactCta } from '../sections/ContactCta';
import { Education } from '../sections/Education';
import { Experience } from '../sections/Experience';
import { GitHubActivity } from '../sections/GitHubActivity';
import { Hero, heroIsDark } from '../sections/Hero';
import { Projects } from '../sections/Projects';
import { Skills } from '../sections/Skills';

/** Which component renders each section listed in `src/config/site.ts`. */
const sectionComponents: Record<SectionId, ComponentType<SectionProps>> = {
  projects: Projects,
  experience: Experience,
  skills: Skills,
  education: Education,
  github: GitHubActivity,
};

export function HomePage() {
  // Once the hero portrait has scrolled out from under the nav bar, the nav
  // swaps its brand glyph for a small avatar so the face stays with the visitor.
  const [portraitRef, portraitInView] = useInView<HTMLElement>({
    rootMargin: `-${NAV_HEIGHT}px 0px 0px 0px`,
    initial: true,
  });
  // While the nav pill is over the dark hero it switches to its dark style.
  // It sits at the top on wider screens and at the bottom on phones, so
  // watch the strip of the viewport where it actually is.
  const navAtBottom = useMediaQuery('(max-width: 734px)');
  const [heroRef, heroUnderNav] = useInView<HTMLElement>({
    rootMargin: navAtBottom ? '-92% 0px 0px 0px' : '0px 0px -92% 0px',
    initial: true,
  });

  return (
    <Layout page="home" showAvatar={!portraitInView} navOnDark={heroIsDark && heroUnderNav}>
      <Intro />
      <PageBackground />
      <Hero portraitRef={portraitRef} heroRef={heroRef} />
      {enabledSections.map(({ id }, index) => {
        const SectionComponent = sectionComponents[id];
        // Backgrounds alternate white / grey down the page, whatever the order.
        return <SectionComponent alt={index % 2 === 1} key={id} />;
      })}
      <ContactCta alt={enabledSections.length % 2 === 1} />
    </Layout>
  );
}
