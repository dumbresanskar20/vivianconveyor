import React from 'react';
import ProductLayout from '../../components/ProductLayout';
import PricingGrid from '../../components/PricingGrid';

const Pricing = () => {
  // Sample pricing data - replace with your actual data
  const pricingData = [
    {
      title: "Telescopic Conveyor Price Starting From ₹10,50,000 (Negotiable)",
      price: "₹10,50,000",
      priceNote: "(Negotiable)",
      videoSrc: "/videos/telescopic-conveyor.mp4", // Add your video path
      videoThumbnail: "/images/telescopic-conveyor-thumb.jpg", // Add your thumbnail path
      specifications: [
        { label: "Material Moved", value: "boxes" },
        { label: "Design", value: "Platform Level Telescopic Conveyor" },
        { label: "Frequency", value: "50Hz" },
        { label: "Material", value: "Mild Steel" },
        { label: "Capacity", value: "1200 Boxes / Hour ++" },
        { label: "Maximum weight of material (Bags,Box, Crates) in Kg", value: "15" },
        { label: "Material", value: "Soap" },
        { label: "Phase", value: "3 phase" },
        { label: "Base (mm)", value: "4500" },
        { label: "Booms", value: "2" },
        { label: "Extension (mm)", value: "5000" },
        { label: "Total Length (mm)", value: "9500" },
        { label: "Voltage", value: "440 voltage" },
        { label: "Client Problem", value: "Labors Saved with saved obtained in loading of trucks" },
        { label: "Labor Saved", value: "4" }
      ],
      clientDescription: [
        "At our soap company, we rely on a dedicated conveyor system to move raw materials and finished soap products within our facility.",
        "This specialized conveyor ensures smooth and efficient transfer, enabling the seamless production of our various soap formulations.",
        "It simplifies our workflow, helps maintain consistency, and aids in packaging, ensuring our soaps reach our customers in top-notch condition."
      ],
      contactButtonText: "Contact Us",
      onContactClick: () => {
        // Handle contact action
        window.location.href = "/#contact";
      }
    },
    {
      title: "Mobile Conveyor Price Starting From ₹8,50,000 (Negotiable)",
      price: "₹8,50,000",
      priceNote: "(Negotiable)",
      videoSrc: "/videos/mobile-conveyor.mp4",
      videoThumbnail: "/images/mobile-conveyor-thumb.jpg",
      specifications: [
        { label: "Material Moved", value: "bags, boxes, crates" },
        { label: "Design", value: "Mobile Conveyor System" },
        { label: "Frequency", value: "50Hz" },
        { label: "Material", value: "Mild Steel" },
        { label: "Capacity", value: "800 Units / Hour" },
        { label: "Maximum weight per item", value: "25 kg" },
        { label: "Phase", value: "3 phase" },
        { label: "Length", value: "6000mm" },
        { label: "Width", value: "650mm" },
        { label: "Height Adjustable", value: "Yes" },
        { label: "Mobility", value: "Wheel mounted" },
        { label: "Power", value: "2HP Motor" }
      ],
      clientDescription: [
        "Our mobile conveyor system provides flexibility in warehouse operations, allowing easy repositioning based on operational needs.",
        "The system efficiently handles various materials while maintaining gentle transport to prevent damage.",
        "It has significantly improved our loading and unloading efficiency while reducing manual labor requirements."
      ],
      contactButtonText: "Get Quote",
      onContactClick: () => {
        window.location.href = "/#contact";
      }
    },
    {
      title: "Truck Loader Price Starting From ₹7,25,000 (Negotiable)",
      price: "₹7,25,000",
      priceNote: "(Negotiable)",
      videoSrc: "/videos/truck-loader.mp4",
      videoThumbnail: "/images/truck-loader-thumb.jpg",
      specifications: [
        { label: "Material Moved", value: "bags, boxes, cartons" },
        { label: "Design", value: "Truck Loading Conveyor" },
        { label: "Capacity", value: "Up to 50kg per item" },
        { label: "Length", value: "Up to 28 feet trucks" },
        { label: "Height Adjustment", value: "2000-3200mm discharge" },
        { label: "Power", value: "3HP, 3 Phase" },
        { label: "Features", value: "Slider bed design" },
        { label: "Safety", value: "Side rails, headlamps" },
        { label: "Mobility", value: "Single person operation" },
        { label: "Time Saving", value: "40% faster than manual" }
      ],
      clientDescription: [
        "Our truck loader has revolutionized our loading operations, reducing the time required by 40% compared to manual processes.",
        "The system can be operated by a single person and handles various materials safely with its slider bed design.",
        "It has significantly reduced our labor costs while improving loading efficiency and worker safety."
      ],
      contactButtonText: "Contact Us",
      onContactClick: () => {
        window.location.href = "/#contact";
      }
    },
    {
      title: "Bag Stacker Price Starting From ₹6,75,000 (Negotiable)",
      price: "₹6,75,000",
      priceNote: "(Negotiable)",
      videoSrc: "/videos/bag-stacker.mp4",
      videoThumbnail: "/images/bag-stacker-thumb.jpg",
      specifications: [
        { label: "Material Moved", value: "bags, sacks" },
        { label: "Design", value: "Hydraulic Bag Stacker" },
        { label: "Stacking Range", value: "Floor to ceiling" },
        { label: "Construction", value: "Square tube structure" },
        { label: "Belt Type", value: "Chevron belt for gripping" },
        { label: "Control", value: "Manual or motor-controlled" },
        { label: "Mobility", value: "Chassis with tires" },
        { label: "Applications", value: "Cereals, sugar, grain bags" },
        { label: "Labor Reduction", value: "Significant cost savings" },
        { label: "Space Efficiency", value: "Optimized storage" }
      ],
      clientDescription: [
        "Our bag stacker has transformed our warehouse operations by enabling efficient stacking from floor to ceiling.",
        "The hydraulic system allows precise height adjustment while the chevron belt ensures secure bag handling.",
        "This system has reduced our labor costs significantly while maximizing our storage space utilization."
      ],
      contactButtonText: "Get Quote",
      onContactClick: () => {
        window.location.href = "/#contact";
      }
    }
  ];

  return (
    <ProductLayout>
      <main className="pt-16 bg-background">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800 text-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Conveyor System <span className="text-primary">Pricing</span>
            </h1>
            <p className="text-xl text-foreground max-w-3xl mx-auto">
              Transparent pricing for our complete range of conveyor systems. 
              All prices are negotiable and customizable based on your specific requirements.
            </p>
          </div>
        </section>

        {/* Pricing Grid */}
        <PricingGrid
          title="Our Conveyor Solutions & Pricing"
          subtitle="Explore our range of conveyor systems with competitive pricing. Each system is designed for specific applications and can be customized to meet your exact requirements."
          pricingData={pricingData}
          columns={2}
          gap={8}
        />

        {/* Additional Information */}
        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Why Choose Vivian Conveyors?
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-red-600">💰</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Competitive Pricing</h3>
                <p className="text-foreground">All our prices are negotiable and we offer the best value for money in the industry.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-red-600">🔧</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Custom Solutions</h3>
                <p className="text-foreground">Every system can be customized to meet your specific operational requirements.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-red-600">🛠️</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Complete Support</h3>
                <p className="text-foreground">From installation to maintenance, we provide comprehensive support throughout.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </ProductLayout>
  );
};

export default Pricing;
