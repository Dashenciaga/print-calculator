import { SITE_URL } from '@/lib/site'

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/admin', '/dashboard', '/profile', '/prices', '/history', '/reset-password'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
