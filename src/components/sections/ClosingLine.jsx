import { closingLine } from '@/content/landing';
import { Container } from '@/components/ui/Container';

export const ClosingLine = () => (
  <Container className="mt-[33px]">
    <p className="t-closing text-karsa-primary text-center">{closingLine.text}</p>
  </Container>
);
