// Generate sitemap.xml and robots.txt based on Strapi content and site URL
// Usage: node scripts/generate-sitemap.mjs
// Required env: SITE_URL
// Optional env: strapi_url, strapi_site_slug, STRAPI_API_TOKEN

import fs from 'fs/promises'
import path from 'path'

function log(msg) {
  console.log(`[sitemap] ${msg}`)
}

function getEnv(name) {
  const v = process.env[name]
  return typeof v === 'string' && v.length > 0 ? v : undefined
}

function normalizeUrlBase(url) {
  let u = String(url).trim()
  if (!/^https?:\/\//i.test(u)) {
    throw new Error(`SITE_URL must be absolute (include http/https): ${u}`)
  }
  // remove trailing slash
  return u.replace(/\/+$/g, '')
}

async function readLocalConfig() {
  const candidates = [
    path.resolve('public', 'config.json'),
    path.resolve('config.json'), // if someone placed one in repo root
  ]
  for (const p of candidates) {
    try {
      const content = await fs.readFile(p, 'utf8')
      const json = JSON.parse(content)
      return json
    } catch (e) {
      // ignore not found or parse errors and continue
    }
  }
  return null
}

function getNested(obj, pathStr) {
  if (!obj) return undefined
  return pathStr.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj)
}

async function resolveStrapiConfig() {
  const fromEnvUrl = getEnv('strapi_url')
  const fromEnvSlug = getEnv('strapi_site_slug')
  if (fromEnvUrl && fromEnvSlug) {
    return { baseUrl: fromEnvUrl.replace(/\/+$/g, ''), siteSlug: fromEnvSlug }
  }
  const local = await readLocalConfig()
  const baseUrl = (fromEnvUrl || getNested(local, 'apiEndpoints.strapi_url') || '').replace(/\/+$/g, '')
  const siteSlug = fromEnvSlug || getNested(local, 'apiEndpoints.strapi_site_slug') || ''
  if (!baseUrl || !/^https?:\/\//i.test(baseUrl)) {
    throw new Error('Missing Strapi base URL (strapi_url in env or public/config.json)')
  }
  if (!siteSlug) {
    throw new Error('Missing Strapi site slug (strapi_site_slug in env or public/config.json)')
  }
  return { baseUrl, siteSlug }
}

function buildStrapiUrl(base, path) {
  const b = base.replace(/\/+$/g, '')
  const p = path.startsWith('/') ? path : `/${path}`
  return `${b}${p}`
}

function normalizeField(item, key) {
  // Support Strapi v5 (flattened) and v4 (attributes)
  return item?.[key] ?? item?.attributes?.[key] ?? null
}

async function fetchAllBlogs({ strapiBase, siteSlug, token }) {
  const pageSize = 100
  const headers = token ? { Authorization: `Bearer ${token}` } : {}
  let page = 1
  let pageCount = 1
  const results = []
  do {
    const query = `/api/blog-posts?filters[site][slug][$eq]=${encodeURIComponent(siteSlug)}&fields[0]=slug&fields[1]=updatedAt&sort=updatedAt:desc&pagination[page]=${page}&pagination[pageSize]=${pageSize}&publicationState=live`
    const url = buildStrapiUrl(strapiBase, query)
    const res = await fetch(url, { headers })
    if (!res.ok) {
      const body = await res.text().catch(() => '')
      throw new Error(`Failed to fetch blog posts (HTTP ${res.status}) ${body}`)
    }
    const json = await res.json()
    const data = Array.isArray(json.data) ? json.data : []
    const meta = json.meta?.pagination || { page: 1, pageCount: 1 }
    pageCount = Number(meta.pageCount || 1)
    results.push(
      ...data
        .map((item) => ({
          slug: normalizeField(item, 'slug'),
          updatedAt: normalizeField(item, 'updatedAt') || normalizeField(item, 'publishedAt') || null,
        }))
        .filter((x) => !!x.slug)
    )
    log(`Fetched page ${page}/${pageCount}, accumulated ${results.length} posts`)
    page += 1
  } while (page <= pageCount)
  return results
}

function escapeXml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\'/g, '&apos;')
}

function toUrl(base, path) {
  const b = base.replace(/\/+$/g, '')
  const p = path.startsWith('/') ? path : `/${path}`
  return `${b}${p}`
}

function formatDate(date) {
  try {
    return new Date(date || Date.now()).toISOString()
  } catch {
    return new Date().toISOString()
  }
}

async function writeSitemap({ siteBaseUrl, staticPaths, blogEntries }) {
  const urls = []
  // Static pages
  for (const p of staticPaths) {
    urls.push({
      loc: toUrl(siteBaseUrl, p),
      changefreq: p === '/' ? 'daily' : 'weekly',
      priority: p === '/' ? '1.0' : p === '/blog' ? '0.8' : '0.7',
      lastmod: formatDate(),
    })
  }
  // Blog detail pages
  for (const b of blogEntries) {
    urls.push({
      loc: toUrl(siteBaseUrl, `/blog/${b.slug}`),
      changefreq: 'daily',
      priority: '0.6',
      lastmod: formatDate(b.updatedAt),
    })
  }

  const xmlParts = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ]
  for (const u of urls) {
    xmlParts.push('  <url>')
    xmlParts.push(`    <loc>${escapeXml(u.loc)}</loc>`) 
    xmlParts.push(`    <changefreq>${u.changefreq}</changefreq>`) 
    xmlParts.push(`    <priority>${u.priority}</priority>`) 
    xmlParts.push(`    <lastmod>${escapeXml(u.lastmod)}</lastmod>`) 
    xmlParts.push('  </url>')
  }
  xmlParts.push('</urlset>')
  const xml = xmlParts.join('\n')

  await fs.mkdir('dist', { recursive: true })
  await fs.writeFile(path.resolve('dist', 'sitemap.xml'), xml, 'utf8')
  log(`Wrote dist/sitemap.xml with ${urls.length} URLs`)
}

async function writeRobots({ siteBaseUrl }) {
  const lines = [
    'User-agent: *',
    'Allow: /',
    `Sitemap: ${toUrl(siteBaseUrl, '/sitemap.xml')}`,
    '',
  ]
  await fs.mkdir('dist', { recursive: true })
  await fs.writeFile(path.resolve('dist', 'robots.txt'), lines.join('\n'), 'utf8')
  log('Wrote dist/robots.txt')
}

async function main() {
  const siteUrl = getEnv('SITE_URL')
  if (!siteUrl) {
    console.error('Error: SITE_URL environment variable is required.')
    process.exit(1)
  }

  const siteBaseUrl = normalizeUrlBase(siteUrl)
  const { baseUrl: strapiBase, siteSlug } = await resolveStrapiConfig()
  const token = getEnv('STRAPI_API_TOKEN')

  log(`Site: ${siteBaseUrl}`)
  log(`Strapi: ${strapiBase} (site slug: ${siteSlug})`)
  const staticPaths = ['/', '/products', '/suppliers', '/blog']
  const blogs = await fetchAllBlogs({ strapiBase, siteSlug, token })
  await writeSitemap({ siteBaseUrl, staticPaths, blogEntries: blogs })
  await writeRobots({ siteBaseUrl })
}

main().catch((err) => {
  console.error('[sitemap] Failed:', err)
  process.exit(1)
})