export default function sitemap() {
  const base = 'https://lotuscomputer.com'
  const now = new Date().toISOString()

  return [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/laptop-bekas/`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/laptop-bekas/lenovo-thinkpad-e14-gen2/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/laptop-bekas/macbook-air-m1/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/laptop-bekas/asus-vivobook-14/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/sewa-laptop/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/tentang-kami/`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/kontak/`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
  ]
}
