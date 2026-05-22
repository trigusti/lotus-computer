export default function sitemap() {
  const base = 'https://lotuscomputer.com'
  const now = new Date().toISOString()

  return [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/laptop-bekas/`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/laptop-bekas/lenovo-thinkpad-e14-gen2/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/macbook-air-m1/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/asus-vivobook-14/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/lenovo-ideapad-slim3-15/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/lenovo-thinkpad-x1-carbon-gen9/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/lenovo-thinkpad-l14-gen1/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/macbook-pro-13-m1/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/macbook-air-m2/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/macbook-pro-14-m3/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/asus-expertbook-b1400/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/asus-rog-strix-g15/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/asus-zenbook-14-ux425/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/hp-elitebook-840-g8/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/hp-probook-450-g8/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/hp-14s-dq/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/dell-latitude-5420/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/dell-inspiron-15-3501/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/dell-xps-13-9310/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/acer-aspire-5-a515/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/acer-swift-3-sf314/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/laptop-bekas/acer-nitro-5-an515/`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/sewa-laptop/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/tentang-kami/`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/kontak/`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
  ]
}
