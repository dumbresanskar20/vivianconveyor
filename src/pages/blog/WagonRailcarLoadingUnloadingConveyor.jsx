import React from 'react';
import { Link } from 'react-router-dom';
import BlogCTA from '../../components/BlogCTA';
import VideoPlayer from '../../components/VideoPlayer';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const WagonRailcarLoadingUnloadingConveyor = () => {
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
          <span className="text-foreground">Wagon Railcar Loading Unloading Conveyor</span>
        </nav>

        {/* Hero Section */}
        <div className="mb-8">
          <div className="mb-4">
            <span className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full">
              Rail Transport
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            Wagon Railcar Loading and Unloading Conveyor Systems
          </h1>
          <div className="flex items-center space-x-4 text-sm text-foreground mb-6">
            <span>July 8, 2023</span>
            <span>•</span>
            <span>11 min read</span>
          </div>
        </div>

        {/* Featured Video */}
        <div className="mb-8">
          <div className="aspect-video bg-bg3 rounded-lg overflow-hidden">
            <VideoPlayer 
            src="https://vivianconveyors.in/wp-content/uploads/2025/04/Railway-Wagon-Loading-Conveyor.mp4"
            title="Wagon Railcar Loading and Unloading Conveyor Systems"
            autoplay={true}
            muted={true}
            controls={true}
            className="w-full rounded-lg"
          />
          </div>
        </div>

        {/* Introduction */}
        <div className="mb-8">
          <p className="text-lg leading-relaxed text-foreground">
            Wagon railcar loading and unloading conveyor systems are specialized material handling solutions designed to efficiently transfer bulk materials, packaged goods, and various commodities between railway wagons and storage facilities or processing plants. These systems play a crucial role in rail transportation logistics, enabling rapid and cost-effective movement of goods across long distances.
          </p>
        </div>

        {/* System Overview */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            System Overview and Design
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Loading Operations</h3>
              <p className="text-foreground leading-relaxed">
                During loading operations, materials are transported from storage areas or production facilities directly into railway wagons using conveyor systems. These systems can handle various materials including coal, grain, cement, fertilizers, and packaged goods.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Unloading Operations</h3>
              <p className="text-foreground leading-relaxed">
                For unloading, the conveyor systems extract materials from wagons and transport them to designated storage areas, processing facilities, or distribution points, ensuring minimal handling time and reduced labor requirements.
              </p>
            </div>
          </div>
        </div>

        {/* Key Components */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Key System Components
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Primary Components</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Belt conveyor systems</li>
                <li>• Loading/unloading hoppers</li>
                <li>• Transfer points and chutes</li>
                <li>• Drive systems and motors</li>
                <li>• Support structures and frames</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Control Systems</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Automated control panels</li>
                <li>• Speed control mechanisms</li>
                <li>• Safety interlocks</li>
                <li>• Emergency stop systems</li>
                <li>• Remote monitoring capabilities</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Advantages */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Key Advantages
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Operational Benefits</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Rapid loading/unloading cycles</li>
                <li>• Reduced turnaround time</li>
                <li>• Minimal material spillage</li>
                <li>• Consistent material flow</li>
                <li>• Weather-independent operation</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Economic Benefits</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Lower labor costs</li>
                <li>• Increased throughput capacity</li>
                <li>• Reduced equipment wear</li>
                <li>• Energy-efficient operation</li>
                <li>• Improved safety standards</li>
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
              <h3 className="text-xl font-semibold text-primary mb-3">Capacity Range</h3>
              <ul className="space-y-2 text-foreground">
                <li>• 100-2000 TPH</li>
                <li>• Variable speed control</li>
                <li>• Multiple wagon handling</li>
                <li>• Continuous operation</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Belt Specifications</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Width: 800-2000mm</li>
                <li>• Speed: 1-4 m/s</li>
                <li>• Heavy-duty construction</li>
                <li>• Weather-resistant materials</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Power Systems</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Electric motor drives</li>
                <li>• Variable frequency drives</li>
                <li>• Energy-efficient design</li>
                <li>• Backup power options</li>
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
              <h3 className="text-xl font-semibold text-primary mb-3">Bulk Materials</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Coal and coke handling</li>
                <li>• Iron ore transportation</li>
                <li>• Grain and agricultural products</li>
                <li>• Cement and construction materials</li>
                <li>• Chemical and fertilizer products</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Industries</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Mining operations</li>
                <li>• Power generation plants</li>
                <li>• Steel manufacturing</li>
                <li>• Agricultural processing</li>
                <li>• Port and terminal operations</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Safety Features */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Safety and Environmental Features
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Safety Systems</h3>
              <p className="text-foreground leading-relaxed mb-4">
                Advanced safety features include emergency stop systems, safety guards, warning signals, and operator protection systems to ensure safe operation around railway equipment.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Environmental Protection</h3>
              <p className="text-foreground leading-relaxed">
                Dust suppression systems, enclosed conveyor sections, and spillage control measures minimize environmental impact and maintain clean working conditions.
              </p>
            </div>
          </div>
        </div>

        {/* Maintenance */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Maintenance and Operation
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Maintenance Features</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Accessible maintenance points</li>
                <li>• Predictive maintenance systems</li>
                <li>• Quick-change components</li>
                <li>• Remote diagnostics</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Operational Benefits</h3>
              <ul className="space-y-2 text-foreground">
                <li>• 24/7 operation capability</li>
                <li>• Minimal downtime</li>
                <li>• Automated operation modes</li>
                <li>• Real-time monitoring</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Conclusion */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold mb-6">Conclusion</h2>
          <p className="text-lg leading-relaxed text-foreground">
            Wagon railcar loading and unloading conveyor systems are essential infrastructure for efficient rail transportation operations. These systems provide reliable, cost-effective solutions for handling diverse materials while ensuring safety, environmental compliance, and operational efficiency. Investment in modern railcar conveyor systems significantly improves logistics performance and reduces overall transportation costs.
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

export default WagonRailcarLoadingUnloadingConveyor;
