type Frontmatter = {
  title: string
  date: string
  description: string
}

export type Post = Frontmatter & {
  slug: string
  body: string
}

const files = import.meta.glob('./content/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function parsePost(path: string, source: string): Post {
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  const metadata: Record<string, string> = {}
  let body = source

  if (match) {
    for (const line of match[1].split('\n')) {
      const separator = line.indexOf(':')
      if (separator > -1) {
        const key = line.slice(0, separator).trim()
        const value = line.slice(separator + 1).trim().replace(/^['"]|['"]$/g, '')
        metadata[key] = value
      }
    }
    body = match[2]
  }

  return {
    slug: path.split('/').pop()!.replace(/\.md$/, ''),
    title: metadata.title ?? 'Untitled',
    date: metadata.date ?? '',
    description: metadata.description ?? '',
    body,
  }
}

export const posts = Object.entries(files)
  .map(([path, source]) => parsePost(path, source))
  .sort((a, b) => b.date.localeCompare(a.date))

export function getPost(slug?: string) {
  return posts.find((post) => post.slug === slug)
}
