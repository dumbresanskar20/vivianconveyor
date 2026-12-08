import React from 'react';
import { Link } from 'react-router-dom';
import BlogFooter from './BlogFooter';

const BlogLayout = ({ 
  title, 
  content, 
  publishDate, 
  readTime, 
  category,
  featuredImage,
  tags = [],
  blogSlug = ''
}) => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-4">
            <Link 
              to="/" 
              className="text-[#E93535]y hover:text-[#E93535] transition-colors"
            >
              ← Back to Home
            </Link>
            <span className="text-muted-foreground">|</span>
            <Link 
              to="/blog" 
              className="text-[#E93535]y hover:text-[#E93535] transition-colors"
            >
              Blog
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Article Header */}
        <article className="prose prose-invert prose-lg max-w-none">
          {/* Category Badge */}
          {category && (
            <div className="mb-4">
              <span className="inline-block px-3 py-1 text-sm font-medium bg-[#E93535] text-foreground rounded-full">
                {category}
              </span>
            </div>
          )}

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
            {title}
          </h1>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-sm mb-8 pb-8 border-b border-border">
            {publishDate && (
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
                {publishDate}
              </span>
            )}
            {readTime && (
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                {readTime} min read
              </span>
            )}
          </div>

          {/* Featured Image */}
          {featuredImage && (
            <div className="mb-8">
              <img 
                src={featuredImage} 
                alt={title}
                className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          )}

          {/* Content */}
          <div 
            className="prose prose-invert prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: content }}
          />

          {/* Tags */}
          {tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 text-sm bg-card text-muted-foreground rounded-full hover:bg-muted transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </article>

        {/* Reusable Blog Footer Component */}
        <BlogFooter currentBlogSlug={blogSlug} />
      </main>
    </div>
  );
};

export default BlogLayout;
