import React from 'react';
import { Link } from 'react-router-dom';
import BlogCTA from '../../components/BlogCTA';
import VideoPlayer from '../../components/VideoPlayer';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const WarehouseGroundToMezzanineConveyor = () => {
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
          <span className="text-foreground">Warehouse Ground to Mezzanine Conveyor</span>
        </nav>

        {/* Hero Section */}
        <div className="mb-8">
          <div className="mb-4">
            <span className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full">
              Vertical Transport
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            Warehouse Ground to Mezzanine Conveyor Systems
          </h1>
          <div className="flex items-center space-x-4 text-sm text-foreground mb-6">
            <span>July 5, 2023</span>
            <span>•</span>
            <span>9 min read</span>
          </div>
        </div>

        {/* Featured Video */}
        <div className="mb-8">
          <div className="aspect-video bg-bg3 rounded-lg overflow-hidden">
            <VideoPlayer 
            src="https://youtu.be/XabwYq1kI9A"
            title="Warehouse Ground to Mezzanine Conveyor Systems"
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
            Ground to the mezzanine conveyor is a system designed to transport goods or materials such as bags, boxes, and drums from the ground floor to a mezzanine level in a building. A mezzanine is an intermediate floor between the main floors of a building, typically constructed to provide additional space or storage.
          </p>
        </div>

        {/* Purpose and Applications */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Purpose and Applications
          </h2>
          <p className="text-foreground leading-relaxed mb-4">
            The ground to the mezzanine conveyor is used to efficiently move items between different facility levels, such as warehouses, distribution centres, or manufacturing plants. It helps to optimize space utilization and streamline the workflow by eliminating the need for manual lifting or carrying of heavy loads up and down stairs or elevators.
          </p>
        </div>

        {/* System Components */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            System Components and Design
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Conveyor Configuration</h3>
              <p className="text-foreground leading-relaxed">
                The conveyor system consists of a series of interconnected conveyors that are typically powered by electric motors. These conveyors are equipped with belts, rollers, or chains to transport the goods along the vertical or inclined path.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Design Considerations</h3>
              <p className="text-foreground leading-relaxed">
                The design and configuration of the conveyor depend on various factors, such as the weight and size of the items being transported, the available space, and the specific requirements of the facility.
              </p>
            </div>
          </div>
        </div>

        {/* Safety Features */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Safety Features and Integration
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Safety Systems</h3>
              <p className="text-foreground leading-relaxed">
                Safety features such as guards, sensors, and emergency stop buttons are incorporated into the conveyor system to ensure the well-being of the operators and prevent accidents.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">System Integration</h3>
              <p className="text-foreground leading-relaxed">
                Additionally, the conveyor can be integrated with other material handling equipment, such as loading/unloading stations, sorters, or automated storage systems, to create a complete and efficient logistics solution.
              </p>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Key Benefits
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Operational Efficiency</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Eliminates manual lifting and carrying</li>
                <li>• Reduces labor costs and physical strain</li>
                <li>• Improves workflow efficiency</li>
                <li>• Increases productivity</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Space Optimization</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Maximizes vertical space utilization</li>
                <li>• Enables multi-level operations</li>
                <li>• Streamlines material flow</li>
                <li>• Optimizes facility layout</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Applications */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Industrial Applications
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Warehouses</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Multi-level storage</li>
                <li>• Order fulfillment</li>
                <li>• Inventory management</li>
                <li>• Distribution operations</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Distribution Centers</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Cross-docking</li>
                <li>• Sorting operations</li>
                <li>• Package handling</li>
                <li>• Shipping preparation</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Manufacturing</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Production line feeding</li>
                <li>• Assembly operations</li>
                <li>• Quality control</li>
                <li>• Finished goods handling</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Material Types */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Suitable Materials
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Common Materials</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Bags and sacks</li>
                <li>• Boxes and cartons</li>
                <li>• Drums and containers</li>
                <li>• Palletized goods</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Specialized Items</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Electronic components</li>
                <li>• Automotive parts</li>
                <li>• Food products</li>
                <li>• Pharmaceutical supplies</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Conclusion */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold mb-6">Conclusion</h2>
          <p className="text-lg leading-relaxed text-foreground">
            Overall, the ground to the mezzanine conveyor is a valuable asset in industrial and commercial settings where efficient vertical transportation of goods is required, reducing manual labour and improving productivity. These systems represent a smart investment in facility optimization and operational efficiency.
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

export default WarehouseGroundToMezzanineConveyor;
