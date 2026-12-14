import { siteUrl } from '@/content/routes';

export const dynamic = 'force-static';

const robots = () => ({
  rules: [{ userAgent: '*', allow: '/' }],
  sitemap: `${siteUrl}/sitemap.xml`,
  host: siteUrl,
});

export default robots;
