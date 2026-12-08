import React from 'react';
import { Link } from 'react-router-dom';
import BlogCTA from '../../components/BlogCTA';
import VideoPlayer from '../../components/VideoPlayer';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const IndiaSemiMechanization = () => {
  return (
    <div className="min-h-screen bg-bg2 text-foreground">
      <Navbar />
      
      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm mb-8">
          <Link to="/" className="text-red-500 hover:text-red-400">
            Home
          </Link>
          <span className="text-gray-400">/</span>
          <Link to="/blog" className="text-red-500 hover:text-red-400">
            Blog
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-foreground">India is Moving Towards Semi-Mechanization</span>
        </nav>

        {/* Hero Section */}
        <div className="mb-8">
          <div className="mb-4">
            <span className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full">
              Industry Trends
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            India is Moving Towards Semi-Mechanization
          </h1>
          <div className="flex items-center space-x-4 text-sm text-foreground mb-6">
            <span>February 2, 2023</span>
            <span>•</span>
            <span>8 min read</span>
          </div>
        </div>

        {/* Introduction */}
        <div className="mb-8">
          <p className="text-lg leading-relaxed text-foreground">
            Today's youth is the future of India. As economic growth accelerates, it comes with new policies. These policies are further driven by the government and executed by young entrepreneurs. By young entrepreneurs, we mean the founders of the startups.
          </p>
        </div>

        {/* Agricultural Sector */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Agricultural Sector Transformation
          </h2>
          <p className="text-foreground leading-relaxed mb-4">
            The agricultural sector is the primary source of food supply in India. It plays a crucial role in feeding a country like India. Food grains like wheat and rice are generally distributed in bags to various states of India. This happens under government-subsided policies through the Food Corporation of India warehouses. FCI operates more than two thousand to date.
          </p>
        </div>

        {/* Cement Industry */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Cementing India's Future
          </h2>
          <p className="text-foreground leading-relaxed mb-4">
            Cementing India is one of the core pillars which will drive India forward. Constructing new highways, airports, and other transport facilities will play a key role. Like agriculture, the cement industry will play a crucial part in making India. Cement in India gets transported in bags. Further, they get distributed through the rail side warehouse.
          </p>
        </div>

        {/* Labor Market Changes */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Labor Market Evolution
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Youth Migration to Technology</h3>
              <p className="text-foreground leading-relaxed">
                The Indian youth was once scrummed to complex labor jobs. The good news is they are moving towards more technology-driven opportunities.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Supply Chain Challenges</h3>
              <p className="text-foreground leading-relaxed">
                This has led to a gap between supply and logistics distribution. It further led to the creation of labour scarcity. This is where the material handling industry plays a crucial role. They help in smoothing the logistics operations.
              </p>
            </div>
          </div>
        </div>

        {/* Semi-Mechanization Solutions */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Semi-Mechanization Solutions
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Material Handling Innovation</h3>
              <p className="text-foreground leading-relaxed mb-4">
                This gave birth to the advent of Mobile conveyors and loading conveyors. Today they are helping distribution centres like warehouses and Railside operations. FCI & cement industry are operating in a smooth manner with minimal available labour.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Worker Benefits</h3>
              <p className="text-foreground leading-relaxed">
                Workers/labourers have also shown a positive outlook towards semi-mechanisation. It has helped them to reduce fatigue.
              </p>
            </div>
          </div>
        </div>

        {/* Sustainable Solution */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Sustainable Human-Machine Collaboration
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Permanent Solution</h3>
              <p className="text-foreground leading-relaxed mb-4">
                This is a permanent solution that has a combination of humans and machinery. This will sustain more with semi-mechanisation.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Labor Retention Benefits</h3>
              <p className="text-foreground leading-relaxed">
                This has cut down the early retirement of labour that had complexities and came with hard work.
              </p>
            </div>
          </div>
        </div>

        {/* Industry Impact */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Industry Impact and Benefits
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Operational Performance</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Enhanced distribution efficiency</li>
                <li>• Reduced operational complexity</li>
                <li>• Improved logistics performance</li>
                <li>• Streamlined warehouse operations</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Economic Benefits</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Reduced labor dependency</li>
                <li>• Lower operational costs</li>
                <li>• Increased productivity</li>
                <li>• Better resource utilization</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Future Outlook */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Future of Semi-Mechanization in India
          </h2>
          <p className="text-foreground leading-relaxed">
            With distribution, operational performance with semi-mechanization is a need of the hour. The combination of human expertise and mechanical efficiency represents the optimal path forward for India's industrial growth, ensuring sustainable development while addressing the evolving needs of the modern workforce.
          </p>
        </div>
      </main>

      {/* CTA Section */}
      <BlogCTA />
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default IndiaSemiMechanization;
