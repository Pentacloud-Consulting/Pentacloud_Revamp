import { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { getDomainName } from '@/lib/domain-shared';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const reqHeaders = await headers();
  const host = reqHeaders.get('host') || 'pentacloud.me';
  const domain = getDomainName(host);
  const baseUrl = `https://${domain}`;

  // Static routes
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/services/salesforce',
    '/services/cloud',
    '/services/web',
    '/services/app',
    '/services/consulting',
    '/services/data-migration',
    '/services/digital-marketing',
    '/services/zoho',
    '/contact',
    '/careers',
    '/career',
    '/blogs',
    '/privacy-policy',
    '/terms-of-service',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Dynamic blog routes - with fast timeout & fallback in case of DB connection issues
  let blogs: any[] = [
    { slug: 'salesforce-partner-dubai', updated_at: new Date().toISOString() }
  ];

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (supabaseUrl && supabaseKey) {
    try {
      const res = await fetch(
        `${supabaseUrl}/rest/v1/blogs?select=slug,updated_at&status=eq.published`,
        {
          headers: {
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
          },
          signal: AbortSignal.timeout(1500),
          next: { revalidate: 300 },
        }
      );
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          blogs = data;
        }
      }
    } catch {
      // Fall back to default blog entry if DB is unreachable or slow
    }
  }

  const blogRoutes = blogs.map((blog: any) => ({
    url: `${baseUrl}/blogs/${blog.slug}`,
    lastModified: new Date(blog.updated_at || new Date()),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...blogRoutes];
}
