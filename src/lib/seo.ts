// Public Metadata Configuration
export const PUBLIC_METADATA = {
  robots: 'index, follow',
  googleSiteVerification: 'your-google-site-verification-code',
  msTileColor: '#0284c7',
  themeColor: '#0284c7',
  appleMobileWebAppCapable: true,
  appleMobileWebAppStatusBarStyle: 'black-translucent',
}

// Sitemap URLs
export const SITEMAP_URLS = [
  { url: '/', changefreq: 'weekly', priority: 1 },
  { url: '/about', changefreq: 'monthly', priority: 0.8 },
  { url: '/services', changefreq: 'monthly', priority: 0.9 },
  { url: '/portfolio', changefreq: 'weekly', priority: 0.8 },
  { url: '/contact', changefreq: 'yearly', priority: 0.7 },
]
