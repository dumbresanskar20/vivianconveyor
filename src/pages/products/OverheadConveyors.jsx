import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import overheadConveyorsImg from "@/assets/OverheadConveyors.jpg";
import ProductLayout from '../../components/ProductLayout';
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes, ArrowUp, Route, Eye, Navigation } from 'lucide-react';
import { Card } from '@/components/ui/card';
import ProductHero from '../../components/ProductHero';
import ProductFeaturesSection from '../../components/ProductFeaturesSection';
import NotableTechnicalFeatures from '../../components/NotableTechnicalFeatures';
import TechnicalSpecsGrid from '../../components/TechnicalSpecsGrid';
import ShowcaseSection from '../../components/ShowcaseSection';
import ProcessSection from '../../components/ProcessSection';
import IndustriesSection from '../../components/IndustriesSection';
import ApplicationsSection from '../../components/ApplicationsSection';
import FAQSection from '../../components/FAQSection';
import VideoGallerySection from '../../components/VideoGallerySection';
import PhotoGallerySection from '../../components/PhotoGallerySection';
import CTASection from '../../components/CtaSection';

const features = [
  'Elevated installation 3-4 meters above ground level',
  'Tailor-made design for factory and warehouse layouts',
  'Road crossing design for oversized vehicle clearance',
  'Continuous belt system for efficient material transport',
  'Safety features for pedestrian crossing applications',
  'Space-efficient overhead material handling solution',
];

const technicalFeatures = [
  {
    label: "Installation Height",
    value: "3-4 meters above ground"
  },
  {
    label: "Design Type",
    value: "Custom layout-specific systems"
  },
  {
    label: "Clearance",
    value: "Road crossing for oversized vehicles"
  },
  {
    label: "Operation",
    value: "Continuous belt with safety controls"
  },
];

const specifications = [
  {
    label: "Installation Height",
    value: "3-4 meters"
  },
  {
    label: "Belt Width",
    value: "500-2000 mm"
  },
  {
    label: "Capacity",
    value: "50-500 TPH"
  },
  {
    label: "Speed",
    value: "0.5-3.0 m/s"
  },
  {
    label: "Span Length",
    value: "Up to 100 meters"
  },
  {
    label: "Load Capacity",
    value: "100-1000 kg/m"
  },
];

const whyChooseFeatures = [
  {
    icon: <ArrowUp className="text-primary" size={40} />,
    title: "Space Optimization",
    description: "Elevated design maximizes floor space utilization"
  },
  {
    icon: <Route className="text-primary" size={40} />,
    title: "Flexible Routing",
    description: "Custom layouts adapted to facility requirements"
  },
  {
    icon: <Shield className="text-primary" size={40} />,
    title: "Safety Features",
    description: "Advanced safety systems for pedestrian applications"
  },
  {
    icon: <Navigation className="text-primary" size={40} />,
    title: "Traffic Management",
    description: "Efficient material and pedestrian flow control"
  }
];

const advantages = [
  'Maximizes floor space by utilizing overhead area',
  'Eliminates ground-level traffic interference',
  'Custom design for specific layout requirements',
  'Safe pedestrian crossing in high-traffic areas',
  'Continuous operation with minimal maintenance',
  'Suitable for oversized vehicle clearance requirements',
];

const applications = [
  'Factory and warehouse material handling systems',
  'Road crossing conveyors for pedestrian safety',
  'Airport and terminal passenger transport',
  'Event venues and high-traffic area management',
  'Industrial facility inter-building transport',
  'Urban infrastructure pedestrian solutions',
];

const types = [
  'Overhead Belt Conveyor Systems',
  'Road Crossing Belt Conveyors',
  'Pedestrian Crossing Conveyors',
  'Industrial Overhead Transport Systems',
];

const industries = [
  'Manufacturing & Warehousing',
  'Transportation & Logistics',
  'Urban Infrastructure',
  'Event Management',
  'Airport & Terminals',
  'Industrial Facilities',
];

const processSteps = [
  {
    title: "Site Assessment",
    subtitle: "Layout & Requirements Analysis",
    icon: <Clipboard className="text-primary" size={48} />,
    description: "Comprehensive evaluation of facility layout, clearance requirements, and traffic patterns for optimal overhead conveyor design.",
    activities: [
      "Site Survey",
      "Layout Analysis",
      "Clearance Requirements",
      "Traffic Pattern Study"
    ]
  },
  {
    title: "Custom Design",
    subtitle: "Tailor-Made Engineering",
    icon: <Cog className="text-primary" size={48} />,
    description: "Custom engineering design considering structural requirements, safety features, and operational parameters.",
    activities: [
      "Structural Design",
      "Safety System Integration",
      "Control System Design",
      "Installation Planning"
    ]
  },
  {
    title: "Manufacturing",
    subtitle: "Precision Fabrication",
    icon: <Factory className="text-primary" size={48} />,
    description: "High-quality manufacturing of overhead conveyor components with rigorous quality control and testing.",
    activities: [
      "Component Fabrication",
      "Structural Assembly",
      "Safety System Testing",
      "Quality Assurance"
    ]
  },
  {
    title: "Installation",
    subtitle: "Professional Setup",
    icon: <Settings className="text-primary" size={48} />,
    description: "Expert installation with proper structural support, safety system commissioning, and operator training.",
    activities: [
      "Structural Installation",
      "System Commissioning",
      "Safety Testing",
      "Operator Training"
    ]
  }
];

const industriesData = [
  {
    title: "Manufacturing & Warehousing",
    icon: <Factory className="text-primary" size={48} />,
    description: "Overhead material handling systems for efficient factory and warehouse operations with maximum floor space utilization.",
    features: ["Material Transport", "Space Optimization", "Production Efficiency"]
  },
  {
    title: "Transportation & Logistics",
    icon: <Truck className="text-primary" size={48} />,
    description: "Overhead conveyors for airports, terminals, and logistics facilities requiring efficient material and passenger flow.",
    features: ["Passenger Transport", "Baggage Handling", "Logistics Efficiency"]
  },
  {
    title: "Urban Infrastructure",
    icon: <Building2 className="text-primary" size={48} />,
    description: "Road crossing conveyors for safe pedestrian movement in urban environments and high-traffic areas.",
    features: ["Pedestrian Safety", "Traffic Management", "Urban Mobility"]
  },
  {
    title: "Event Management",
    icon: <Users className="text-primary" size={48} />,
    description: "Temporary and permanent overhead systems for managing large crowds at events and entertainment venues.",
    features: ["Crowd Management", "Safe Passage", "Event Logistics"]
  },
  {
    title: "Airport & Terminals",
    icon: <Plane className="text-primary" size={48} />,
    description: "Specialized overhead conveyors for passenger transport and baggage handling in aviation facilities.",
    features: ["Passenger Movement", "Baggage Systems", "Terminal Efficiency"]
  },
  {
    title: "Industrial Facilities",
    icon: <Warehouse className="text-primary" size={48} />,
    description: "Inter-building material transport systems for large industrial complexes and manufacturing facilities.",
    features: ["Inter-Building Transport", "Material Flow", "Industrial Efficiency"]
  }
];

const additionalIndustriesData = [
  "Shopping Malls & Retail Centers",
  "Healthcare Facilities",
  "Educational Institutions",
  "Sports & Entertainment Venues",
  "Public Transportation Hubs",
  "Government & Municipal Buildings"
];

const applicationsData = [
  {
    title: "Material Handling",
    icon: <Package size={48} />,
    description: "Overhead transport of materials in factories and warehouses"
  },
  {
    title: "Pedestrian Crossing",
    icon: <Users size={48} />,
    description: "Safe road crossing solutions for high-traffic areas"
  },
  {
    title: "Airport Systems",
    icon: <Plane size={48} />,
    description: "Passenger and baggage transport in aviation facilities"
  },
  {
    title: "Event Venues",
    icon: <Building2 size={48} />,
    description: "Crowd management and safe passage at large events"
  },
  {
    title: "Industrial Transport",
    icon: <Factory size={48} />,
    description: "Inter-building material transport in industrial complexes"
  },
  {
    title: "Urban Infrastructure",
    icon: <Route size={48} />,
    description: "Public transportation and pedestrian mobility solutions"
  }
];

const bottomSectionData = {
  title: "Innovative Overhead Transportation Solutions",
  description: "Overhead conveyors represent the future of space-efficient material handling and pedestrian transportation. By utilizing the overhead space, these systems maximize floor area utilization while providing safe, efficient transport solutions. From industrial material handling to urban pedestrian crossings, our overhead conveyor systems are custom-designed to meet specific requirements, incorporating advanced safety features and traffic management capabilities. These systems not only improve operational efficiency but also enhance safety in high-traffic environments."
};

const faqData = [
  {
    question: "What are the main advantages of overhead conveyor systems?",
    answer: "Overhead conveyors maximize floor space utilization, eliminate ground-level traffic interference, provide safe material transport above work areas, and can be custom-designed for specific facility layouts. They're ideal for facilities with limited floor space."
  },
  {
    question: "How do road crossing belt conveyors ensure pedestrian safety?",
    answer: "Road crossing conveyors include safety features like push-button activation, controlled speed matching pedestrian pace, flashing lights, audible signals, clear signage, and coordination with traffic management systems to ensure safe pedestrian crossing."
  },
  {
    question: "What structural requirements are needed for overhead conveyor installation?",
    answer: "Overhead conveyors require adequate structural support for the conveyor system, proper foundation for support columns, clearance height of 3-4 meters, and compliance with local building codes and safety regulations."
  },
  {
    question: "Can overhead conveyors be customized for specific facility layouts?",
    answer: "Yes, overhead conveyors are typically tailor-made systems designed to accommodate specific factory or warehouse layouts, including turns, elevation changes, and integration with existing infrastructure and equipment."
  },
  {
    question: "What maintenance is required for overhead conveyor systems?",
    answer: "Maintenance includes regular inspection of structural components, belt condition checks, lubrication of drive systems, safety system testing, and cleaning. The elevated position may require specialized access equipment for maintenance."
  },
  {
    question: "How do you ensure proper clearance for oversized vehicles?",
    answer: "Road crossing designs consider local traffic patterns, vehicle height requirements, and safety regulations. The system is designed with adequate clearance height and may include adjustable or retractable sections for oversized vehicle passage."
  }
];

const OverheadConveyors = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <ProductLayout>
      <Helmet>
        <title>Overhead Conveyor System manufacturers | best Overhead Conveyor | Vivian Conveyors</title>
        <meta name="description" content="Overhead conveyors offer flexibility in routing, allowing for complex layouts and customized paths to suit specific operational needs." />
        <meta name="keywords" content="Overhead Conveyor" />
      </Helmet>
      <main className="pt-0 bg-background">
        
        {/* Hero Section */}
        <ProductHero
          title="Overhead Conveyors"
          subtitle="Elevated Material Handling & Pedestrian Transport Solutions"
          description="Designed for space-efficient material handling and safe pedestrian transport. Perfect for manufacturing, warehousing, urban infrastructure, and high-traffic areas requiring elevated transport solutions."
          features={features}
          ctaText="Get Quote"
          secondaryCtaText="Download Specs"
          backgroundImage={overheadConveyorsImg}
        />

        {/* Video Gallery Section */}
        <VideoGallerySection
          title="Product Videos"
          subtitle="Watch our overhead conveyor systems in action for efficient elevated material handling and pedestrian transport"
          videos={[
            {
              url: "https://vivianconveyors.in/wp-content/uploads/2025/04/Overhead-Conveyor.mp4",
              title: "Overhead Conveyor System Operation",
              description: "Complete overhead conveyor system demonstration showing elevated material handling capabilities"
            },
            {
              url: "https://vivianconveyors.in/wp-content/uploads/2025/04/Overhead-Conveyor-1.mp4",
              title: "Overhead Conveyor Installation",
              description: "Professional installation and setup of overhead conveyor systems"
            },
            {
              url: "https://vivianconveyors.in/wp-content/uploads/2025/04/Bag-handling-overhead-conveyor-systems-from-vivian.mp4",
              title: "Bag Handling Overhead Conveyor Systems",
              description: "Specialized bag handling operations using overhead conveyor technology from Vivian"
            },
            {
              url: "https://youtu.be/JNL5hpmHP-Y",
              title: "Overhead Conveyor System Features",
              description: "Detailed overview of overhead conveyor system features and applications"
            }
          ]}
          altPrefix="Overhead Conveyor System"
        />

        <CTASection 
          ctaSection={{
            title:"Ready to Optimize Your Space with Overhead Conveyors?",
            subtitle:"Get a custom quote for your overhead conveyor system requirements today.",
            primaryButton:"Request Quote",
            secondaryButton:"Download Brochure"
          }}
        />

        {/* Photo Gallery Section */}
        <PhotoGallerySection
          title="Project Gallery"
          subtitle="View our overhead conveyor system installations across various industries and applications"
          images={[
            "https://vivianconveyors.in/wp-content/uploads/2022/05/WhatsApp-Image-2022-05-16-at-3.15.55-PM-1024x682.jpeg",
            "https://vivianconveyors.in/wp-content/uploads/2023/08/Road-Crossing-Overhead-Conveyor-Dolomite-Handling3-660x495.jpg"
          ]}
          altPrefix="Overhead Conveyor System"
        />

       
        <CTASection 
          ctaSection={{
            title:"Ready to Optimize Your Space with Overhead Conveyors?",
            subtitle:"Get a custom quote for your overhead conveyor system requirements today.",
            primaryButton:"Request Quote",
            secondaryButton:"Download Brochure"
          }}
        />

        {/* Product Features Section */}
        <ProductFeaturesSection
          product="Overhead Conveyors"
          heading="Why Choose Our Overhead Conveyors"
          description="Engineered for space optimization with custom design capabilities and advanced safety features"
          features={whyChooseFeatures}
        />

        {/* Technical Features */}
        <section className="py-10 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <NotableTechnicalFeatures
              title="Notable Technical Features"
              features={technicalFeatures}
            />
          </div>
        </section>
        <CTASection 
          ctaSection={{
            title:"Ready to Optimize Your Space with Overhead Conveyors?",
            subtitle:"Get a custom quote for your overhead conveyor system requirements today.",
            primaryButton:"Request Quote",
            secondaryButton:"Download Brochure"
          }}
        />
        {/* Technical Specifications */}
        {/* <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-6">
                Technical Specifications
              </h2>
              <p className="text-foreground text-lg">
                Detailed specifications for our overhead conveyor systems
              </p>
            </div>

            <TechnicalSpecsGrid specifications={specifications} />
          </div>
        </section> */}

        {/* Showcase Section with Tabs */}
        <ShowcaseSection
          title="Overhead Conveyor Solutions"
          subtitle="Comprehensive elevated transport systems"
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={["System Overview", "Key Benefits"]}
        >
          {activeTab === 0 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Complete Overhead Transport Solutions</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-primary">Industrial Material Handling</h4>
                  <p className="text-foreground mb-4">
                    Overhead belt conveyors installed 3-4 meters above ground level provide efficient material transport 
                    while maximizing floor space utilization in factories and warehouses.
                  </p>
                  <ul className="space-y-2 text-foreground">
                    <li>• Custom layout design</li>
                    <li>• Maximum floor space utilization</li>
                    <li>• Continuous material transport</li>
                    <li>• Oversized vehicle clearance</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-primary">Pedestrian Crossing Systems</h4>
                  <p className="text-foreground mb-4">
                    Road crossing belt conveyors provide safe pedestrian passage across busy roads with push-button activation, 
                    controlled speed, and comprehensive safety features.
                  </p>
                  <ul className="space-y-2 text-foreground">
                    <li>• Push-button activation</li>
                    <li>• Pedestrian-paced speed control</li>
                    <li>• Safety lights and signals</li>
                    <li>• Traffic coordination</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Key Benefits</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Space Optimization</b><br /><span className="text-foreground text-sm">Maximizes floor space utilization</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Safety Enhancement</b><br /><span className="text-foreground text-sm">Safe pedestrian crossing solutions</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Custom Design</b><br /><span className="text-foreground text-sm">Tailored to specific layouts</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Traffic Management</b><br /><span className="text-foreground text-sm">Efficient flow control</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Continuous Operation</b><br /><span className="text-foreground text-sm">Minimal maintenance requirements</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Vehicle Clearance</b><br /><span className="text-foreground text-sm">Oversized vehicle accommodation</span></span></li>
                </ul>
              </div>
            </div>
          )}
        </ShowcaseSection>

        {/* How We Work Process Section */}
        <ProcessSection
          title="How We Work"
          subtitle="Our systematic approach ensures optimal overhead conveyor solutions for your specific requirements."
          steps={processSteps}
          background="dark"
        />
        <CTASection 
          ctaSection={{
            title:"Ready to Optimize Your Space with Overhead Conveyors?",
            subtitle:"Get a custom quote for your overhead conveyor system requirements today.",
            primaryButton:"Request Quote",
            secondaryButton:"Download Brochure"
          }}
        />

        {/* Industries We Serve Section */}
        <IndustriesSection
          title="Industries We Serve"
          subtitle="Specialized overhead transport solutions across diverse industries requiring space-efficient and safe material handling."
          industries={industriesData}
          additionalIndustries={additionalIndustriesData}
          background="darker"
        />
        <CTASection 
          ctaSection={{
            title:"Ready to Optimize Your Space with Overhead Conveyors?",
            subtitle:"Get a custom quote for your overhead conveyor system requirements today.",
            primaryButton:"Request Quote",
            secondaryButton:"Download Brochure"
          }}
        />
        {/* Applications Section */}
        <ApplicationsSection
          title="Applications of"
          productName="Overhead Conveyors"
          subtitle="Versatile elevated transport solutions for diverse handling needs"
          applications={applicationsData}
          bottomSection={bottomSectionData}
          background="dark"
        />
        <CTASection 
          ctaSection={{
            title:"Ready to Optimize Your Space with Overhead Conveyors?",
            subtitle:"Get a custom quote for your overhead conveyor system requirements today.",
            primaryButton:"Request Quote",
            secondaryButton:"Download Brochure"
          }}
        />

        {/* SEO Content Section */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none text-foreground">
              <h2 className="text-3xl font-bold text-foreground mb-8">Understanding Overhead Conveyor Systems</h2>
              
              <div className="bg-card p-6 rounded-lg mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">Key System Features</h3>
                <ul className="space-y-2">
                  <li>• System installed at height 3 to 4 meters above ground</li>
                  <li>• Tailor made system can be designed as per factory / warehouse layout</li>
                  <li>• Road crossing design for oversized vehicle to pass underneath</li>
                </ul>
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-6">What is an Overhead Belt Conveyor?</h3>
              <p className="mb-6">
                An overhead belt conveyor is a specific type of overhead conveyor system that utilizes a continuous belt to transport items, products, or materials along an elevated path above the ground or floor. This type of conveyor system combines the advantages of both overhead conveyors and belt conveyors, offering efficient and flexible material handling solutions.
              </p>

              <h3 className="text-2xl font-bold text-foreground mb-6">Road Crossing Belt Conveyors</h3>
              <p className="mb-6">
                A road crossing belt conveyor, also known as a pedestrian crossing conveyor or a crosswalk conveyor, is a specialized conveyor system designed to safely move pedestrians, cyclists, or individuals across a road or traffic pathway. These conveyors are commonly used in urban environments, event venues, airports, and other locations where the safe movement of people across busy roads or intersections is essential.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-4">Key Features & Characteristics</h4>
                  <div className="space-y-4">
                    <div>
                      <h5 className="font-semibold text-foreground">1. Safety</h5>
                      <p className="text-sm">The primary purpose of a road crossing belt conveyor is to provide a safe and efficient means for pedestrians to cross roads or intersections without the risk of interacting with vehicular traffic.</p>
                    </div>
                    <div>
                      <h5 className="font-semibold text-foreground">2. Conveyor Structure</h5>
                      <p className="text-sm">The conveyor is typically built at the level of the sidewalk or pedestrian area and is equipped with a continuous belt that moves in a controlled manner.</p>
                    </div>
                    <div>
                      <h5 className="font-semibold text-foreground">3. Activation and Control</h5>
                      <p className="text-sm">Road crossing belt conveyors are often activated by a push-button system. Pedestrians press a button to initiate the conveyor movement, and the conveyor provides a safe passage across the road.</p>
                    </div>
                  </div>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <div className="space-y-4">
                    <div>
                      <h5 className="font-semibold text-foreground">4. Speed Control</h5>
                      <p className="text-sm">The speed of the conveyor is designed to match the walking pace of pedestrians, ensuring a comfortable and safe crossing experience.</p>
                    </div>
                    <div>
                      <h5 className="font-semibold text-foreground">5. Visibility and Signage</h5>
                      <p className="text-sm">These conveyors are often equipped with safety features such as flashing lights, audible signals, and clear signage to alert pedestrians and drivers to the crossing.</p>
                    </div>
                    <div>
                      <h5 className="font-semibold text-foreground">6. Design</h5>
                      <p className="text-sm">The design of the conveyor considers factors such as the width of the road, the number of pedestrians, and local traffic regulations.</p>
                    </div>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-6">Benefits of Road Crossing Belt Conveyors</h3>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Pedestrian Safety</h4>
                      <p className="text-sm">The primary benefit is ensuring the safety of pedestrians by providing a designated and controlled crossing point.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Efficiency</h4>
                      <p className="text-sm">Road crossing conveyors help maintain a smooth flow of both pedestrian and vehicular traffic, reducing congestion and potential conflicts.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Accessibility</h4>
                      <p className="text-sm">They make busy intersections more accessible to people with mobility challenges, such as those using wheelchairs or mobility aids.</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Traffic Management</h4>
                      <p className="text-sm">These conveyors assist in managing foot traffic during events, festivals, and high-traffic periods.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Reduced Waiting Time</h4>
                      <p className="text-sm">Pedestrians don't need to wait for gaps in traffic to cross, as the conveyor ensures a continuous and safe crossing opportunity.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border p-6 rounded-lg">
                <h4 className="text-lg font-semibold text-foreground mb-3">Important Installation Considerations</h4>
                <p className="text-sm">
                  It's important to note that the installation of road crossing belt conveyors requires coordination with local authorities, adherence to safety regulations, and consideration of local traffic patterns. Proper design, maintenance, and communication are crucial to ensure the safe and effective use of these conveyors in urban environments.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Common questions about our overhead conveyor systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready to Optimize Your Space?",
            subtitle: "Get a custom quote for your overhead conveyor requirements today.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
          contactInfo={{
            phone: "+91 98765 43210",
            email: "info@vivianconveyors.com",
            location: "Mumbai, India"
          }}
          background="darker"
        />

      </main>
    </ProductLayout>
  );
};

export default OverheadConveyors;
