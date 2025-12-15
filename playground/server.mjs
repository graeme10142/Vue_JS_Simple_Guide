import http from 'node:http'
import { readFile } from 'node:fs/promises'
import { dirname, extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const rootDir = dirname(__filename)

const port = Number(process.env.PORT || 5174)

const contentTypeByExt = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8'
}

const safePath = (urlPath) => {
  const cleaned = urlPath.split('?')[0].split('#')[0]
  const normalized = cleaned === '/' ? '/index.html' : cleaned
  if (normalized.includes('..')) return null
  return normalized
}

http
  .createServer(async (req, res) => {
    try {
      const urlPath = safePath(req.url || '/')
      if (!urlPath) {
        res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' })
        res.end('Bad request')
        return
      }

      const filePath = join(rootDir, urlPath)
      const body = await readFile(filePath)
      const ext = extname(filePath)
      res.writeHead(200, { 'Content-Type': contentTypeByExt[ext] || 'application/octet-stream' })
      res.end(body)
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Not found')
    }
  })
  .listen(port, () => {
    console.log(`Vue JS Simple Guide Playground: http://localhost:${port}`)
  })
