const siteUrl = (process.env.URL || 'http://localhost:3000').replace(/\/$/, '');

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
