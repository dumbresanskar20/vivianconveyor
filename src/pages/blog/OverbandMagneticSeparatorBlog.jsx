import React from 'react';
import { Link } from 'react-router-dom';
import BlogCTA from '../../components/BlogCTA';
import VideoPlayer from '../../components/VideoPlayer';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const OverbandMagneticSeparatorBlog = () => {
  return (
    <div className="min-h-screen bg-bg2 text-foreground">
      <Navbar />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-32">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <div className="flex items-center space-x-2 text-sm text-foreground">
            <Link to="/" className="hover:text-red-500 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-red-500 transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="text-red-500">Overband Magnetic Separator</span>
          </div>
        </nav>
        {/* Article Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
            Overband Magnetic Separator
          </h1>
          <div className="flex items-center space-x-4 text-sm text-foreground">
            <span>January 16, 2025</span>
            <span>•</span>
            <span>8 min read</span>
          </div>
        </div>

        {/* Video Section */}
        <section className="py-16 bg-bg3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-6">Overband Magnetic Separator in Action</h2>
              <p className="text-xl text-foreground max-w-3xl mx-auto">
                Watch our powerful magnetic separation systems removing ferrous materials from bulk material flows
              </p>
            </div>

            <div className="flex justify-center">
              <div className="bg-card rounded-2xl overflow-hidden border border-border max-w-2xl w-full">
                <div className="relative aspect-video">
                  <VideoPlayer 
            src="https://youtu.be/4pfB6LiwaW0"
            title="Overband Magnetic Separator System"
            autoplay={true}
            muted={true}
            controls={true}
            className="w-full rounded-lg"
            isYouTube={true}
          />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-foreground">Overband Magnetic Separator</h3>
                  <p className="text-foreground text-sm mt-2">Industrial magnetic separation system for ferrous material removal</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <div className="text-foreground space-y-6">
            <p className="text-lg leading-relaxed">
              Vivian Conveyors <strong>Overband Magnetic Separator</strong> is a type of industrial equipment used to remove ferrous (magnetic) materials from non-magnetic materials in a bulk material flow. These separators are typically installed above a conveyor belt and work by using a magnetic field to attract and remove iron or steel debris, which could otherwise contaminate or damage downstream equipment, products, or processes.
            </p>

            <div className="bg-bg3 rounded-lg p-8 my-12">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Key Features
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Magnetic Field</h3>
                    <p className="text-foreground">
                      The separator consists of a powerful magnetic pulley or a series of magnets arranged over or under the conveyor belt. These magnets are designed to attract ferrous objects such as nails, bolts, metal shavings, or scrap metal.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Overband Design</h3>
                    <p className="text-foreground">
                      The term "overband" refers to the positioning of the magnetic separator above the conveyor. As the conveyor belt moves the material, the magnetic separator captures ferrous particles, which are then removed from the flow.
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Automatic Cleaning</h3>
                    <p className="text-foreground">
                      Some overband magnetic separators are self-cleaning. The magnetic pulley or magnets attract and hold ferrous materials, and as the conveyor belt moves, the captured metal is dragged away to a collection area.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Versatile Applications</h3>
                    <p className="text-foreground">
                      These systems are commonly used in industries such as mining, recycling, waste management, and manufacturing where materials need to be purified of metal contaminants.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-bg3 rounded-lg p-8 my-12">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Types of Overband Magnetic Separators
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-card rounded-lg p-6 border border-border">
                  <h3 className="text-xl font-semibold text-foreground mb-4">Electromagnetic Overband Separator</h3>
                  <p className="text-foreground mb-4">
                    Uses an electromagnet to generate the magnetic field. These separators are powerful and can handle large volumes of material.
                  </p>
                  <ul className="text-foreground space-y-2">
                    <li>• Adjustable magnetic strength</li>
                    <li>• High-volume material handling</li>
                    <li>• Suitable for heavy-duty applications</li>
                    <li>• Precise control capabilities</li>
                  </ul>
                </div>
                <div className="bg-card rounded-lg p-6 border border-border">
                  <h3 className="text-xl font-semibold text-foreground mb-4">Permanent Overband Separator</h3>
                  <p className="text-foreground mb-4">
                    Utilizes permanent magnets (often made from materials like rare earth magnets) to generate the magnetic field.
                  </p>
                  <ul className="text-foreground space-y-2">
                    <li>• Maintenance-free operation</li>
                    <li>• No power consumption</li>
                    <li>• Reliable performance</li>
                    <li>• Cost-effective solution</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-bg3 rounded-lg p-8 my-12">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Benefits of Overband Magnetic Separators
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-red-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Equipment Protection</h3>
                  <p className="text-foreground text-sm">
                    Prevents damage to expensive machinery caused by ferrous debris in crushers, grinders, and mills.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-red-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Product Quality</h3>
                  <p className="text-foreground text-sm">
                    Enhances final product quality by removing unwanted ferrous materials that may cause contamination.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-red-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Continuous Operation</h3>
                  <p className="text-foreground text-sm">
                    Self-cleaning models run continuously without downtime for manual cleaning operations.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-bg3 rounded-lg p-8 my-12">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Common Applications
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="bg-red-500 rounded-full w-6 h-6 flex items-center justify-center mt-1">
                      <span className="text-foreground text-xs font-bold">1</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">Recycling Industry</h3>
                      <p className="text-foreground">Removing ferrous metals from shredded materials or waste streams to improve recycling efficiency.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-red-500 rounded-full w-6 h-6 flex items-center justify-center mt-1">
                      <span className="text-foreground text-xs font-bold">2</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">Mining & Quarrying</h3>
                      <p className="text-foreground">Protecting crushers and grinders from metal debris in bulk materials during processing.</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="bg-red-500 rounded-full w-6 h-6 flex items-center justify-center mt-1">
                      <span className="text-foreground text-xs font-bold">3</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">Food Industry</h3>
                      <p className="text-foreground">Ensuring food products are completely free from metal contamination for safety compliance.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-red-500 rounded-full w-6 h-6 flex items-center justify-center mt-1">
                      <span className="text-foreground text-xs font-bold">4</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">Construction Materials</h3>
                      <p className="text-foreground">Extracting metal from aggregates, cement, and other raw construction materials.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-bg3 rounded-lg p-8 my-12">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Technical Specifications & Configurations
              </h2>
              <div className="space-y-6">
                <p className="text-foreground">
                  Overband magnetic separators come in various sizes and configurations to suit different types of materials and flow rates. They can be tailored for light or heavy-duty applications based on specific industry requirements.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-card rounded-lg p-4 border border-border">
                    <h3 className="text-lg font-semibold text-foreground mb-2">Belt Width Range</h3>
                    <p className="text-foreground">300mm to 2000mm</p>
                  </div>
                  <div className="bg-card rounded-lg p-4 border border-border">
                    <h3 className="text-lg font-semibold text-foreground mb-2">Magnetic Strength</h3>
                    <p className="text-foreground">Up to 8000 Gauss</p>
                  </div>
                  <div className="bg-card rounded-lg p-4 border border-border">
                    <h3 className="text-lg font-semibold text-foreground mb-2">Operating Height</h3>
                    <p className="text-foreground">150mm to 400mm</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-bg3 rounded-lg p-8 my-12">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Why Choose Vivian Conveyors?
              </h2>
              <p className="text-foreground mb-6">
                Overall, an Overband Conveyor Magnetic Separator is a crucial tool in ensuring the efficiency, safety, and quality of operations in industries that handle large volumes of materials, especially those that need to be free from ferrous contamination.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-foreground">Custom design solutions</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-foreground">High-quality magnetic components</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-foreground">Robust construction for industrial use</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-foreground">Expert installation and support</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-foreground">Comprehensive maintenance services</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-foreground">Proven track record across industries</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* CTA Section */}
      <BlogCTA 
        title="Need a Custom Overband Magnetic Separator?"
        description="Get expert consultation for your magnetic separation requirements. Our team will help you choose the right separator for your specific application."
        buttonText="Get Free Consultation"
        buttonLink="/contact"
      />
          
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default OverbandMagneticSeparatorBlog;
