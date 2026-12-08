import React from 'react';
import BlogCTA from './BlogCTA';
import Navbar from './Navbar';

const BlogTemplate = ({ 
  category, 
  publishDate, 
  readTime, 
  title, 
  excerpt, 
  featuredImage,
  imageAlt,
  children,
  tags = []
}) => {
  return (
    <div className="min-h-screen bg-bg2 text-foreground">
      {/* Navbar */}
      <Navbar />

      {/* Article */}
      <article className="max-w-4xl mx-auto px-4 pt-24 pb-12">
        {/* Meta */}
        <div className="mb-8">
          <span className="text-brand text-sm font-medium">{category}</span>
          <span className="text-text-muted mx-2">•</span>
          {publishDate && (
            <>
              <span className="text-text-muted text-sm">{publishDate}</span>
              <span className="text-text-muted mx-2">•</span>
            </>
          )}
          <span className="text-text-muted text-sm">{readTime} min read</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-text-[#E93535] mb-6">
          {title}
        </h1>

        {/* Excerpt */}
        <p className="text-xl text-text-secondary mb-8 leading-relaxed">
          {excerpt}
        </p>

        {/* CTA after title */}
        <BlogCTA />

        {/* Featured Image */}
        {featuredImage && (
          <div className="mb-12 rounded-xl overflow-hidden">
            <img
              src={featuredImage}
              alt={imageAlt || title}
              className="w-full h-auto object-cover"
            />
          </div>
        )}

        {/* Content */}
        <div className="prose prose-lg prose-invert max-w-none">
          {children}
        </div>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-border-dark">
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-bg3 text-text-muted text-sm rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </article>

      {/* CTA at bottom */}
      <BlogCTA />
    </div>
  );
};

export default BlogTemplate;
