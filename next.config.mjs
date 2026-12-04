/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'i.ytimg.com' },
    ],
  },
  // Keep links to the old site's pages (bookmarks, Facebook posts, search
  // results) working. These match case-insensitively. /About and /Events
  // only differ in case from their new URLs, so they're handled in
  // src/proxy.js instead (a redirect here would loop).
  async redirects() {
    return [
      { source: '/mission', destination: '/about#mission', permanent: true },
      { source: '/auxilliary', destination: '/ministries', permanent: true },
      { source: '/contact', destination: '/visit', permanent: true },
    ];
  },
};

export default nextConfig;
