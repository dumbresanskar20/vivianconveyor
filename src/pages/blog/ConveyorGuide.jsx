import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import BlogCTA from '../../components/BlogCTA';
import Footer from '../../components/Footer';

export default function ConveyorGuide({ guide }) {
  return (
    <div className="min-h-screen bg-bg2 text-foreground">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 pb-12 pt-32 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm">
          <Link to="/" className="hover:text-primary">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/blog" className="hover:text-primary">Blog</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-primary">{guide.title}</span>
        </nav>

        <article>
          <header className="mb-8">
            <span className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              {guide.category}
            </span>
            <h1 className="mb-4 text-4xl font-bold leading-tight text-foreground md:text-5xl">{guide.title}</h1>
            <p className="text-sm">{guide.readTime} min read</p>
          </header>

          {guide.image && (
            <img src={guide.image} alt={guide.title} className="mb-8 h-64 w-full rounded-lg bg-card object-contain md:h-80" />
          )}
          <p className="mb-8 text-lg leading-relaxed">{guide.excerpt}</p>

          {guide.sections.map((section, index) => (
            <section key={section.heading} className="mb-8 rounded-lg border border-border bg-[hsl(var(--bg3,var(--card)))] p-6">
              <h2 className="mb-4 text-2xl font-bold text-foreground">{section.heading}</h2>
              <div className="space-y-4 text-lg leading-relaxed text-foreground">
                {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </div>
              {index === guide.sections.length - 1 && (
                <Link to={guide.productPath} className="mt-4 inline-block font-semibold text-primary underline underline-offset-4 hover:text-primary/80">
                  View the {guide.productPath.slice(1).replaceAll('-', ' ')} product page
                </Link>
              )}
            </section>
          ))}
          <ul aria-label="Article tags" className="flex flex-wrap gap-2">
            {guide.tags.map(tag => (
              <li key={tag} className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">#{tag}</li>
            ))}
          </ul>
        </article>
        <BlogCTA />
      </main>
      <Footer />
    </div>
  );
}
