import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getPost, posts } from './blog'
import { site } from './site'

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <Link className="wordmark" to="/" aria-label={`${site.name}, home`}>
          AR<span className="wordmark-dot">.</span>
        </Link>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>
            About
          </NavLink>
          <NavLink to="/blog">Writing</NavLink>
        </nav>
      </header>
      <main>{children}</main>
      <footer>
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>Built with care, hosted on Cloudflare.</span>
      </footer>
    </div>
  )
}

function Home() {
  return (
    <section className="hero">
      <p className="eyebrow">{site.eyebrow}</p>
      <h1>
        Hello, I’m Andrew.
        <br />
        <em>Nice to meet you.</em>
      </h1>
      <p className="intro">{site.intro}</p>
      <p className="about">{site.about}</p>
      <div className="socials" aria-label="Social links">
        {site.socials.map((social) => (
          <a key={social.label} href={social.href} rel="noreferrer" target="_blank">
            {social.label}
            <span aria-hidden="true"> ↗</span>
          </a>
        ))}
      </div>
    </section>
  )
}

function Blog() {
  return (
    <section className="page">
      <p className="eyebrow">Notes & observations</p>
      <h1>Writing</h1>
      {posts.length === 0 ? (
        <div className="empty-state">
          <span aria-hidden="true">✦</span>
          <p>Nothing published yet.</p>
          <small>The first note is still finding its shape.</small>
        </div>
      ) : (
        <ol className="post-list">
          {posts.map((post) => (
            <li key={post.slug}>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <div>
                <h2><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2>
                <p>{post.description}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

function PostPage() {
  const { slug } = useParams()
  const post = getPost(slug)

  if (!post) return <NotFound />

  return (
    <article className="post">
      <Link className="back-link" to="/blog">← All writing</Link>
      <header>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <h1>{post.title}</h1>
        {post.description && <p>{post.description}</p>}
      </header>
      <div className="prose">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.body}</ReactMarkdown>
      </div>
    </article>
  )
}

function NotFound() {
  return (
    <section className="page not-found">
      <p className="eyebrow">404</p>
      <h1>That page wandered off.</h1>
      <Link to="/">Back home →</Link>
    </section>
  )
}

function formatDate(date: string) {
  if (!date) return ''
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date))
}

export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<PostPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Shell>
  )
}
