import { Heading } from '@/components/ui/Heading';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

const NotFound = () => (
  <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-6 py-24 text-center">
    <Heading as="h1" size="xl">
      Halaman tidak ditemukan
    </Heading>
    <p className="t-body max-w-[420px]">Tautan yang Anda buka tidak tersedia.</p>
    <Button href="/" size="hero">
      Kembali ke beranda
    </Button>
  </Container>
);

export default NotFound;
