import React from 'react';
import { Link } from 'react-router-dom';
import BlogCTA from '../../components/BlogCTA';
import VideoPlayer from '../../components/VideoPlayer';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const TelescopicConveyorSystems = () => {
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
          <span className="text-foreground">Telescopic Conveyor Systems</span>
        </nav>

        {/* Hero Section */}
        <div className="mb-8">
          <div className="mb-4">
            <span className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full">
              Material Handling
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            Telescopic Conveyor Systems: Advanced Material Handling Solutions
          </h1>
          <div className="flex items-center space-x-4 text-sm text-foreground mb-6">
            <span>July 10, 2023</span>
            <span>•</span>
            <span>13 min read</span>
          </div>
        </div>

        {/* Featured Video */}
        <div className="mb-8">
          <div className="aspect-video bg-bg3 rounded-lg overflow-hidden">
            <VideoPlayer 
            src="https://youtu.be/jhOfqNnB5n4"
            title="Telescopic Conveyor Systems"
            autoplay={true}
            muted={true}
            controls={true}
            className="w-full rounded-lg"
            isYouTube={true}
          />
          </div>
        </div>

        {/* Introduction */}
        <div className="mb-8">
          <p className="text-lg leading-relaxed text-foreground">
            Telescopic conveyor systems represent a revolutionary advancement in material handling technology, offering unprecedented flexibility and efficiency in loading and unloading operations. These innovative systems feature extendable and retractable conveyor sections that can adjust their length dynamically, making them ideal for various industrial applications where space optimization and operational flexibility are paramount.
          </p>
        </div>

        {/* System Overview */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            System Overview and Technology
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Telescopic Mechanism</h3>
              <p className="text-foreground leading-relaxed">
                The telescopic functionality allows the conveyor to extend and retract like a telescope, providing variable length capabilities from compact storage position to full extension. This mechanism is powered by hydraulic or electric actuators for precise control.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Modular Design</h3>
              <p className="text-foreground leading-relaxed">
                Multiple conveyor sections nest within each other, creating a compact unit when retracted and extending to reach deep into trucks, containers, or storage areas when deployed.
              </p>
            </div>
          </div>
        </div>

        {/* Key Advantages */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Key Advantages
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Operational Benefits</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Variable length adjustment</li>
                <li>• Space-saving design</li>
                <li>• Reduced manual handling</li>
                <li>• Faster loading/unloading</li>
                <li>• Improved worker safety</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Economic Benefits</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Lower labor costs</li>
                <li>• Increased productivity</li>
                <li>• Reduced product damage</li>
                <li>• Energy-efficient operation</li>
                <li>• Quick ROI achievement</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Technical Specifications
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Extension Range</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Retracted: 3-5 meters</li>
                <li>• Extended: 12-20 meters</li>
                <li>• Infinite positioning</li>
                <li>• Smooth operation</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Capacity Range</h3>
              <ul className="space-y-2 text-foreground">
                <li>• 50-500 bags/hour</li>
                <li>• Weight: up to 50kg/bag</li>
                <li>• Belt width: 400-800mm</li>
                <li>• Variable speed control</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Power Systems</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Electric motor drives</li>
                <li>• Hydraulic extension</li>
                <li>• Remote control operation</li>
                <li>• Emergency stop systems</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Applications */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Industrial Applications
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Loading Operations</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Truck loading systems</li>
                <li>• Container loading</li>
                <li>• Ship loading operations</li>
                <li>• Railway wagon loading</li>
                <li>• Warehouse distribution</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Material Types</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Bagged products</li>
                <li>• Boxed goods</li>
                <li>• Agricultural products</li>
                <li>• Chemical products</li>
                <li>• Food and beverages</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Industries Served */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Industries Served
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Agriculture</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Grain handling</li>
                <li>• Fertilizer loading</li>
                <li>• Seed distribution</li>
                <li>• Feed processing</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Manufacturing</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Cement industry</li>
                <li>• Chemical processing</li>
                <li>• Food processing</li>
                <li>• Pharmaceutical</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Logistics</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Distribution centers</li>
                <li>• Ports and terminals</li>
                <li>• Freight handling</li>
                <li>• E-commerce fulfillment</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Safety Features */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Safety and Control Features
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Safety Systems</h3>
              <p className="text-foreground leading-relaxed mb-4">
                Advanced safety features include emergency stop buttons, safety guards, warning lights, and automatic collision detection systems to ensure safe operation in busy industrial environments.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Control Systems</h3>
              <p className="text-foreground leading-relaxed">
                Sophisticated control systems allow for precise positioning, speed control, and automated operation sequences. Remote control capabilities enable operators to manage the system from safe distances.
              </p>
            </div>
          </div>
        </div>

        {/* Maintenance */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Maintenance and Reliability
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Maintenance Features</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Easy access points</li>
                <li>• Modular components</li>
                <li>• Predictive maintenance</li>
                <li>• Quick replacement parts</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Reliability Benefits</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Robust construction</li>
                <li>• Weather-resistant design</li>
                <li>• Long service life</li>
                <li>• Minimal downtime</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Future Trends */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Future Trends and Innovations
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Automation Integration</h3>
              <p className="text-foreground leading-relaxed mb-4">
                Integration with warehouse management systems, IoT sensors, and artificial intelligence for predictive maintenance and optimized operations.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Environmental Considerations</h3>
              <p className="text-foreground leading-relaxed">
                Development of energy-efficient systems, sustainable materials, and reduced environmental impact through improved design and operation.
              </p>
            </div>
          </div>
        </div>

        {/* Conclusion */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold mb-6">Conclusion</h2>
          <p className="text-lg leading-relaxed text-foreground">
            Telescopic conveyor systems represent the future of flexible material handling, offering unmatched versatility and efficiency for modern industrial operations. Their ability to adapt to various loading scenarios while maintaining high productivity makes them an essential investment for businesses looking to optimize their material handling processes and stay competitive in today's fast-paced industrial environment.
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

export default TelescopicConveyorSystems;
