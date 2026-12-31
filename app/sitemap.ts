import type { MetadataRoute } from 'next'
import { LOCALES, PRODUCTS, getAllPosts } from '../lib/posts'
import { siteUrl } from '../lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts()
  const entries: MetadataRoute.Sitemap = []

  for (const locale of LOCALES) {
    entries.push({ url: siteUrl(`/${locale}/`) })
    for (const product of PRODUCTS) {
      entries.push({ url: siteUrl(`/${locale}/${product}/`) })
    }
  }

  for (const post of posts) {
    entries.push({
      url: siteUrl(`/${post.locale}/${post.product}/${post.slug}/`),
      lastModified: new Date(`${post.date}T00:00:00+09:00`),
    })
  }

  return entries
}
