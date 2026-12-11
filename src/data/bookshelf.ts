// Links core-skill tags to the matching book on the interactive bookshelf.
// Books are read at build time from shelf.md (synced from the learning log).
import shelf from './shelf.md?raw'

export const BOOKSHELF_URL = 'https://fgautreault.github.io/interactive-book-shelve/'

/** "Scrum (PSPO II, PSPO I, PSM I)" → "scrum": drop parentheses, lowercase, dash-case. */
export function toSlug(name: string): string {
  return name
    .replace(/\([^)]*\)/g, '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Book slugs from the shelf tables: the page file name (books/<slug>.md), else the title. */
function parseShelf(md: string): Set<string> {
  const slugs = new Set<string>()
  for (const line of md.split('\n')) {
    if (!line.trim().startsWith('|')) continue
    const [title = ''] = line.split('|').slice(1, -1).map((c) => c.trim())
    if (!title || title === 'Book' || /^:?-+:?$/.test(title)) continue
    const page = line.match(/books\/([^/)\s]+)\.md/)?.[1]
    slugs.add(page ?? toSlug(title))
  }
  return slugs
}

const books = parseShelf(shelf)

/** The bookshelf link for a skill, if a book on the shelf matches it. */
export function bookshelfLink(name: string): string | undefined {
  const slug = toSlug(name)
  return books.has(slug) ? `${BOOKSHELF_URL}?book=${encodeURIComponent(slug)}` : undefined
}
