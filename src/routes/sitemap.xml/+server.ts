export async function GET() {
  const domain = 'https://valktek.com';
  const lastmod = new Date().toISOString().split('T')[0];

  const pages = [
    { url: '', priority: '1.0', changefreq: 'daily' },
    { url: '#hero', priority: '0.9', changefreq: 'weekly' },
    { url: '#producto-estrella', priority: '0.9', changefreq: 'weekly' },
    { url: '#servicios', priority: '0.8', changefreq: 'monthly' },
    { url: '#alojamiento', priority: '0.8', changefreq: 'monthly' },
    { url: '#portafolio', priority: '0.8', changefreq: 'weekly' },
    { url: '#contacto', priority: '0.9', changefreq: 'monthly' }
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${pages.map(p => `
    <url>
      <loc>${domain}/${p.url}</loc>
      <lastmod>${lastmod}</lastmod>
      <changefreq>${p.changefreq}</changefreq>
      <priority>${p.priority}</priority>
    </url>
  `).join('')}
</urlset>`.trim();

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'max-age=0, s-maxage=3600'
    }
  });
}
