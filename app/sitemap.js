import { routes, siteUrl } from '@/content/routes';

export const dynamic = 'force-static';

const sitemap = () => {
  const now = new Date();
  return routes.map((route) => ({
    url: `${siteUrl}${route.path === '/' ? '' : route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
};

export default sitemap;
