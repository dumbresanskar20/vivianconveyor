import React from 'react';
import { Link } from 'react-router-dom';
import BlogCTA from '../../components/BlogCTA';
import VideoPlayer from '../../components/VideoPlayer';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const ColdStorageConveyor = () => {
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
          <span className="text-foreground">Cold Storage Conveyor</span>
        </nav>

        {/* Hero Section */}
        <div className="mb-8">
          <div className="mb-4">
            <span className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full">
              Cold Storage Solutions
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            Cold Storage Conveyor Systems: Temperature-Controlled Material Handling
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
            src="https://youtu.be/8TLWU4aGcxA"
            title="Cold Storage Conveyor Systems"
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
            A cold storage conveyor is designed to withstand cold storage environments such as refrigerated warehouses, food processing plants, or pharmaceutical facilities requiring temperature-controlled conditions. It allows for the efficient movement of goods, products, or materials within the cold storage facility while maintaining the desired temperature.
          </p>
        </div>

        {/* Key Features Section */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Key Features and Considerations for Cold Storage Conveyors
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">1. Insulated Construction</h3>
              <p className="text-foreground leading-relaxed">
                Cold storage conveyors are typically built with insulated materials to minimize heat transfer between the conveyor system and the surrounding environment. This insulation helps maintain the desired low temperature inside the storage area.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">2. Temperature Control</h3>
              <p className="text-foreground leading-relaxed">
                Cold storage conveyors often incorporate additional temperature control mechanisms, such as refrigeration units or chilled air curtains, to maintain a consistent and controlled temperature along the conveyor path.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">3. Material Selection</h3>
              <p className="text-foreground leading-relaxed">
                The materials used in cold storage conveyors are chosen carefully to withstand low temperatures and resist condensation or frost buildup. Stainless steel or other corrosion-resistant materials are commonly used to prevent damage caused by temperature fluctuations and moisture.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">4. Hygiene and Sanitation</h3>
              <p className="text-foreground leading-relaxed">
                Conveyors in cold storage environments must meet strict hygiene standards, especially in industries such as food processing or pharmaceuticals. The conveyor design should facilitate easy cleaning and disinfection to prevent bacteria growth or contaminants accumulation.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">5. Conveyor Belt Selection</h3>
              <p className="text-foreground leading-relaxed">
                The choice of the conveyor belt is crucial in cold storage conveyors. Specialized belts made of materials that can withstand low temperatures and have excellent flexibility in cold conditions are typically used. These belts should also be resistant to moisture, oils, and other substances that may be present in the environment.
              </p>
            </div>
          </div>
        </div>

        {/* System Configuration Section */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            System Configuration and Safety
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">6. Conveyor System Configuration</h3>
              <p className="text-foreground leading-relaxed">
                The configuration of the conveyor system will depend on the specific requirements of the cold storage facility. This includes considerations such as the layout of the storage area, product flow, throughput requirements, and any unique handling or processing needs.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">7. Safety Features</h3>
              <p className="text-foreground leading-relaxed">
                Cold storage conveyors should include safety features such as emergency stop buttons, guards, and proper lighting to ensure the safety of workers operating in a low-temperature environment.
              </p>
            </div>
          </div>
        </div>

        {/* Applications Section */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Applications and Industries
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Food Processing</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Frozen food packaging</li>
                <li>• Dairy product handling</li>
                <li>• Meat processing facilities</li>
                <li>• Ice cream production</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Pharmaceutical</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Temperature-sensitive medications</li>
                <li>• Vaccine storage and handling</li>
                <li>• Biological samples transport</li>
                <li>• Research facility operations</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Warehousing</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Refrigerated distribution centers</li>
                <li>• Cold storage facilities</li>
                <li>• Frozen goods logistics</li>
                <li>• Temperature-controlled shipping</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Chemical Industry</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Temperature-sensitive chemicals</li>
                <li>• Specialty material handling</li>
                <li>• Process cooling applications</li>
                <li>• Laboratory environments</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Conclusion */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold mb-6">Expert Consultation Required</h2>
          <p className="text-lg leading-relaxed text-foreground">
            It's important to note that the specific design and requirements of cold storage conveyors can vary based on the industry, the products being handled, and the temperature range of the storage facility. Consulting with an expert in conveyor systems or a specialized manufacturer is recommended to ensure the conveyor system meets the specific needs of the cold storage environment.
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

export default ColdStorageConveyor;
