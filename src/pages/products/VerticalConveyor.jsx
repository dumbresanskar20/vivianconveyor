import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import verticalConveyorBg from "@/assets/Vetical Conveyor.png";
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes, Lightbulb, Move, Timer, Layers, DollarSign, TrendingUp, Maximize, Grip, ArrowUpDown, RotateCcw, Zap as Lightning, Shuffle, TrendingUp as InclineIcon, TrendingDown as DeclineIcon, Mountain, ArrowDown, ArrowUp, Building } from 'lucide-react';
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
import VideoGallery from '../../components/VideoGallery';
import CTASection from '../../components/CtaSection';

// Data for Vertical Conveyor
const features = [
  'Continuous vertical transportation between multiple floors',
  'Space-saving design eliminating need for multiple elevators',
  'Reciprocating platform system for small loads up to 50kg',
  'Bucket conveyor system for bulk materials handling',
  'Bag handling capacity with orientation and stability features',
  'Integration with other bag handling and sorting systems'
];

const technicalFeatures = [
  {
    label: "Transport Type",
    value: "Continuous vertical movement"
  },
  {
    label: "Load Capacity",
    value: "Up to 50kg for reciprocating systems"
  },
  {
    label: "Space Efficiency",
    value: "Minimal footprint, maximum height"
  },
  {
    label: "Integration",
    value: "Seamless workflow integration"
  }
];

const specifications = [
  {
    label: "System Type",
    value: "Continuous Vertical Conveyor (VCC)"
  },
  {
    label: "Alternative Names",
    value: "Vertical Reciprocating Pallet Conveyor"
  },
  {
    label: "Load Capacity",
    value: "Up to 50kg (reciprocating type)"
  },
  {
    label: "Transport Direction",
    value: "Vertical between floors/levels"
  },
  {
    label: "Platform Type",
    value: "Reciprocating platform/carriage"
  },
  {
    label: "Track System",
    value: "Vertical track with guided movement"
  },
  {
    label: "Bulk Material Option",
    value: "Bucket conveyor with chain/belt"
  },
  {
    label: "Safety Features",
    value: "Emergency stops, guards, interlocks"
  },
  {
    label: "Integration",
    value: "Compatible with bag handling systems"
  }
];

const whyChooseFeatures = [
  {
    icon: <Building className="text-primary" size={40} />,
    title: "Space Optimization",
    description: "Saves valuable floor space while providing continuous vertical material flow between floors"
  },
  {
    icon: <ArrowUpDown className="text-primary" size={40} />,
    title: "Continuous Flow",
    description: "Eliminates need for multiple elevators, providing seamless vertical transportation"
  },
  {
    icon: <Package className="text-primary" size={40} />,
    title: "Versatile Handling",
    description: "Handles various materials from small bags to bulk goods with specialized configurations"
  },
  {
    icon: <Shield className="text-primary" size={40} />,
    title: "Safe Operation",
    description: "Advanced safety features including emergency stops, guards, and stability controls"
  }
];

const processSteps = [
  {
    title: "Assessment",
    subtitle: "Vertical Flow Analysis",
    icon: <Clipboard className="text-primary" size={48} />,
    description: "We analyze your facility's vertical transportation needs, floor layouts, and material handling requirements to design optimal solutions.",
    activities: [
      "Floor Layout Analysis",
      "Load Requirements",
      "Space Constraints",
      "Integration Planning"
    ]
  },
  {
    title: "Design",
    subtitle: "Custom Engineering",
    icon: <Cog className="text-primary" size={48} />,
    description: "Our engineering team designs custom vertical conveyor systems with appropriate safety features and integration capabilities.",
    activities: [
      "Custom Design",
      "Safety Integration",
      "Load Calculations",
      "System Optimization"
    ]
  },
  {
    title: "Implementation",
    subtitle: "Installation & Training",
    icon: <Wrench className="text-primary" size={48} />,
    description: "Professional installation with comprehensive safety training and integration with existing material handling systems.",
    activities: [
      "Professional Installation",
      "Safety Training",
      "System Integration",
      "Performance Testing"
    ]
  }
];

const industriesData = [
  {
    title: "Manufacturing",
    icon: <Factory className="text-primary" size={48} />,
    description: "Manufacturing facilities requiring efficient vertical material flow between production floors.",
    features: ["Multi-Floor Production", "Continuous Flow", "Space Efficiency"]
  },
  {
    title: "Distribution Centers",
    icon: <Warehouse className="text-primary" size={48} />,
    description: "Distribution centers with multi-level storage and sorting requirements.",
    features: ["Multi-Level Storage", "Fast Processing", "Automated Flow"]
  },
  {
    title: "Warehouses",
    icon: <Package className="text-primary" size={48} />,
    description: "Warehouse operations requiring vertical material movement between storage levels.",
    features: ["Vertical Storage", "Inventory Management", "Space Optimization"]
  },
  {
    title: "Airports",
    icon: <Plane className="text-primary" size={48} />,
    description: "Airport baggage handling systems with multi-level terminal requirements.",
    features: ["Baggage Handling", "High Volume", "Continuous Operation"]
  },
  {
    title: "Logistics Centers",
    icon: <Truck className="text-primary" size={48} />,
    description: "Logistics facilities requiring efficient vertical transportation of goods and packages.",
    features: ["Package Handling", "Multi-Level Sorting", "Fast Throughput"]
  },
  {
    title: "Food Processing",
    icon: <Utensils className="text-primary" size={48} />,
    description: "Food processing plants with vertical material flow requirements between processing levels.",
    features: ["Food Safety", "Gentle Handling", "Hygienic Design"]
  }
];

const additionalIndustriesData = [
  "Pharmaceutical Manufacturing",
  "Automotive Assembly",
  "Textile & Garment Industry",
  "Chemical Processing",
  "Electronics Manufacturing",
  "Recycling Facilities"
];

const applicationsData = [
  {
    title: "Reciprocating Systems",
    icon: <ArrowUpDown size={48} />,
    description: "Platform-based systems for small loads and items up to 50kg capacity"
  },
  {
    title: "Bucket Conveyors",
    icon: <Package size={48} />,
    description: "Chain or belt-driven bucket systems for bulk materials like grains and granules"
  },
  {
    title: "Bag Transportation",
    icon: <Box size={48} />,
    description: "Specialized systems for vertical bag handling with orientation and stability control"
  },
  {
    title: "Multi-Floor Integration",
    icon: <Building size={48} />,
    description: "Seamless integration between multiple building levels and production floors"
  },
  {
    title: "Continuous Flow",
    icon: <RotateCcw size={48} />,
    description: "Uninterrupted vertical material flow eliminating bottlenecks and delays"
  }
];

const bottomSectionData = {
  title: "Efficient Vertical Material Flow",
  description: "Vertical conveyors provide space-saving solutions for transporting materials between different levels in buildings and production facilities. With continuous vertical movement capabilities, they eliminate the need for multiple elevators while ensuring efficient material flow. These systems are essential for modern multi-level facilities requiring seamless vertical transportation of goods, from small packages to bulk materials."
};

const faqData = [
  {
    question: "What's the difference between VCC and traditional elevators?",
    answer: "Vertical Continuous Conveyors (VCC) provide continuous material flow without stopping, unlike traditional elevators. They're designed for constant operation and can handle multiple items simultaneously, making them more efficient for high-volume material handling."
  },
  {
    question: "What load capacity can vertical conveyors handle?",
    answer: "Reciprocating vertical conveyors typically handle loads up to 50kg for small items. For bulk materials, bucket conveyors can handle much larger capacities depending on the specific design and application requirements."
  },
  {
    question: "What key features should I consider for bag handling conveyors?",
    answer: "Key considerations include bag handling capacity for different sizes and weights, speed and throughput requirements, bag orientation and stability features, safety mechanisms like emergency stops and guards, and integration capabilities with other bag handling systems."
  },
  {
    question: "How do vertical conveyors ensure bag stability during transport?",
    answer: "Vertical conveyors for bags include features such as side guides, stabilizing mechanisms, and gentle handling methods to maintain bag orientation and prevent damage or spills during vertical transportation."
  },
  {
    question: "Can vertical conveyors be integrated with existing systems?",
    answer: "Yes, vertical conveyors can be seamlessly integrated with other material handling systems including bagging machines, bag sealers, sorting systems, and automated workflows to create comprehensive handling solutions."
  },
  {
    question: "What factors should I consider when selecting a vertical conveyor?",
    answer: "Essential factors include bag dimensions and weight requirements, speed and throughput needs, available space, specific bag handling process requirements, and integration with existing systems. Consulting with our conveyor specialists helps ensure the most suitable solution."
  }
];

const VerticalConveyor = () => {
  const [activeTab, setActiveTab] = React.useState(0);

  return (
    <ProductLayout>
      <Helmet>
        <title>Vertical Conveyor</title>
        <meta name="description" content="Space-efficient vertical conveyor systems for multi-level material handling with continuous flow and robust safety features." />
        <meta name="keywords" content="vertical conveyor" />
      </Helmet>
      <main className="pt-0 bg-background">
        <ProductHero
          title="Vertical Conveyor"
          subtitle=""
          description="Space-efficient vertical material handling solutions. Our vertical conveyors provide reliable upward transportation of materials with minimal floor space requirements, high capacity operation, and robust construction for continuous industrial applications."
          backgroundImage={verticalConveyorBg}
        />
        
        <VideoGallery
          videos={[
            "https://vivianconveyors.in/wp-content/uploads/2025/07/WhatsApp-Video-2025-07-13-at-14.11.23.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/07/WhatsApp-Video-2025-07-13-at-14.11.23-1.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/07/WhatsApp-Video-2025-07-16-at-16.47.57.mp4"
          ]}
          title="Product Videos"
          subtitle="Watch our vertical continuous conveyors in action for efficient multi-level material handling"
          altPrefix="Vertical Conveyor Video"
        />

        {/* SEO Content Section */}
        <section className="py-16 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  Vertical Continuous Conveyor (VCC): Space-Efficient Material Handling
                </h2>
                <div className="prose prose-lg text-foreground space-y-4">
                  <p>
                    A continuous vertical conveyor, or VCC (Vertical Continuous Conveyor), is a specialized conveyor 
                    system designed to transport materials or goods vertically between different levels or floors in 
                    buildings and production facilities. Unlike traditional conveyors that move materials horizontally 
                    or at an incline, VCC systems are specifically engineered for vertical transportation.
                  </p>
                  <p>
                    The primary purpose of a continuous vertical conveyor is to save valuable space and provide 
                    continuous flow of materials or products between floors, eliminating the need for multiple 
                    elevators or lifts. This makes them ideal for manufacturing facilities, distribution centers, 
                    warehouses, and airports where efficient vertical movement of goods is essential.
                  </p>
                  <p>
                    Our vertical conveyors come in different configurations including reciprocating vertical conveyors 
                    for loads up to 50kg, bucket conveyors for bulk materials like grains and granular materials, 
                    and specialized bag conveyors designed specifically for transporting bags or sacks vertically 
                    between facility levels.
                  </p>
                  <p>
                    Safety and reliability are paramount in our VCC designs. Each system includes comprehensive 
                    safety features such as emergency stop buttons, protective guards, safety interlocks, and 
                    bag orientation stability mechanisms to ensure safe operation and prevent accidents.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground mb-4">Key Benefits & Features</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Space Optimization</h4>
                      <p className="text-foreground text-sm">Minimal footprint design maximizes vertical space utilization</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Continuous Flow</h4>
                      <p className="text-foreground text-sm">Eliminates bottlenecks with uninterrupted vertical material movement</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Versatile Handling</h4>
                      <p className="text-foreground text-sm">Handles bags, bulk materials, and small loads with specialized configurations</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Safety Features</h4>
                      <p className="text-foreground text-sm">Emergency stops, guards, interlocks, and stability controls</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">System Integration</h4>
                      <p className="text-foreground text-sm">Seamless integration with bagging machines, sealers, and sorting systems</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Bag Stability</h4>
                      <p className="text-foreground text-sm">Side guides and stabilizing mechanisms maintain bag orientation</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Why Choose Section */}
        <section className="py-10 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProductFeaturesSection
              product="Vertical Conveyor"
              heading="Why Choose Our Vertical Conveyor?"
              description="Maximize your vertical space efficiency with our innovative vertical conveyor systems. Designed for reliable multi-floor material transportation."
              features={whyChooseFeatures}
            />
            <NotableTechnicalFeatures
              title="Notable Technical Features"
              features={technicalFeatures}
            />
          </div>
        </section>

        <CTASection 
          ctaSection={{
            title: "Optimize Your Vertical Material Flow?",
            subtitle: "Get a custom vertical conveyor solution for your multi-floor operations.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />


        <ShowcaseSection
          title="Product Showcase"
          subtitle="Explore the capabilities and configurations of our vertical conveyor systems"
          tabs={["Overview", "Types", "Applications"]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        >
          {activeTab === 0 && (
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">What is a Vertical Conveyor?</h3>
              <p className="text-foreground mb-4">
                A continuous vertical conveyor (VCC) or vertical reciprocating pallet conveyor is specifically designed for vertical transportation of materials between different levels or floors. Unlike traditional horizontal conveyors, these systems move materials vertically, providing space-efficient solutions for multi-level facilities.
              </p>
              <p className="text-foreground text-sm">
                The primary purpose is to save space and provide continuous flow of materials between floors, eliminating the need for multiple elevators or lifts.
              </p>
            </div>
          )}
          {activeTab === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Types of Vertical Conveyors</h3>
              <div className="grid md:grid-cols-1 gap-8">
                <div className="space-y-6">
                  <div className="bg-card p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-foreground mb-3">1. Reciprocating Vertical Conveyor</h4>
                    <p className="text-foreground text-sm mb-2">
                      Also known as a reciprocating lift, this conveyor uses a platform or carriage that moves up and down along a vertical track. 
                      It is typically used for transporting small loads or items weighing up to 50 kg.
                    </p>
                  </div>
                  <div className="bg-card p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-foreground mb-3">2. Bucket Conveyor</h4>
                    <p className="text-foreground text-sm mb-2">
                      A bucket conveyor consists of buckets attached to a chain or belt that moves vertically within a casing. 
                      It is often used for bulk materials, such as grains, granular sand, etc.
                    </p>
                  </div>
                  <div className="bg-card p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-foreground mb-3">3. Vertical Conveyors for Bags</h4>
                    <p className="text-foreground text-sm mb-2">
                      Specifically designed to transport bags or sacks vertically between different levels or floors within a facility. 
                      These conveyors are commonly used in logistics, warehousing, airports, and manufacturing where vertical bag movement is required.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Key Applications</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Manufacturing</b><br /><span className="text-foreground text-sm">Multi-floor production facilities</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Distribution Centers</b><br /><span className="text-foreground text-sm">Multi-level storage and sorting</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Warehouses</b><br /><span className="text-foreground text-sm">Vertical storage optimization</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Airports</b><br /><span className="text-foreground text-sm">Baggage handling systems</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Logistics</b><br /><span className="text-foreground text-sm">Package and goods transportation</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Food Processing</b><br /><span className="text-foreground text-sm">Multi-level processing facilities</span></span></li>
                </ul>
              </div>
            </div>
          )}
        </ShowcaseSection>

        {/* How We Work Process Section */}
        <ProcessSection
          title="How We Work"
          subtitle="Our systematic approach ensures optimal vertical conveyor solutions tailored to your multi-level facility requirements and material handling needs."
          steps={processSteps}
          background="darker"
        />

        {/* Industries We Serve Section */}
        <IndustriesSection
          title="Industries We Serve"
          subtitle="Providing efficient vertical conveyor solutions across industries requiring space-saving multi-level material transportation systems."
          industries={industriesData}
          additionalIndustries={additionalIndustriesData}
          background="dark"
        />

        {/* Applications Section */}
        <ApplicationsSection
          title="Applications of"
          productName="Vertical Conveyors"
          subtitle="Space-efficient vertical transportation solutions for modern facilities"
          applications={applicationsData}
          bottomSection={bottomSectionData}
          background="darker"
        />

        {/* FAQ Section */}
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Common questions about our vertical conveyor systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready to Optimize Your Vertical Material Flow?",
            subtitle: "Get a custom quote for your vertical conveyor requirements today.",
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

export default VerticalConveyor;
