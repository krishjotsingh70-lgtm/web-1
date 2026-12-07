import type { MetadataRoute } from 'next';
import { SERVICES_SEO, BLOG_POSTS, SEO_CONFIG } from '../data/seoData';
import { PAGES_SEO } from '../data/pagesSeoData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SEO_CONFIG.baseUrl;
  const now = new Date();

  const corePageRoutes: MetadataRoute.Sitemap = Object.values(PAGES_SEO).map((page) => ({
    url: page.path === '/' ? baseUrl : `${baseUrl}${page.path}`,
    lastModified: now,
    changeFrequency: page.path === '/' || page.path === '/portfolio' ? 'weekly' : 'monthly',
    priority: page.path === '/' ? 1.0 : 0.9,
  }));

  const blogIndexRoute: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES_SEO.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...corePageRoutes, ...blogIndexRoute, ...serviceRoutes, ...blogRoutes];
}
