import React, { useState } from 'react';
import chainConveyorBg from "@/assets/chain conveyor.png";
import ProductLayout from '../../components/ProductLayout';
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes, Link, Layers, ShieldCheck, Gauge, Flame, Wind } from 'lucide-react';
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

const features = [
  'Enclosed design for dust-free material handling',
  'Gentle transport minimizes product degradation',
  'Heavy-duty construction for abrasive materials',
  'Flexible layout: horizontal, inclined, or vertical',
  'Low-speed operation reduces wear and extends life',
  'Suitable for high-temperature applications',
];

const technicalFeatures = [
  {
    label: "Design Type",
    value: "Enclosed drag chain system"
  },
  {
    label: "Operation",
    value: "Low-speed gentle transport"
  },
  {
    label: "Construction",
    value: "Heavy-duty abrasion-resistant"
  },
  {
    label: "Layout Options",
    value: "Horizontal, inclined, vertical"
  },
];

const specifications = [
  {
    label: "Chain Speed",
    value: "0.1-0.5 m/s"
  },
  {
    label: "Trough Width",
    value: "200-800 mm"
  },
  {
    label: "Capacity",
    value: "5-200 TPH"
  },
  {
    label: "Temperature Range",
    value: "Up to 400°C"
  },
  {
    label: "Chain Pitch",
    value: "100-200 mm"
  },
  {
    label: "Construction",
    value: "Carbon Steel, SS304/316"
  },
];

const whyChooseFeatures = [
  {
    icon: <ShieldCheck className="text-primary" size={40} />,
    title: "Enclosed Design",
    description: "Dust-free and safe material handling"
  },
  {
    icon: <Layers className="text-primary" size={40} />,
    title: "Gentle Transport",
    description: "Minimizes product degradation"
  },
  {
    icon: <Dumbbell className="text-primary" size={40} />,
    title: "Heavy-Duty Build",
    description: "Ideal for abrasive materials"
  },
  {
    icon: <Settings className="text-primary" size={40} />,
    title: "Flexible Layout",
    description: "Horizontal, inclined, or vertical"
  }
];

const advantages = [
  'Dust-free enclosed operation for clean environments',
  'Gentle handling prevents material degradation',
  'Heavy-duty construction for abrasive materials',
  'Low-speed operation reduces wear and maintenance',
  'Suitable for high-temperature applications',
  'Flexible routing with multiple layout options',
];

const applications = [
  'Agriculture and grain handling systems',
  'Power plant ash and coal handling',
  'Cement and building material transport',
  'Waste management and recycling facilities',
  'Chemical and fertilizer processing',
  'Food processing and manufacturing',
];

const types = [
  'Horizontal Drag Chain Conveyors',
  'Inclined Drag Chain Conveyors',
  'Vertical Drag Chain Conveyors',
  'High-Temperature Chain Conveyors',
];

const industries = [
  'Agriculture & Grain',
  'Power Generation',
  'Cement & Construction',
  'Waste Management',
  'Chemical Processing',
  'Food Processing',
];

const processSteps = [
  {
    title: "Material Analysis",
    subtitle: "Properties & Requirements",
    icon: <Clipboard className="text-primary" size={48} />,
    description: "Comprehensive analysis of material characteristics, handling requirements, and environmental conditions for optimal chain conveyor design.",
    activities: [
      "Material Properties Study",
      "Abrasion & Temperature Analysis",
      "Capacity Requirements",
      "Environmental Conditions"
    ]
  },
  {
    title: "System Design",
    subtitle: "Custom Engineering",
    icon: <Cog className="text-primary" size={48} />,
    description: "Engineering design with optimal chain configuration, trough dimensions, and drive systems for specific applications.",
    activities: [
      "Chain Configuration Design",
      "Trough Sizing",
      "Drive System Selection",
      "Layout Optimization"
    ]
  },
  {
    title: "Manufacturing",
    subtitle: "Heavy-Duty Construction",
    icon: <Factory className="text-primary" size={48} />,
    description: "Robust manufacturing using high-quality materials and precision fabrication for long-lasting performance.",
    activities: [
      "Heavy-Duty Fabrication",
      "Chain Assembly",
      "Quality Testing",
      "Surface Treatment"
    ]
  },
  {
    title: "Installation",
    subtitle: "Professional Setup",
    icon: <Settings className="text-primary" size={48} />,
    description: "Expert installation with proper alignment, tensioning, and commissioning for optimal performance and safety.",
    activities: [
      "System Installation",
      "Chain Tensioning",
      "Drive Commissioning",
      "Performance Testing"
    ]
  }
];

const industriesData = [
  {
    title: "Agriculture & Grain",
    icon: <Wheat className="text-primary" size={48} />,
    description: "Drag chain conveyors for grain handling in silos, elevators, feed mills, and seed processing plants with gentle material transport.",
    features: ["Grain Silos", "Feed Mills", "Seed Processing"]
  },
  {
    title: "Power Generation",
    icon: <Flame className="text-primary" size={48} />,
    description: "Heavy-duty chain conveyors for coal, ash, and biomass handling in power plants with high-temperature capabilities.",
    features: ["Ash Handling", "Coal Feeding", "Biomass Systems"]
  },
  {
    title: "Cement & Construction",
    icon: <Building2 className="text-primary" size={48} />,
    description: "Abrasion-resistant chain conveyors for cement, sand, gypsum, and limestone transport in harsh industrial environments.",
    features: ["Cement Kilns", "Aggregate Handling", "Material Storage"]
  },
  {
    title: "Waste Management",
    icon: <Recycle className="text-primary" size={48} />,
    description: "Robust chain conveyors for waste, metal scraps, and RDF handling in recycling and waste management facilities.",
    features: ["MSW Facilities", "Scrap Processing", "RDF Production"]
  },
  {
    title: "Chemical Processing",
    icon: <Package className="text-primary" size={48} />,
    description: "Chemical-resistant chain conveyors for fertilizers, powdered chemicals, and raw materials in chemical plants.",
    features: ["Fertilizer Handling", "Chemical Transport", "Bulk Blending"]
  },
  {
    title: "Food Processing",
    icon: <Utensils className="text-primary" size={48} />,
    description: "Food-grade chain conveyors for hygienic handling of grains, flour, sugar, and other food materials.",
    features: ["Grain Processing", "Sugar Transfer", "Feed Additives"]
  }
];

const additionalIndustriesData = [
  "Pulp & Paper Industry",
  "Mining & Quarrying",
  "Pharmaceutical Manufacturing",
  "Plastics & Polymers",
  "Steel & Metal Processing",
  "Biomass & Renewable Energy"
];

const applicationsData = [
  {
    title: "Grain Handling",
    icon: <Wheat size={48} />,
    description: "Transport of wheat, corn, barley, and soybeans in agricultural facilities"
  },
  {
    title: "Ash Handling",
    icon: <Flame size={48} />,
    description: "Coal ash and biomass ash transport in power generation plants"
  },
  {
    title: "Cement Transport",
    icon: <Building2 size={48} />,
    description: "Abrasive cement, sand, and limestone handling in construction industry"
  },
  {
    title: "Waste Processing",
    icon: <Recycle size={48} />,
    description: "Municipal solid waste and recyclable material transport"
  },
  {
    title: "Chemical Handling",
    icon: <Package size={48} />,
    description: "Fertilizers, urea, DAP, and chemical powder transport"
  },
  {
    title: "Food Processing",
    icon: <Utensils size={48} />,
    description: "Food-grade material handling in processing facilities"
  }
];

const bottomSectionData = {
  title: "Reliable Drag Chain Material Transport",
  description: "Drag chain conveyors represent the ideal solution for handling bulk materials that require gentle, dust-free transport in enclosed systems. With their heavy-duty construction and low-speed operation, these conveyors excel in challenging applications involving abrasive materials, high temperatures, and demanding industrial environments. From agricultural grain handling to power plant ash systems, our drag chain conveyors provide reliable, long-lasting performance with minimal maintenance requirements. The enclosed design ensures dust-free operation while protecting materials from contamination, making them perfect for food processing, chemical handling, and other sensitive applications."
};

const faqData = [
  {
    question: "What are the main advantages of drag chain conveyors?",
    answer: "Drag chain conveyors offer enclosed dust-free operation, gentle material handling, heavy-duty construction for abrasive materials, flexible layout options, low-speed operation for reduced wear, and suitability for high-temperature applications."
  },
  {
    question: "What types of materials can be handled by drag chain conveyors?",
    answer: "Drag chain conveyors can handle bulk materials like grains, coal, ash, cement, sand, chemicals, fertilizers, food products, waste materials, and other fine or granular materials, including abrasive and high-temperature materials."
  },
  {
    question: "How do drag chain conveyors minimize product degradation?",
    answer: "The low-speed operation and gentle dragging action of the chain and flights minimize material breakage, dust generation, and product degradation compared to high-speed conveyor systems."
  },
  {
    question: "Can drag chain conveyors handle high-temperature materials?",
    answer: "Yes, drag chain conveyors can be designed to handle materials at temperatures up to 400°C using heat-resistant materials, special chain designs, and appropriate thermal expansion considerations."
  },
  {
    question: "What layout options are available for drag chain conveyors?",
    answer: "Drag chain conveyors can be configured for horizontal transport, inclined conveying up to certain angles, vertical lifting, and complex routing with multiple direction changes to suit facility layouts."
  },
  {
    question: "How do you maintain drag chain conveyors?",
    answer: "Maintenance includes regular chain inspection and lubrication, flight replacement when worn, drive system maintenance, trough cleaning, and monitoring of chain tension and alignment for optimal performance."
  }
];

const ChainConveyor = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <ProductLayout>
      <main className="pt-0 bg-background">
        
        {/* Hero Section */}
        <ProductHero
          title=" Slat Chain Conveyor"
          subtitle=""
          description="Heavy-duty slat chain conveyor systems for robust material handling. Our chain conveyors provide reliable transportation of heavy materials with durable construction, high load capacity, and continuous operation for demanding industrial applications across various sectors."
          backgroundImage={chainConveyorBg}
        
         
        />
        
        <VideoGallerySection
          title="Product Videos"
          subtitle="Watch our chain conveyors in action across various industrial applications"
          videos={[
            "https://vivianconveyors.in/wp-content/uploads/2025/07/WhatsApp-Video-2025-07-01-at-11.20.52.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/08/WhatsApp-Video-2025-08-09-at-15.55.36.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2026/10/VIDEO-2026-10-19-18-02-06.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2026/10/VIDEO-2026-10-19-18-05-02.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2026/10/VIDEO-2026-10-19-18-31-35.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2026/10/VIDEO-2026-10-19-18-32-24.mp4"
          ]}
          altPrefix="Chain Conveyor Video"
        />


        {/* Product Features Section */}
        <ProductFeaturesSection
          product="Slat Chain Conveyors"
          heading="Why Choose Our Slat Chain Conveyors"
          description="Engineered for heavy-duty bulk material handling with enclosed dust-free operation and gentle transport"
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


        {/* Showcase Section with Tabs */}
        <ShowcaseSection
          title="Chain Conveyor Solutions"
          subtitle="Comprehensive drag chain material handling systems"
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={["System Features", "Application Types", "Key Benefits"]}
        >
          {activeTab === 0 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Complete Drag Chain Solutions</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-primary">Enclosed Design</h4>
                  <p className="text-foreground mb-4">
                    Fully enclosed trough design prevents dust emission and contamination while providing 
                    safe material handling in industrial environments.
                  </p>
                  <ul className="space-y-2 text-foreground">
                    <li>• Dust-free operation</li>
                    <li>• Contamination prevention</li>
                    <li>• Safe working environment</li>
                    <li>• Weather protection</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-primary">Heavy-Duty Construction</h4>
                  <p className="text-foreground mb-4">
                    Robust construction using high-quality materials and precision engineering for 
                    handling abrasive materials and high-temperature applications.
                  </p>
                  <ul className="space-y-2 text-foreground">
                    <li>• Abrasion-resistant materials</li>
                    <li>• High-temperature capability</li>
                    <li>• Long service life</li>
                    <li>• Minimal maintenance</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
          {activeTab === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Application Types</h3>
              <div className="flex gap-6 justify-center flex-wrap">
                <Card className="w-64 bg-primary p-6 rounded-xl text-center">
                  <div className="mb-4 h-28 bg-card rounded-lg" />
                  <div className="font-bold text-foreground mb-1">Grain Handling</div>
                  <div className="text-foreground text-sm">Agricultural applications</div>
                </Card>
                <Card className="w-64 bg-primary p-6 rounded-xl text-center">
                  <div className="mb-4 h-28 bg-card rounded-lg" />
                  <div className="font-bold text-foreground mb-1">Ash Transport</div>
                  <div className="text-foreground text-sm">Power plant systems</div>
                </Card>
                <Card className="w-64 bg-primary p-6 rounded-xl text-center">
                  <div className="mb-4 h-28 bg-card rounded-lg" />
                  <div className="font-bold text-foreground mb-1">Chemical Handling</div>
                  <div className="text-foreground text-sm">Industrial processing</div>
                </Card>
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Key Benefits</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Dust-Free Operation</b><br /><span className="text-foreground text-sm">Enclosed design prevents dust emission</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Gentle Handling</b><br /><span className="text-foreground text-sm">Low-speed operation minimizes degradation</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Heavy-Duty Build</b><br /><span className="text-foreground text-sm">Suitable for abrasive materials</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Flexible Layout</b><br /><span className="text-foreground text-sm">Horizontal, inclined, or vertical</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Low Maintenance</b><br /><span className="text-foreground text-sm">Simple design reduces upkeep</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>High Temperature</b><br /><span className="text-foreground text-sm">Handles materials up to 400°C</span></span></li>
                </ul>
              </div>
            </div>
          )}
        </ShowcaseSection>

        {/* How We Work Process Section */}
        <ProcessSection
          title="How We Work"
          subtitle="Our systematic approach ensures optimal drag chain conveyor solutions for your specific bulk material handling requirements."
          steps={processSteps}
          background="dark"
        />

        {/* Industries We Serve Section */}
        <IndustriesSection
          title="Industries We Serve"
          subtitle="Specialized drag chain conveyor solutions across diverse industries requiring heavy-duty bulk material handling."
          industries={industriesData}
          additionalIndustries={additionalIndustriesData}
          background="darker"
        />

        {/* Applications Section */}
        <ApplicationsSection
          title="Applications of"
          productName="Chain Conveyors"
          subtitle="Versatile drag chain solutions for diverse bulk material handling needs"
          applications={applicationsData}
          bottomSection={bottomSectionData}
          background="dark"
        />

        {/* SEO Content Section */}
        <section className="py-16 bg-bg2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-foreground mb-6">
                  Understanding Chain Conveyors: Drag Chain Material Handling Systems
                </h2>
                <p className="text-xl text-foreground">
                  Comprehensive guide to drag chain conveyor systems and their industrial applications
                </p>
              </div>
              
              <div className="prose prose-lg max-w-none text-foreground">
                <div className="mb-12">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Chain Conveyor</h3>
                  <p className="mb-4">
                    Chain conveyors offer a dependable solution for industries needing robust and efficient material handling.
                  </p>
                  <p className="mb-4">
                    A Radler Drag Chain Conveyor is a type of mechanical conveyor system used primarily for handling bulk materials like grains, coal, ash, or other fine or granular materials. It operates using one or more endless chains with paddles (also called flights) that drag the material along the bottom of a trough.
                  </p>
                  <p className="mb-6">
                    Drag Chain Conveyors are widely used in industrial applications to efficiently move bulk materials, particularly in situations where dust control, gentle handling, or rugged construction are crucial.
                  </p>
                  
                  <h4 className="text-xl font-semibold text-foreground mb-4">Key Features & Benefits:</h4>
                  <div className="overflow-x-auto mb-6">
                    <table className="w-full border-collapse border border-border">
                      <thead>
                        <tr className="bg-muted">
                          <th className="border border-border px-4 py-2 text-left text-foreground font-semibold">Feature</th>
                          <th className="border border-border px-4 py-2 text-left text-foreground font-semibold">Benefit</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-border px-4 py-2 font-medium">Enclosed design</td>
                          <td className="border border-border px-4 py-2">Dust-free and safe material handling</td>
                        </tr>
                        <tr className="bg-muted/50">
                          <td className="border border-border px-4 py-2 font-medium">Gentle transport</td>
                          <td className="border border-border px-4 py-2">Minimises product degradation</td>
                        </tr>
                        <tr>
                          <td className="border border-border px-4 py-2 font-medium">Heavy-duty build</td>
                          <td className="border border-border px-4 py-2">Ideal for abrasive or high-temperature materials</td>
                        </tr>
                        <tr className="bg-muted/50">
                          <td className="border border-border px-4 py-2 font-medium">Flexible layout</td>
                          <td className="border border-border px-4 py-2">Can be horizontal, inclined, or vertical</td>
                        </tr>
                        <tr>
                          <td className="border border-border px-4 py-2 font-medium">Low speed</td>
                          <td className="border border-border px-4 py-2">Reduces wear and increases equipment life</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                
                <div className="mb-12">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Applications & Uses of Drag Chain Conveyors</h3>
                  
                  <div className="grid md:grid-cols-1 gap-6">
                    <div className="bg-card p-6 rounded-lg border border-border">
                      <h4 className="text-xl font-semibold text-foreground mb-3">1. Agriculture & Grain Handling</h4>
                      <p className="mb-3"><strong>Uses:</strong> Transporting grains like wheat, corn, barley, and soybeans.</p>
                      <p className="mb-2"><strong>Applications:</strong></p>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>Grain silos and elevators</li>
                        <li>Feed mills</li>
                        <li>Seed processing plants</li>
                      </ul>
                    </div>
                    
                    <div className="bg-card p-6 rounded-lg border border-border">
                      <h4 className="text-xl font-semibold text-foreground mb-3">2. Power Plants & Energy</h4>
                      <p className="mb-3"><strong>Uses:</strong> Handling coal, ash, biomass, and other fuels or byproducts.</p>
                      <p className="mb-2"><strong>Applications:</strong></p>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>Ash handling systems (wet/dry)</li>
                        <li>Biomass feed systems</li>
                        <li>Coal feeding to boilers</li>
                      </ul>
                    </div>
                    
                    <div className="bg-card p-6 rounded-lg border border-border">
                      <h4 className="text-xl font-semibold text-foreground mb-3">3. Cement & Building Materials</h4>
                      <p className="mb-3"><strong>Uses:</strong> Moving abrasive materials like cement, sand, gypsum, and limestone.</p>
                      <p className="mb-2"><strong>Applications:</strong></p>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>Cement kilns and preheaters</li>
                        <li>Bulk material storage and reclaiming</li>
                        <li>Aggregate handling</li>
                      </ul>
                    </div>
                    
                    <div className="bg-card p-6 rounded-lg border border-border">
                      <h4 className="text-xl font-semibold text-foreground mb-3">4. Waste Management & Recycling</h4>
                      <p className="mb-3"><strong>Uses:</strong> Transporting waste, metal scraps, shredded plastic, or RDF (Refuse Derived Fuel).</p>
                      <p className="mb-2"><strong>Applications:</strong></p>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>Municipal solid waste (MSW) facilities</li>
                        <li>E-waste and scrap metal processing</li>
                        <li>RDF production lines</li>
                      </ul>
                    </div>
                    
                    <div className="bg-card p-6 rounded-lg border border-border">
                      <h4 className="text-xl font-semibold text-foreground mb-3">5. Chemical & Fertilizer Industry</h4>
                      <p className="mb-3"><strong>Uses:</strong> Conveying powdered chemicals, fertilisers (urea, DAP, MAP), and raw materials.</p>
                      <p className="mb-2"><strong>Applications:</strong></p>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>Bulk fertiliser storage and blending systems</li>
                        <li>Chemical plant handling systems</li>
                      </ul>
                    </div>
                    
                    <div className="bg-card p-6 rounded-lg border border-border">
                      <h4 className="text-xl font-semibold text-foreground mb-3">6. Food Processing</h4>
                      <p className="mb-3"><strong>Uses:</strong> Moving food-grade materials in hygienic environments.</p>
                      <p className="mb-2"><strong>Applications:</strong></p>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>Grain flour and sugar transfer</li>
                        <li>Malt and hops handling in breweries</li>
                        <li>Feed additives in animal nutrition plants</li>
                      </ul>
                    </div>
                    
                    <div className="bg-card p-6 rounded-lg border border-border">
                      <h4 className="text-xl font-semibold text-foreground mb-3">7. Pulp & Paper Industry</h4>
                      <p className="mb-3"><strong>Uses:</strong> Moving wood chips, sawdust, bark, and recovered paper.</p>
                      <p className="mb-2"><strong>Applications:</strong></p>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>Wood yards</li>
                        <li>Biomass boiler feeding</li>
                        <li>Ash disposal systems</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Common questions about our drag chain conveyor systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready for Heavy-Duty Transport?",
            subtitle: "Get a custom quote for your drag chain conveyor requirements today.",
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

export default ChainConveyor;
