import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import tractorConveyorBg from "@/assets/tractor conveyor.png";
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes, Lightbulb, Move, Timer, Layers, DollarSign, TrendingUp, Maximize, Grip, ArrowUpDown, RotateCcw, Zap as Lightning, Shuffle, TrendingUp as InclineIcon, TrendingDown as DeclineIcon, Mountain, ArrowDown, ArrowUp, Building, Repeat, Droplets, Pickaxe, ArrowRight, Train, Gauge, Eye, Cog as GearIcon, Tractor } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProductLayout from '../../components/ProductLayout';
import ProductHero from '../../components/ProductHero';
import ProductFeaturesSection from '../../components/ProductFeaturesSection';
import NotableTechnicalFeatures from '../../components/NotableTechnicalFeatures';
import TechnicalSpecsGrid from '../../components/TechnicalSpecsGrid';
import ShowcaseSection from '../../components/ShowcaseSection';
import ProcessSection from '../../components/ProcessSection';
import IndustriesSection from '../../components/IndustriesSection';
import ApplicationsSection from '../../components/ApplicationsSection';
import FAQSection from '../../components/FAQSection';
import VideoPreview from '../../components/VideoPreview';

// Data for Tractor Conveyor
const features = [
  'Self-driven & easy maneuvering with tractor attachment',
  'High capacity: 1800 bags/boxes per hour',
  'Variable elevation angle with hydraulic cylinder support',
  'No external power supply required - tractor powered',
  'All safety features included for secure operation',
  'Minimal maintenance cost and easy servicing'
];

const technicalFeatures = [
  {
    label: "Capacity",
    value: "1800 bags/boxes per hour"
  },
  {
    label: "Power Source",
    value: "Tractor PTO driven - no external power"
  },
  {
    label: "Mobility",
    value: "Self-driven with easy maneuvering"
  },
  {
    label: "Elevation Control",
    value: "Variable angle with hydraulic cylinder"
  }
];

const specifications = [
  {
    label: "Model Name",
    value: "Vivian Tractor Mounted Belt Conveyor"
  },
  {
    label: "Capacity",
    value: "1800 bags/boxes per hour"
  },
  {
    label: "Power Source",
    value: "Tractor PTO (Power Take Off)"
  },
  {
    label: "Mobility",
    value: "Tractor mounted - self-driven"
  },
  {
    label: "Elevation System",
    value: "Hydraulic cylinder for angle adjustment"
  },
  {
    label: "Belt Design",
    value: "Heavy-duty conveyor belt with frame"
  },
  {
    label: "Control System",
    value: "Remote operation from tractor cab"
  },
  {
    label: "Safety Features",
    value: "Complete safety package included"
  },
  {
    label: "Maintenance",
    value: "Minimal maintenance requirements"
  },
  {
    label: "Applications",
    value: "Bags, grains, bulk materials loading"
  },
  {
    label: "Construction",
    value: "Heavy-duty steel with weather protection"
  }
];

const whyChooseFeatures = [
  {
    icon: <Tractor className="text-primary" size={40} />,
    title: "Self-Driven Operation",
    description: "Tractor-mounted system with easy maneuvering and no external power requirements"
  },
  {
    icon: <Gauge className="text-primary" size={40} />,
    title: "High Capacity",
    description: "Handle up to 1800 bags/boxes per hour for efficient bulk material loading operations"
  },
  {
    icon: <ArrowUpDown className="text-primary" size={40} />,
    title: "Variable Elevation",
    description: "Hydraulic cylinder support allows variable elevation angle adjustment for different loading heights"
  },
  {
    icon: <Shield className="text-primary" size={40} />,
    title: "Complete Safety",
    description: "All safety features included with minimal maintenance cost for reliable operations"
  }
];

const processSteps = [
  {
    title: "Assessment",
    subtitle: "Site & Requirement Analysis",
    icon: <Clipboard className="text-primary" size={48} />,
    description: "We analyze your site conditions, material types, loading requirements, and tractor specifications to design the optimal conveyor system.",
    activities: [
      "Site Survey",
      "Material Analysis",
      "Capacity Planning",
      "Tractor Compatibility"
    ]
  },
  {
    title: "Design",
    subtitle: "Custom Engineering",
    icon: <Cog className="text-primary" size={48} />,
    description: "Our engineering team designs a custom tractor-mounted conveyor system tailored to your specific requirements and operational needs.",
    activities: [
      "Custom Design",
      "Safety Integration",
      "Hydraulic System",
      "Control Configuration"
    ]
  },
  {
    title: "Implementation",
    subtitle: "Installation & Training",
    icon: <Wrench className="text-primary" size={48} />,
    description: "Professional installation with comprehensive operator training and ongoing support for optimal performance.",
    activities: [
      "System Installation",
      "Operator Training",
      "Safety Briefing",
      "Maintenance Support"
    ]
  }
];

const industriesData = [
  {
    title: "Agriculture",
    icon: <Wheat className="text-primary" size={48} />,
    description: "Loading harvested crops, seeds, grains, and agricultural products onto trucks or storage facilities.",
    features: ["Crop Loading", "Grain Handling", "Seed Distribution"]
  },
  {
    title: "Construction",
    icon: <Building2 className="text-primary" size={48} />,
    description: "Transporting construction materials like sand, gravel, concrete to different areas on construction sites.",
    features: ["Material Transport", "Site Mobility", "Bulk Loading"]
  },
  {
    title: "Mining",
    icon: <Pickaxe className="text-primary" size={48} />,
    description: "Transporting extracted materials from mining sites to processing or transport areas efficiently.",
    features: ["Ore Transport", "Heavy Materials", "Site Access"]
  },
  {
    title: "Fertilizer Distribution",
    icon: <Factory className="text-primary" size={48} />,
    description: "Loading bags of fertilizers onto trucks for distribution to farms and agricultural fields.",
    features: ["Bag Loading", "Distribution", "Field Access"]
  },
  {
    title: "Landscaping",
    icon: <Mountain className="text-primary" size={48} />,
    description: "Moving soil, mulch, rocks, and other landscaping materials to desired locations efficiently.",
    features: ["Material Placement", "Site Access", "Terrain Handling"]
  },
  {
    title: "Waste Management",
    icon: <Recycle className="text-primary" size={48} />,
    description: "Transporting waste materials to collection points or disposal areas with mobile convenience.",
    features: ["Waste Transport", "Collection", "Disposal Loading"]
  }
];

const additionalIndustriesData = [
  "Grain Handling Facilities",
  "Feed Mills",
  "Bulk Material Processing",
  "Port Operations",
  "Logistics & Distribution",
  "Material Recovery"
];

const applicationsData = [
  {
    title: "Bags Loading",
    icon: <Package size={48} />,
    description: "Efficient loading of bags containing agricultural products, fertilizers, seeds, and bulk goods"
  },
  {
    title: "Field-to-Storage Transport",
    icon: <Warehouse size={48} />,
    description: "Direct transportation from field locations to storage facilities or processing areas"
  },
  {
    title: "Truck Loading",
    icon: <Truck size={48} />,
    description: "Loading materials onto trucks and trailers with adjustable height and angle capabilities"
  },
  {
    title: "Bulk Material Handling",
    icon: <Boxes size={48} />,
    description: "Handle various bulk materials including grains, aggregates, construction materials, and more"
  },
  {
    title: "Remote Site Access",
    icon: <Move size={48} />,
    description: "Access remote or difficult terrain areas where traditional conveyors cannot operate"
  }
];

const bottomSectionData = {
  title: "Advanced Tractor-Mounted Conveyor Technology",
  description: "Our tractor-mounted belt conveyors provide unmatched versatility and efficiency for material handling across diverse industries. With self-driven operation, high capacity handling of 1800 bags per hour, and variable elevation control, these systems eliminate the need for external power while delivering reliable performance. From agricultural loading to construction site material transport, our tractor conveyors offer the perfect solution for mobile material handling needs."
};

const faqData = [
  {
    question: "What capacity can the tractor conveyor handle?",
    answer: "Our tractor-mounted conveyor system can handle up to 1800 bags or boxes per hour, making it highly efficient for bulk material loading operations across various industries."
  },
  {
    question: "Does the system require external power supply?",
    answer: "No, the tractor conveyor is powered directly by the tractor's PTO (Power Take Off) system, eliminating the need for external power supply and making it completely self-sufficient."
  },
  {
    question: "How is the elevation angle controlled?",
    answer: "The system features a hydraulic cylinder that allows variable elevation angle adjustment, enabling optimal loading heights for different trucks, trailers, or storage facilities."
  },
  {
    question: "What safety features are included?",
    answer: "All safety features are included in the system design, ensuring secure operation during material handling. The system is designed with operator safety and equipment protection as top priorities."
  },
  {
    question: "What maintenance is required?",
    answer: "The tractor conveyor is designed for minimal maintenance cost with easy servicing. Regular basic maintenance includes belt inspection, hydraulic system checks, and lubrication of moving parts."
  }
];

const TractorConveyor = () => {
  const [activeTab, setActiveTab] = React.useState(0);

  return (
    <ProductLayout>
      <Helmet>
        <title>Tractor Conveyor</title>
        <meta name="description" content="A tractor conveyor is a specialized equipment that uses a tractor as the base to transport materials or goods via a conveyor belt system." />
        <meta name="keywords" content="Tractor Conveyor" />
      </Helmet>
      <main className="pt-0 bg-background">
        <ProductHero
          title="Tractor Conveyor"
          subtitle="Systems"
          description="Mobile tractor-mounted conveyor solutions for agricultural and field operations. Our tractor conveyors provide portable material handling with easy attachment, efficient transportation, and versatile positioning for farming, construction, and outdoor industrial applications."
          backgroundImage={tractorConveyorBg}
          brochure={"https://vivianindia.in/wp-content/uploads/2025/11/Vivian-Tractor-Conveyor.pdf"}
        />
        
        {/* Video Gallery Section */}
        <section className="py-16 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-6">Product Videos</h2>
              <p className="text-xl text-foreground max-w-3xl mx-auto">
                Watch our tractor conveyors in action across various material handling applications
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "https://vivianconveyors.in/wp-content/uploads/2025/04/Tractor-Covnveyor-1.mp4",
                "https://vivianconveyors.in/wp-content/uploads/2025/04/Tractor-Conveyor-2.mp4",
                "https://vivianconveyors.in/wp-content/uploads/2025/04/Tractor-Conveyor-3.mp4"
              ].map((videoUrl, index) => (
                <div key={index} className="bg-card rounded-lg overflow-hidden border border-border hover:border-primary transition-colors duration-300 relative h-48">
                  <VideoPreview
                    video={videoUrl}
                    image="https://cdn-ildepmh.nitrocdn.com/urwRYULOIQxxJuPXPJHqahypnwpnhLsv/assets/images/optimized/rev-38a090e/https://vivianconveyors.in/wp-content/uploads/2024/01/telescopic-conveyor.jpeg"
                    alt={`Tractor Conveyor Video ${index + 1}`}
                    className="w-full h-full object-cover"
                    videoStart={3}
                    videoEnd={8}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Why Choose Section */}
        <section className="py-10 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProductFeaturesSection
              product="Tractor Conveyor System"
              heading="Why Choose Our Tractor Conveyor?"
              description="Self-driven mobile conveyor system with high capacity handling, variable elevation control, and complete independence from external power sources."
              features={whyChooseFeatures}
            />
            <NotableTechnicalFeatures
              title="Notable Technical Features"
              features={technicalFeatures}
            />
          </div>
        </section>

        {/* Technical Specifications */}
        <section className="py-16 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-6">
                Technical Specifications
              </h2>
            </div>

            <TechnicalSpecsGrid specifications={specifications} />
          </div>
        </section>

        <ShowcaseSection
          title="Product Showcase"
          subtitle="Explore our comprehensive tractor-mounted conveyor solutions"
          tabs={["Overview", "Features", "Applications"]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        >
          {activeTab === 0 && (
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">Tractor-Mounted Belt Conveyor Systems</h3>
              <p className="text-foreground mb-4">
                Our tractor-mounted belt conveyor is a specialized material handling system where a conveyor belt is securely attached to a tractor. This setup allows for efficient transportation of various materials over distances and terrains that might not be easily accessible by traditional conveyor systems.
              </p>
              <p className="text-foreground text-sm">
                With capacity to handle 1800 bags/boxes per hour, variable elevation control, and no external power requirements, these systems are perfect for agricultural, construction, and industrial applications.
              </p>
            </div>
          )}
          {activeTab === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Key Features</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Self-Driven Operation</b><br /><span className="text-foreground text-sm">Easy maneuvering with tractor attachment</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>High Capacity</b><br /><span className="text-foreground text-sm">1800 bags/boxes per hour handling</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Variable Elevation</b><br /><span className="text-foreground text-sm">Hydraulic cylinder angle adjustment</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>No External Power</b><br /><span className="text-foreground text-sm">Tractor PTO powered system</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Complete Safety</b><br /><span className="text-foreground text-sm">All safety features included</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Low Maintenance</b><br /><span className="text-foreground text-sm">Minimal maintenance requirements</span></span></li>
                </ul>
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Applications</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Agricultural Loading</b><br /><span className="text-foreground text-sm">Crops, grains, seeds transport</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Construction Materials</b><br /><span className="text-foreground text-sm">Sand, gravel, concrete transport</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Mining Operations</b><br /><span className="text-foreground text-sm">Extracted materials transport</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Fertilizer Distribution</b><br /><span className="text-foreground text-sm">Bag loading and distribution</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Landscaping Projects</b><br /><span className="text-foreground text-sm">Soil, mulch, rocks placement</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Waste Management</b><br /><span className="text-foreground text-sm">Waste transport and collection</span></span></li>
                </ul>
              </div>
            </div>
          )}
        </ShowcaseSection>

        {/* How We Work Process Section */}
        <ProcessSection
          title="How We Work"
          subtitle="Our systematic approach ensures optimal tractor conveyor solutions from assessment to implementation with ongoing support."
          steps={processSteps}
          background="darker"
        />

        {/* Industries We Serve Section */}
        <IndustriesSection
          title="Industries We Serve"
          subtitle="Providing versatile tractor-mounted conveyor solutions across industries requiring mobile material handling capabilities."
          industries={industriesData}
          additionalIndustries={additionalIndustriesData}
          background="dark"
        />

        {/* Applications Section */}
        <ApplicationsSection
          title="Applications of"
          productName="Tractor Conveyor Systems"
          subtitle="Comprehensive mobile solutions for diverse material handling needs"
          applications={applicationsData}
          bottomSection={bottomSectionData}
          background="darker"
        />

        {/* SEO Content Section */}
        <section className="py-16 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              
              {/* Left Column - Main Content */}
              <div className="space-y-8">
                <div className="bg-background p-8 rounded-lg">
                  <h2 className="text-3xl font-bold text-foreground mb-6">
                    TRACTOR-MOUNTED BELT CONVEYOR
                  </h2>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-foreground mb-4">
                      A tractor-mounted belt conveyor is a specific type of material handling system where a conveyor belt is attached to a tractor or other similar vehicle. This setup allows for efficient transportation of various materials or products over distances and terrains that might not be easily accessible by traditional conveyor systems.
                    </p>
                    <p className="text-foreground mb-4">
                      Tractor-mounted belt conveyors are commonly used in agricultural, construction, and industrial settings for tasks like loading and unloading, field-to-storage transportation, and more.
                    </p>
                    
                    <h4 className="text-xl font-bold text-foreground mb-4">Key Features:</h4>
                    <ul className="text-foreground space-y-2 mb-6">
                      <li>• <strong>Belt Conveyor Design:</strong> The conveyor system consists of a conveyor belt that moves along a frame or structure, allowing items placed on the belt to be transported from one point to another.</li>
                      <li>• <strong>Attachment to a Tractor:</strong> The conveyor system is securely attached to the tractor or vehicle, typically at the rear end. It can be raised, lowered, and adjusted as needed.</li>
                      <li>• <strong>Versatility:</strong> Tractor-mounted belt conveyors are versatile, as they can transport a wide range of materials, including crops, grains, aggregates, construction materials, and more.</li>
                      <li>• <strong>Adjustability:</strong> Some tractor-mounted belt conveyors offer adjustable features, such as adjustable incline angles or speed settings.</li>
                      <li>• <strong>Remote Operation:</strong> Depending on the setup, the conveyor may be controlled by an operator from the tractor's cab.</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-background p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-foreground mb-6">
                    APPLICATIONS
                  </h3>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-foreground mb-4">
                      Applications of tractor-mounted belt conveyors include:
                    </p>
                    <ul className="text-foreground space-y-2 mb-6">
                      <li>• <strong>Agriculture:</strong> These conveyors are often used in agriculture for tasks such as loading harvested crops onto trucks, transferring grains to storage facilities, and distributing feed to livestock.</li>
                      <li>• <strong>Construction:</strong> Tractor-mounted belt conveyors can be used to transport construction materials, like sand, gravel, or concrete, to different areas on a construction site.</li>
                      <li>• <strong>Mining:</strong> In mining operations, these conveyors can transport extracted materials from the mining site to processing or transport areas.</li>
                      <li>• <strong>Landscaping:</strong> They can assist in landscaping projects by moving soil, mulch, rocks, and other materials to desired locations.</li>
                      <li>• <strong>Waste Management:</strong> Tractor-mounted belt conveyors can help transport waste materials to collection points or disposal areas.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right Column - Features & Specifications */}
              <div className="space-y-8">
                <div className="bg-background p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-foreground mb-6">
                    Features of Tractor Conveyor
                  </h3>
                  <ul className="text-foreground space-y-3">
                    <li>• <strong>Self-driven & easy maneuvering</strong></li>
                    <li>• <strong>Capacity to convey 1800 Bags/box per hour</strong></li>
                    <li>• <strong>Variable elevation angle change, supported with hydraulic cylinder</strong></li>
                    <li>• <strong>No external power supply required</strong></li>
                    <li>• <strong>All Safety features included</strong></li>
                    <li>• <strong>Minimal maintenance cost</strong></li>
                  </ul>
                </div>

                <div className="bg-background p-8 rounded-lg">
                  <h4 className="text-xl font-bold text-foreground mb-4">
                    Bags Loading System
                  </h4>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-foreground mb-4">
                      A tractor-mounted belt conveyor for bags loading is a specialized material handling system designed to load bags of various materials, such as agricultural products, fertilizers, seeds, grains, and other bulk goods, onto trucks, trailers, or storage areas.
                    </p>
                    <p className="text-foreground mb-4">
                      This setup simplifies and speeds up the process of loading bulk materials while also reducing manual labor.
                    </p>
                  </div>
                </div>

                <div className="bg-background p-8 rounded-lg">
                  <h4 className="text-xl font-bold text-foreground mb-4">
                    Key Characteristics
                  </h4>
                  <ul className="text-foreground space-y-2">
                    <li>• <strong>Bags Handling:</strong> Designed to accommodate bags of various sizes and weights</li>
                    <li>• <strong>Adjustability:</strong> Adjustable height and inclination angle for different loading scenarios</li>
                    <li>• <strong>Speed Control:</strong> Adjustable speed settings for optimal loading without damage</li>
                    <li>• <strong>Remote Operation:</strong> Control from tractor cab for operator convenience</li>
                    <li>• <strong>Safety Focus:</strong> Proper training and maintenance protocols for safe operation</li>
                  </ul>
                </div>

                <div className="bg-background p-8 rounded-lg">
                  <h4 className="text-xl font-bold text-foreground mb-4">
                    Safety & Maintenance
                  </h4>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-foreground mb-4">
                      Safety, proper training, and maintenance are paramount when using tractor-mounted belt conveyors for bags loading. The system must be designed to handle the weight and characteristics of the bags, and operators should follow safety protocols to prevent accidents during the loading process.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Common questions about our tractor-mounted conveyor systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready to Enhance Your Material Handling?",
            subtitle: "Get a custom quote for your tractor conveyor requirements today.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
          contactInfo={{
            phone: "+91 98765 43210",
            email: "info@vivianconveyors.com",
            location: "Mumbai, India"
          }}
          background="dark"
        />

      </main>
    </ProductLayout>
  );
};

export default TractorConveyor;
