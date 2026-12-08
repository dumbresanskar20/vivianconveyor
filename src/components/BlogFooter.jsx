import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const BlogFooter = ({ currentBlogSlug = '' }) => {
  const location = useLocation();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isNewsletterSubmitted, setIsNewsletterSubmitted] = useState(false);
  const [isNewsletterLoading, setIsNewsletterLoading] = useState(false);
  const [newsletterError, setNewsletterError] = useState(null);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setIsNewsletterLoading(true);
    setNewsletterError(null);
    
    try {
      const submissionData = {
        email: newsletterEmail,
        name: '',
        phone: '',
        source: window.location.hostname,
        form_type: 'newsletter_subscription',
        page_location: window.location.href
      };
      
      const response = await fetch('https://phpstack-1388111-5866395.cloudwaysapps.com/api/submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to subscribe');
      }
      
      setIsNewsletterSubmitted(true);
      setNewsletterEmail('');
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsNewsletterSubmitted(false);
      }, 5000);
    } catch (err) {
      console.error('Newsletter subscription error:', err);
      setNewsletterError('Failed to subscribe. Please try again.');
    } finally {
      setIsNewsletterLoading(false);
    }
  };

  const handleHashClick = (e, hash) => {
    e.preventDefault();
    
    // If we're already on the home page, just scroll
    if (location.pathname === '/') {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      // Navigate to home page with hash
      window.location.href = `/${hash}`;
    }
  };
  // Related articles data - can be easily modified here to reflect across all blogs
  const relatedArticles = [
    {
      slug: 'mobile-conveyors-guide',
      title: 'Mobile Conveyors Guide',
      description: 'Learn about flexible conveyor solutions for your operations.',
      category: 'Conveyor Systems'
    },
    {
      slug: 'truck-loader-conveyor-guide',
      title: 'Truck Loader Systems',
      description: 'Efficient loading solutions for logistics operations.',
      category: 'Material Handling'
    },
    {
      slug: 'telescopic-conveyor-guide',
      title: 'Telescopic Conveyor Guide',
      description: 'Ultimate solution for efficient material handling across industries.',
      category: 'Conveyor Systems'
    },
    {
      slug: 'best-conveyor-manufacturers-pune',
      title: 'Best Conveyor Manufacturers in Pune',
      description: 'Comprehensive guide to leading conveyor manufacturers and solutions.',
      category: 'Industry Guide'
    },
    {
      slug: 'industrial-automation-conveyors',
      title: 'Industrial Automation Conveyors',
      description: 'Advanced automation solutions for modern manufacturing.',
      category: 'Automation'
    },
    {
      slug: 'barbed-wire-bundle-carrying-conveyors',
      title: 'Barbed Wire Bundle Conveyors',
      description: 'Specialized conveyors for wire and cable handling.',
      category: 'Specialized Systems'
    }
  ];

  // Filter out current blog and get 2 random related articles
  const filteredArticles = relatedArticles.filter(article => article.slug !== currentBlogSlug);
  const randomArticles = filteredArticles.sort(() => 0.5 - Math.random()).slice(0, 2);

  return (
    <>
      {/* Related Articles Section */}
      <section className="mt-16 pt-8 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Related Articles</h2>
          <div className="grid md:grid-cols-2 gap-6">
          {randomArticles.map((article, index) => (
            <Link 
              key={index}
              to={`/blog/${article.slug}`}
              className="block p-6 bg-card rounded-lg hover:bg-muted transition-colors group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[#E93535] uppercase tracking-wide">
                  {article.category}
                </span>
                <svg 
                  className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-[#E93535] transition-colors">
                {article.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {article.description}
              </p>
            </Link>
          ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription Section */}
      <section className="mt-16 pt-8 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Stay Updated with Conveyor Insights
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Get the latest updates on conveyor technology, industry trends, and expert insights delivered to your inbox.
          </p>
          {isNewsletterSubmitted ? (
            <div className="py-4">
              <div className="bg-green-500 rounded-full p-2 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-green-600 font-semibold">Successfully subscribed!</p>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email"
                required
                disabled={isNewsletterLoading}
                className="flex-1 px-4 py-3 bg-muted text-foreground rounded-lg border border-border focus:border-[#E93535] focus:outline-none focus:ring-2 focus:ring-[#E93535]/20 disabled:opacity-50"
              />
              <button 
                type="submit"
                disabled={isNewsletterLoading}
                className="px-6 py-3 bg-[#E93535] text-foreground font-semibold rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isNewsletterLoading ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          )}
          {newsletterError && (
            <p className="text-red-500 text-sm mt-2">{newsletterError}</p>
          )}
          <p className="text-xs text-gray-500 mt-4">
            No spam. Unsubscribe at any time.
          </p>
          </div>
        </div>
      </section>

      {/* Expert Consultation CTA */}
      <section className="bg-[#E93535] py-12 mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Need a Custom Conveyor Solution?
          </h2>
          <p className="text-red-100 mb-6 text-lg max-w-2xl mx-auto">
            Get in touch with our experts for personalized conveyor system recommendations tailored to your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/#contact"
              onClick={(e) => handleHashClick(e, '#contact')}
              className="inline-block px-8 py-4 bg-white text-red-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
              Get Free Consultation
            </a>
            <Link 
              to="/pricing"
              className="inline-block px-8 py-4 border-2 border-white text-foreground font-semibold rounded-lg hover:bg-white hover:text-red-600 transition-colors"
            >
              View Pricing
            </Link>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-6 justify-center text-red-100">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              25+ Years Experience
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              ISO Certified
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              24/7 Support
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Footer */}
      <footer className="bg-card py-8 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <h4 className="text-foreground font-semibold mb-3">Products</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/products/telescopic-conveyor" className="text-muted-foreground hover:text-[#E93535] transition-colors">Telescopic Conveyor</Link></li>
                <li><Link to="/products/mobile-conveyor" className="text-muted-foreground hover:text-[#E93535] transition-colors">Mobile Conveyor</Link></li>
                <li><Link to="/products/truck-loader" className="text-muted-foreground hover:text-[#E93535] transition-colors">Truck Loader</Link></li>
                <li><Link to="/products/bag-stacker-conveyor" className="text-muted-foreground hover:text-[#E93535] transition-colors">Bag Stacker</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-foreground font-semibold mb-3">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/blog" className="text-muted-foreground hover:text-[#E93535] transition-colors">Blog</Link></li>
                <li><Link to="/pricing" className="text-muted-foreground hover:text-[#E93535] transition-colors">Pricing</Link></li>
                <li><a href="/#about" onClick={(e) => handleHashClick(e, '#about')} className="text-muted-foreground hover:text-[#E93535] transition-colors cursor-pointer">About Us</a></li>
                <li><a href="/#contact" onClick={(e) => handleHashClick(e, '#contact')} className="text-muted-foreground hover:text-[#E93535] transition-colors cursor-pointer">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-foreground font-semibold mb-3">Industries</h4>
              <ul className="space-y-2 text-sm">
                <li><span className="text-muted-foreground">Pharmaceuticals</span></li>
                <li><span className="text-muted-foreground">Food Processing</span></li>
                <li><span className="text-muted-foreground">Agriculture</span></li>
                <li><span className="text-muted-foreground">Manufacturing</span></li>
              </ul>
            </div>
            <div>
              <h4 className="text-foreground font-semibold mb-3">Connect</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="tel:+919011663322" className="text-muted-foreground hover:text-[#E93535] transition-colors">+91 9011663322</a></li>
                <li><a href="mailto:momama@vivianindia.com" className="text-muted-foreground hover:text-[#E93535] transition-colors">momama@vivianindia.com</a></li>
                <li><span className="text-muted-foreground">Bhugaon, Pune</span></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-border text-center">
            <p className="text-muted-foreground text-sm">
              © 2025 Vivian Conveyors. All rights reserved. | 
              <Link to="/privacy" className="text-[#E93535] hover:text-red-300 ml-1">Privacy Policy</Link> | 
              <Link to="/terms" className="text-[#E93535] hover:text-red-300 ml-1">Terms of Service</Link>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default BlogFooter;
