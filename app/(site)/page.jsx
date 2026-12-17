import { Hero } from '@/components/sections/Hero';
import { Ecosystem } from '@/components/sections/Ecosystem';
import { FeatureRows } from '@/components/sections/FeatureRows';
import { Portfolio } from '@/components/sections/Portfolio';
import { ClosingCta } from '@/components/sections/ClosingCta';
import { ClosingLine } from '@/components/sections/ClosingLine';

const LandingPage = () => (
  <>
    <Hero />
    <Ecosystem />
    <FeatureRows />
    <Portfolio />
    <ClosingCta />
    <ClosingLine />
  </>
);

export default LandingPage;
