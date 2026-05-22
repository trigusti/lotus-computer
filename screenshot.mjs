import puppeteer from 'puppeteer'
import { existsSync, mkdirSync, readdirSync } from 'fs'
import { join } from 'path'

const url = process.argv[2] || 'http://localhost:3000'
const label = process.argv[3] || ''

const screenshotDir = join(process.cwd(), 'temporary screenshots')
if (!existsSync(screenshotDir)) mkdirSync(screenshotDir, { recursive: true })

const existing = existsSync(screenshotDir)
  ? readdirSync(screenshotDir).filter(f => f.match(/^screenshot-\d+/)).length
  : 0
const n = existing + 1
const filename = label ? `screenshot-${n}-${label}.png` : `screenshot-${n}.png`
const outputPath = join(screenshotDir, filename)

const puppeteerPath = 'C:/Users/nateh/AppData/Local/Temp/puppeteer-test/'
const cachePath = 'C:/Users/nateh/.cache/puppeteer/'

const browser = await puppeteer.launch({
  headless: 'new',
  executablePath: undefined,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
})

const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 })
await page.screenshot({ path: outputPath, fullPage: true })
await browser.close()

console.log(`Screenshot saved: ${outputPath}`)
