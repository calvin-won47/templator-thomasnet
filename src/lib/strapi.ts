// Read Strapi base URL and site slug from window.APP_CONFIG
declare global {
  interface Window {
    APP_CONFIG: any
  }
}

const DEFAULT_API_URL = 'https://2amcreations.com'
const DEFAULT_SITE_SLUG = 'xmyxyswkj'

function getApiBase(): string {
  const base = window.APP_CONFIG?.apiEndpoints?.strapi_url || DEFAULT_API_URL
  // remove trailing slash
  return String(base).replace(/\/+$/g, '')
}

function getSiteSlug(): string {
  return window.APP_CONFIG?.apiEndpoints?.strapi_site_slug || DEFAULT_SITE_SLUG
}

export function buildUrl(path: string): string {
  const base = getApiBase()
  const p = path.startsWith('/') ? path : `/${path}`
  return `${base}${p}`
}

function normalizeImage(media: any): string | null {
  if (!media) return null
  // Strapi v5 flattened media
  if (media.url) return buildUrl(media.url)
  // Strapi v4 nested media
  const url = media?.data?.attributes?.url
  return url ? buildUrl(url) : null
}

function normalizeField(item: any, key: string): any {
  // Prefer flattened (v5), fallback to attributes (v4)
  return item?.[key] ?? item?.attributes?.[key] ?? null
}

export interface BlogPostListItem {
  id: number
  slug: string | null
  title: string | null
  createdAt: string | null
  coverImageUrl: string | null
  excerpt: string | null
}

export async function fetchBlogPosts(): Promise<BlogPostListItem[]> {
  const query = `/api/blog-posts?populate=coverImage&filters[site][slug][$eq]=${getSiteSlug()}&sort=createdAt:desc`
  const res = await fetch(buildUrl(query))
  if (!res.ok) throw new Error('Failed to fetch blog posts')
  const json = await res.json()
  return (json.data || []).map((item: any) => ({
    id: item.id,
    slug: normalizeField(item, 'slug'),
    title: normalizeField(item, 'title'),
    createdAt: normalizeField(item, 'createdAt'),
    coverImageUrl: normalizeImage(normalizeField(item, 'coverImage')),
    excerpt: normalizeField(item, 'excerpt'),
  }))
}

export interface BlogDetail {
  id: number
  slug: string | null
  title: string | null
  createdAt: string | null
  contentMarkdown: string
  coverImageUrl: string | null
}

export async function fetchBlogBySlug(slug: string): Promise<BlogDetail | null> {
  const query = `/api/blog-posts?populate=*&filters[slug][$eq]=${slug}&filters[site][slug][$eq]=${getSiteSlug()}`
  const res = await fetch(buildUrl(query))
  if (!res.ok) throw new Error('Failed to fetch blog detail')
  const json = await res.json()
  const item = json.data?.[0]
  if (!item) return null
  return {
    id: item.id,
    slug: normalizeField(item, 'slug'),
    title: normalizeField(item, 'title'),
    createdAt: normalizeField(item, 'publishedAt') || normalizeField(item, 'createdAt'),
    contentMarkdown: normalizeField(item, 'contentMarkdown') || '',
    coverImageUrl: normalizeImage(normalizeField(item, 'coverImage')),
  }
}