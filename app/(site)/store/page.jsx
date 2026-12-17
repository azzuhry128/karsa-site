import { StoreUnderConstruction } from '@/components/sections/StoreUnderConstruction';
import { routes } from '@/content/routes';

const store = routes.find((route) => route.path === '/store');

export const metadata = {
  title: store.title,
  description: store.description,
};

const StorePage = () => <StoreUnderConstruction />;

export default StorePage;
