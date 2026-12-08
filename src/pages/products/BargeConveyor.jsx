import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import bargeConveyorBg from "@/assets/Barge Conveyor.png";
import ProductLayout from '../../components/ProductLayout';
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes, Ship, Waves, Globe } from 'lucide-react';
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
import CTASection from '../../components/CtaSection';
import VideoPreview from '../../components/VideoPreview';

const features = [
  'Floating platform design for water-based operations',
  'Weather-resistant construction for marine environments',
  'High-capacity belt system for bulk material handling',
  'Flexible positioning and repositioning capabilities',
  'Environmentally friendly water transportation',
  'Cost-effective long-distance material transport',
];

const technicalFeatures = [
  {
    label: "Platform Type",
    value: "Floating barge with conveyor system"
  },
  {
    label: "Power Source",
    value: "Electric motors, hydraulic, or diesel"
  },
  {
    label: "Construction",
    value: "Marine-grade materials"
  },
  {
    label: "Mobility",
    value: "Waterway navigation capable"
  },
];

const specifications = [
  {
    label: "Barge Length",
    value: "50-200 meters"
  },
  {
    label: "Belt Width",
    value: "1.2-2.5 meters"
  },
  {
    label: "Capacity",
    value: "500-5000 TPH"
  },
  {
    label: "Power",
    value: "50-500 HP"
  },
  {
    label: "Draft",
    value: "2-6 meters"
  },
  {
    label: "Material",
    value: "Marine-grade steel"
  },
];

const whyChooseFeatures = [
  {
    icon: <Ship className="text-primary" size={40} />,
    title: "Marine Specialized",
    description: "Purpose-built for water-based bulk material transportation"
  },
  {
    icon: <Globe className="text-primary" size={40} />,
    title: "Eco-Friendly",
    description: "Lower emissions compared to land-based transportation"
  },
  {
    icon: <Waves className="text-primary" size={40} />,
    title: "Weather Resistant",
    description: "Built to withstand marine environmental conditions"
  },
  {
    icon: <Target className="text-primary" size={40} />,
    title: "Flexible Operations",
    description: "Easy repositioning and relocation capabilities"
  }
];

const advantages = [
  'Most cost-effective transportation for long distances over water',
  'Access to remote areas with limited land infrastructure',
  'Environmentally friendly with lower carbon footprint',
  'High capacity handling of bulk materials',
  'Flexible positioning and easy relocation',
  'Reduced traffic congestion on land routes',
];

const applications = [
  'Coal transportation from mines to power plants',
  'Ore transport from mining sites to processing facilities',
  'Grain movement from storage to shipping terminals',
  'Aggregate transport for construction projects',
  'Sand and gravel distribution',
  'Bulk chemical and fertilizer transport',
];

const types = [
  'Self-Propelled Barge Conveyors',
  'Towed Barge Systems',
  'Floating Transfer Stations',
  'Mobile Ship Loading Systems',
];

const industries = [
  'Mining & Quarrying',
  'Power Generation',
  'Agriculture & Grain',
  'Construction Materials',
  'Port Operations',
  'Marine Logistics',
];

const processSteps = [
  {
    title: "Assessment",
    subtitle: "Marine Site Evaluation",
    icon: <Clipboard className="text-primary" size={48} />,
    description: "Comprehensive evaluation of waterway conditions, material requirements, and operational parameters for optimal barge conveyor design.",
    activities: [
      "Waterway Survey",
      "Material Analysis",
      "Capacity Planning",
      "Environmental Assessment"
    ]
  },
  {
    title: "Design",
    subtitle: "Marine Engineering",
    icon: <Cog className="text-primary" size={48} />,
    description: "Custom engineering design considering marine conditions, material properties, and operational requirements.",
    activities: [
      "Structural Design",
      "Power System Planning",
      "Safety Integration",
      "Regulatory Compliance"
    ]
  },
  {
    title: "Manufacturing",
    subtitle: "Marine-Grade Construction",
    icon: <Factory className="text-primary" size={48} />,
    description: "Precision manufacturing using marine-grade materials and specialized welding techniques for durability.",
    activities: [
      "Marine Steel Fabrication",
      "Conveyor Assembly",
      "Power System Integration",
      "Quality Testing"
    ]
  },
  {
    title: "Deployment",
    subtitle: "Installation & Commissioning",
    icon: <Ship className="text-primary" size={48} />,
    description: "Professional deployment with marine installation expertise and comprehensive system commissioning.",
    activities: [
      "Marine Installation",
      "System Commissioning",
      "Performance Testing",
      "Crew Training"
    ]
  }
];

const industriesData = [
  {
    title: "Mining Operations",
    icon: <HardHat className="text-primary" size={48} />,
    description: "Efficient transport of coal, ore, and minerals from mining sites to processing facilities via waterways.",
    features: ["Coal Transport", "Ore Handling", "Bulk Materials"]
  },
  {
    title: "Power Generation",
    icon: <Zap className="text-primary" size={48} />,
    description: "Coal and biomass delivery to power plants located near waterways for efficient fuel supply.",
    features: ["Coal Delivery", "Biomass Transport", "Fuel Supply"]
  },
  {
    title: "Port Operations",
    icon: <Anchor className="text-primary" size={48} />,
    description: "Ship loading and unloading operations for bulk commodities at marine terminals and ports.",
    features: ["Ship Loading", "Bulk Handling", "Terminal Operations"]
  },
  {
    title: "Agriculture",
    icon: <Wheat className="text-primary" size={48} />,
    description: "Grain transportation from storage facilities to export terminals and processing plants.",
    features: ["Grain Transport", "Export Operations", "Storage Transfer"]
  },
  {
    title: "Construction",
    icon: <Building2 className="text-primary" size={48} />,
    description: "Sand, gravel, and aggregate transport for large construction projects near waterways.",
    features: ["Aggregate Transport", "Sand Delivery", "Construction Supply"]
  },
  {
    title: "Chemical Industry",
    icon: <Package className="text-primary" size={48} />,
    description: "Safe transport of bulk chemicals and fertilizers via specialized marine conveyor systems.",
    features: ["Chemical Transport", "Fertilizer Handling", "Bulk Processing"]
  }
];

const additionalIndustriesData = [
  "Marine Terminals & Ports",
  "Coal-Fired Power Plants",
  "Steel Mills & Foundries",
  "Cement Manufacturing",
  "Grain Export Facilities",
  "Aggregate & Sand Suppliers"
];

const applicationsData = [
  {
    title: "Coal Transportation",
    icon: <Factory size={48} />,
    description: "Efficient coal transport from mines to power plants via waterways"
  },
  {
    title: "Ore Handling",
    icon: <HardHat size={48} />,
    description: "Iron ore, copper, and other mineral transport to processing facilities"
  },
  {
    title: "Grain Export",
    icon: <Wheat size={48} />,
    description: "Agricultural product movement from storage to export terminals"
  },
  {
    title: "Port Operations",
    icon: <Ship size={48} />,
    description: "Ship loading and unloading operations for bulk commodities"
  },
  {
    title: "Construction Materials",
    icon: <Building2 size={48} />,
    description: "Sand, gravel, and aggregate transport for construction projects"
  },
  {
    title: "Chemical Transport",
    icon: <Package size={48} />,
    description: "Safe handling of bulk chemicals and industrial materials"
  }
];

const bottomSectionData = {
  title: "Revolutionizing Marine Material Handling",
  description: "Barge conveyors represent the future of efficient bulk material transportation over waterways. These specialized floating systems combine the cost-effectiveness of water transport with the precision of modern conveyor technology, making them ideal for industries requiring large-scale material movement across rivers, lakes, and coastal areas. With their ability to access remote locations and reduce environmental impact, barge conveyors are becoming essential infrastructure for sustainable industrial operations."
};

const faqData = [
  {
    question: "What types of materials can barge conveyors handle?",
    answer: "Barge conveyors can handle a wide variety of bulk materials including coal, iron ore, grain, sand, gravel, aggregates, chemicals, and other dry bulk commodities. The system can be customized based on material properties and handling requirements."
  },
  {
    question: "How do barge conveyors compare to land-based transportation?",
    answer: "Barge conveyors offer significant cost advantages for long-distance transportation, lower environmental impact with reduced emissions, access to remote areas, and the ability to handle large volumes efficiently. They're particularly cost-effective for distances over 50 kilometers."
  },
  {
    question: "What are the power options for barge conveyors?",
    answer: "Barge conveyors can be powered by electric motors (shore power or onboard generators), hydraulic systems, or diesel engines. The choice depends on operational requirements, availability of shore power, and environmental considerations."
  },
  {
    question: "Can barge conveyors operate in different weather conditions?",
    answer: "Yes, barge conveyors are designed with weather-resistant construction to operate in various marine conditions. However, operations may be suspended during severe weather for safety reasons. Covered belt options are available for weather protection."
  },
  {
    question: "What is the typical capacity range for barge conveyors?",
    answer: "Barge conveyor capacities typically range from 500 to 5000 tons per hour, depending on the size of the barge, belt width, and material characteristics. Custom designs can accommodate specific capacity requirements."
  },
  {
    question: "Do you provide installation and training services?",
    answer: "Yes, we provide comprehensive marine installation services with specialized marine engineering teams. We also offer complete crew training for safe operation and maintenance of barge conveyor systems in marine environments."
  }
];

const BargeConveyor = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <ProductLayout>
      <Helmet>
        <title>Barge Conveyor - VIVIAN CONVEYORS INDIA</title>
        <meta name="description" content="A barge conveyor is a revolutionary system that uses a conveyor belt on barges to transport bulk materials like coal, ore, grain, aggregates, and industrial commodities across water bodies" />
        <meta name="keywords" content="Barge Conveyor" />
      </Helmet>
      <main className="pt-0 bg-background">
        
        {/* Hero Section */}
        <ProductHero
          title="Barge Conveyor"
          subtitle="Systems"
          description="Specialized floating conveyor systems designed for marine environments. Our barge conveyors provide efficient bulk material handling solutions for ship loading, port operations, and water-based transportation with weather-resistant construction and high-capacity belt systems."
          features={features}
          ctaText="Get Marine Quote"
          secondaryCtaText="Download Specs"
          backgroundImage={bargeConveyorBg}
        />
         {/* Video Gallery Section */}
                <section className="py-16 bg-bg2">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                      <h2 className="text-4xl font-bold text-foreground mb-6">Product Videos</h2>
                      <p className="text-xl text-foreground max-w-3xl mx-auto">
                        Watch our barge conveyors in action across various industrial applications
                      </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {[
                       "https://vivianconveyors.in/wp-content/uploads/2025/04/Ship-Loading-_-Barge-Conveyor.mp4",
                       "https://vivianconveyors.in/wp-content/uploads/2025/07/WhatsApp-Video-2025-07-14-at-12.13.20.mp4",
                       "https://vivianconveyors.in/wp-content/uploads/2025/04/Barge-Cement-Unloading-Conveyor.mp4",
                       "https://vivianconveyors.in/wp-content/uploads/2025/04/Barge-Conveyor.mp4"
                      ].map((videoUrl, index) => (
                        <div key={index} className="bg-card rounded-lg overflow-hidden border border-border hover:border-primary transition-colors duration-300 relative h-48">
                          <VideoPreview
                            video={videoUrl}
                            image="https://cdn-ildepmh.nitrocdn.com/urwRYULOIQxxJuPXPJHqahypnwpnhLsv/assets/images/optimized/rev-38a090e/https://vivianconveyors.in/wp-content/uploads/2024/01/telescopic-conveyor.jpeg"
                            alt={`Telescopic Conveyor Video ${index + 1}`}
                            className="w-full h-full object-cover"
                            videoStart={3}
                            videoEnd={8}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
                <CTASection 
          ctaSection={{
            title: "Ready for Marine Material Handling?",
            subtitle: "Get a custom barge conveyor solution for your marine operations.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />

        {/* Why Choose Section */}
        <section className="py-10 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProductFeaturesSection
              product="Barge Conveyor"
              heading="Why Choose Our Barge Conveyor?"
              description="Marine-grade engineering meets efficiency. Our barge conveyors deliver reliable performance in challenging marine environments for bulk material handling."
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
            title: "Ready for Marine Material Handling?",
            subtitle: "Get a custom barge conveyor solution for your marine operations.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />


        {/* Showcase Section with Tabs */}
        <ShowcaseSection
          title="Barge Conveyor Solutions"
          subtitle="Comprehensive marine material handling systems"
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={["Overview", "Advantages"]}
        >
          {activeTab === 0 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Complete Marine Solutions</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-primary">Barge Conveyor Systems</h4>
                  <p className="text-foreground mb-4">
                    Our barge conveyors are specialized floating platforms equipped with high-capacity conveyor belt systems. 
                    Designed for marine environments, they provide cost-effective transportation of bulk materials over waterways.
                  </p>
                  <ul className="space-y-2 text-foreground">
                    <li>• Floating platform design</li>
                    <li>• Weather-resistant construction</li>
                    <li>• High-capacity belt systems</li>
                    <li>• Flexible positioning capabilities</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-primary">Mobile Ship Loading</h4>
                  <p className="text-foreground mb-4">
                    Mobile ship loading systems provide flexible cargo loading solutions for ports and terminals. 
                    These systems can handle various cargo types and adapt to different vessel sizes and configurations.
                  </p>
                  <ul className="space-y-2 text-foreground">
                    <li>• Mobile equipment setup</li>
                    <li>• Adaptable to vessel sizes</li>
                    <li>• Safety and quality checks</li>
                    <li>• Efficient loading sequences</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Key Advantages</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Cost Effective</b><br /><span className="text-foreground text-sm">Lower transportation costs over long distances</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Environmental Benefits</b><br /><span className="text-foreground text-sm">Lower emissions than land transport</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Remote Access</b><br /><span className="text-foreground text-sm">Reach areas with limited infrastructure</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>High Capacity</b><br /><span className="text-foreground text-sm">Handle large volumes efficiently</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Flexible Operations</b><br /><span className="text-foreground text-sm">Easy repositioning and relocation</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Versatile Materials</b><br /><span className="text-foreground text-sm">Handle various bulk commodities</span></span></li>
                </ul>
              </div>
            </div>
          )}
        </ShowcaseSection>

        {/* How We Work Process Section */}
        <ProcessSection
          title="How We Work"
          subtitle="Our specialized marine engineering process ensures optimal barge conveyor solutions for your waterway operations."
          steps={processSteps}
          background="dark"
        />
        <CTASection 
          ctaSection={{
            title: "Ready for Marine Material Handling?",
            subtitle: "Get a custom barge conveyor solution for your marine operations.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />


        {/* Industries We Serve Section */}
        <IndustriesSection
          title="Industries We Serve"
          subtitle="Specialized marine material handling solutions across diverse industries requiring waterway transportation."
          industries={industriesData}
          additionalIndustries={additionalIndustriesData}
          background="darker"
        />
        <CTASection 
          ctaSection={{
            title: "Ready for Marine Material Handling?",
            subtitle: "Get a custom barge conveyor solution for your marine operations.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />

        {/* Applications Section */}
        <ApplicationsSection
          title="Applications of"
          productName="Barge Conveyors"
          subtitle="Versatile marine solutions for bulk material transportation"
          applications={applicationsData}
          bottomSection={bottomSectionData}
          background="dark"
        />
        <CTASection 
          ctaSection={{
            title: "Ready for Marine Material Handling?",
            subtitle: "Get a custom barge conveyor solution for your marine operations.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />
         {/* SEO Content Section */}
         <section className="py-16 bg-bg2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-foreground mb-6">
                  Understanding Barge Conveyors: Marine Material Handling Solutions
                </h2>
                <p className="text-xl text-foreground">
                  Comprehensive guide to barge conveyor systems and mobile ship loading operations
                </p>
              </div>
              
              <div className="prose prose-lg max-w-none text-foreground">
                <div className="mb-12">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Barge Conveyor</h3>
                  <p className="mb-4">
                    A barge conveyor, also known as a floating conveyor or floating transfer system, is a specialized equipment used for bulk material handling in marine environments. It is designed to transport various types of commodities, such as coal, ore, grain, aggregates, and other bulk materials, over long distances on water bodies like rivers, lakes, or coastal areas.
                  </p>
                  <p className="mb-4">
                    The barge conveyor system typically consists of a floating platform or barge equipped with a conveyor belt system. The conveyor belt is usually mounted on the deck of the barge and extends along its length. The belt is powered by electric motors, hydraulic systems, or diesel engines, depending on the specific design and requirements.
                  </p>
                  <p className="mb-6">
                    The barge conveyor system is commonly used in situations where it is more economical or practical to transport bulk materials via waterways instead of using traditional land-based transportation methods like trucks or trains.
                  </p>
                  
                  <h4 className="text-xl font-semibold text-foreground mb-4">It offers several advantages, including:</h4>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li><strong>Cost-effective transportation:</strong> Water transport is generally more cost-effective compared to land-based transportation over long distances. Barge conveyors can handle large volumes of materials, reducing the overall transportation costs.</li>
                    <li><strong>Accessibility:</strong> Barge conveyors provide access to remote areas or locations with limited infrastructure, as they can navigate through rivers, lakes, and coastal waters.</li>
                    <li><strong>Environmental benefits:</strong> Water transportation is considered a more environmentally friendly option, as it produces lower emissions compared to road or rail transportation.</li>
                    <li><strong>Versatility:</strong> Barge conveyors can handle a wide range of bulk materials, making them suitable for various industries such as mining, agriculture, construction, and logistics.</li>
                    <li><strong>Flexibility:</strong> Barge conveyors can be easily repositioned or relocated to different sites as per the requirements of the project or the availability of material sources.</li>
                  </ul>
                  
                  <p className="mb-6">
                    It's important to note that the specific design and capabilities of barge conveyors can vary depending on factors such as the size of the barge, the length and width of the conveyor belt, the power source, and the type of material being transported.
                  </p>
                </div>
                
                <div className="mb-12">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Mobile Ship Loading</h3>
                  <p className="mb-4">
                    Mobile ship loading refers to the process of loading cargo onto a ship using mobile equipment. This method is often employed in ports and terminals where dedicated loading infrastructure is not available or where flexibility and mobility are required.
                  </p>
                  <p className="mb-4">
                    Mobile ship loading systems typically consist of specialized equipment such as mobile conveyors, stackers, and loaders. These machines are designed to handle various types of cargo, including bulk materials like coal, ore, grains, and liquids.
                  </p>
                  
                  <h4 className="text-xl font-semibold text-foreground mb-4">The process of mobile ship loading involves the following steps:</h4>
                  <ol className="list-decimal pl-6 space-y-3 mb-6">
                    <li><strong>Cargo Preparation:</strong> The cargo, which may be stored in a storage facility or brought directly from another location, needs to be prepared for loading. This may involve sorting, packaging, or other necessary procedures.</li>
                    <li><strong>Mobile Equipment Setup:</strong> The mobile loading equipment is positioned near the ship's cargo holds or loading area. This equipment is often mounted on tracks or wheels, allowing it to move along the ship's length and adapt to different loading requirements.</li>
                    <li><strong>Cargo Transfer:</strong> The cargo is transferred from the storage area or transport vehicles to the mobile equipment. This can be done using conveyor belts, loaders, or other material handling mechanisms.</li>
                    <li><strong>Loading Sequence:</strong> The mobile equipment is operated to transport the cargo from the shore to the ship's hold. Depending on the type of cargo and ship, the loading sequence may vary. For example, for bulk materials, a conveyor system can transport the cargo directly into the ship's hold, while for containerized goods, a stacker crane may be used to load containers onto the ship's deck.</li>
                    <li><strong>Safety and Quality Checks:</strong> Throughout the loading process, safety procedures and quality checks are conducted to ensure that the cargo is loaded correctly and securely. This may involve weighing, inspection, and adherence to safety regulations.</li>
                    <li><strong>Completion and Departure:</strong> Once the loading process is complete, the mobile equipment is moved away from the ship, and the cargo holds are sealed. The ship can then depart for its intended destination.</li>
                  </ol>
                  
                  <p className="mb-4">
                    Mobile ship loading offers several advantages, including flexibility, cost-effectiveness, and adaptability to various cargo types and vessel sizes. It allows ports and terminals to handle cargo efficiently without the need for permanent infrastructure modifications. Additionally, mobile systems can be relocated easily to different areas of the port or even to different ports, enhancing operational versatility.
                  </p>
                </div>
              </div>
            </div>
          </div>
          </section>

        {/* FAQ Section */}
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Common questions about our barge conveyor systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready to Transform Your Marine Operations?",
            subtitle: "Get a custom quote for your barge conveyor requirements today.",
            primaryButton: "Request Marine Quote",
            secondaryButton: "Schedule Consultation"
          }}
          contactInfo={{
            phone: "+91 98765 43210",
            email: "marine@vivianconveyors.com",
            location: "Mumbai, India"
          }}
          background="darker"
        />

      </main>
    </ProductLayout>
  );
};

export default BargeConveyor;
