import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const schema = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'wordpress/mu-plugins/althea-cms/schema.json'), 'utf8'))
const field = (page: string, section: string, key: string) =>
  schema.pages[page].sections.find((s: { key: string }) => s.key === section).fields.find((f: { key: string }) => f.key === key)

describe('editor help texts match the rendered layout', () => {
  it('short getaways second image is described as beside the main image, not over it', () => {
    const help: string = field('home', 'getaways', 'image2').help
    expect(help).toMatch(/beside the main image/)
    expect(help).not.toMatch(/over the corner/)
  })
})
