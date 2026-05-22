import { createServer } from 'http'
import { readFile } from 'fs/promises'
import { join, extname } from 'path'
import { existsSync } from 'fs'

const PORT = 3000
const OUT_DIR = join(process.cwd(), 'out')

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css',
  '.js':   'application/javascript',
  '.json': 'application/json',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.txt':  'text/plain',
  '.xml':  'application/xml',
}

const server = createServer(async (req, res) => {
  let urlPath = decodeURIComponent(req.url.split('?')[0])

  const tryPaths = [
    join(OUT_DIR, urlPath),
    join(OUT_DIR, urlPath, 'index.html'),
    join(OUT_DIR, urlPath.replace(/\/$/, ''), '.html'),
    join(OUT_DIR, '404.html'),
  ]

  for (const filePath of tryPaths) {
    if (existsSync(filePath) && !filePath.endsWith('/')) {
      try {
        const data = await readFile(filePath)
        const ext = extname(filePath)
        res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' })
        res.end(data)
        return
      } catch {}
    }
  }

  res.writeHead(404)
  res.end('Not found')
})

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
