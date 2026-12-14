import { Hero } from '@/components/sections/Hero';
import { Ecosystem } from '@/components/sections/Ecosystem';
import { FeatureRows } from '@/components/sections/FeatureRows';
import { Portfolio } from '@/components/sections/Portfolio';
import { ClosingCta } from '@/components/sections/ClosingCta';
import { Marquee } from '@/components/sections/Marquee';

const LandingPage = () => (
  <>
    <Hero />
    <Ecosystem />
    <FeatureRows />
    <Portfolio />
    <ClosingCta />
    <Marquee />
  </>
);

export default LandingPage;
