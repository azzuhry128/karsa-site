import { underConstruction } from '@/content/store';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/icons/Icon';
import { Button } from '@/components/ui/Button';

export const StoreUnderConstruction = () => (
  <section className="flex min-h-[60vh] items-center justify-center py-24">
    <Container className="flex flex-col items-center gap-6 text-center">
      <Icon name="construction" className="h-16 w-16 text-karsa-black" />
      <h1 className="t-display-xl text-karsa-black">{underConstruction.heading}</h1>
      <Button href={underConstruction.home.href} size="lg">
        <Icon name="home" className="h-5 w-5" />
        {underConstruction.home.label}
      </Button>
    </Container>
  </section>
);
