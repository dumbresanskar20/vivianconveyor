import React, { useState } from 'react';
import gravityChuteConveyorBg from "@/assets/GravityChuteConveyor.png";
import ProductLayout from '../../components/ProductLayout';
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes, ArrowDown, Layers, Droplets, TrendingDown, Battery, Gauge } from 'lucide-react';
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
import { Helmet } from 'react-helmet-async';

const features = [
  'Maintenance-free operation using gravity force',
  'Zero electricity consumption for cost savings',
  'Space-efficient design for tight installations',
  'Gentle handling to prevent material damage',
  'FRP construction for corrosion resistance',
  'Customizable slope angles and configurations',
];

const technicalFeatures = [
  {
    label: "Power Requirement",
    value: "Zero - Gravity powered"
  },
  {
    label: "Material Construction",
    value: "FRP, Stainless Steel, Plastic"
  },
  {
    label: "Operation Type",
    value: "Maintenance-free gravity flow"
  },
  {
    label: "Design",
    value: "Custom slope angles and layouts"
  },
];

const specifications = [
  {
    label: "Slope Angle",
    value: "15-45 degrees"
  },
  {
    label: "Chute Width",
    value: "300-1500 mm"
  },
  {
    label: "Capacity",
    value: "10-200 TPH"
  },
  {
    label: "Material Speed",
    value: "1-5 m/s"
  },
  {
    label: "Length",
    value: "Up to 50 meters"
  },
  {
    label: "Construction",
    value: "FRP, SS304, Mild Steel"
  },
];

const whyChooseFeatures = [
  {
    icon: <Battery className="text-primary" size={40} />,
    title: "Zero Power Consumption",
    description: "Gravity-powered operation eliminates electricity costs"
  },
  {
    icon: <Wrench className="text-primary" size={40} />,
    title: "Maintenance Free",
    description: "Simple design requires minimal maintenance"
  },
  {
    icon: <Shield className="text-primary" size={40} />,
    title: "Gentle Handling",
    description: "Smooth material flow prevents damage"
  },
  {
    icon: <Layers className="text-primary" size={40} />,
    title: "Space Efficient",
    description: "Compact design fits in tight spaces"
  }
];

const advantages = [
  'Cost-efficient operation with no power requirements',
  'Space utilization in tight and confined areas',
  'Gentle handling reduces material damage risk',
  'Low maintenance due to simple design',
  'Corrosion-resistant FRP construction available',
  'Customizable design for specific applications',
];

const applications = [
  'Bulk material handling in manufacturing',
  'Food processing and grain handling',
  'Mining operations for ore transport',
  'Chemical and pharmaceutical industries',
  'Logistics and warehouse operations',
  'Agricultural product processing',
];

const types = [
  'Straight Gravity Chutes',
  'Spiral Gravity Chutes',
  'FRP Spiral Chutes',
  'Stainless Steel Chutes',
];

const industries = [
  'Food Processing',
  'Mining & Quarrying',
  'Chemical Processing',
  'Agriculture',
  'Manufacturing',
  'Logistics & Warehousing',
];

const processSteps = [
  {
    title: "Application Analysis",
    subtitle: "Material & Flow Assessment",
    icon: <Clipboard className="text-primary" size={48} />,
    description: "Comprehensive analysis of material properties, flow requirements, and installation constraints for optimal chute design.",
    activities: [
      "Material Characteristics Study",
      "Flow Rate Requirements",
      "Space Constraints Analysis",
      "Safety Requirements Review"
    ]
  },
  {
    title: "Custom Design",
    subtitle: "Slope & Configuration Engineering",
    icon: <Cog className="text-primary" size={48} />,
    description: "Engineering design with optimal slope angles, material selection, and safety features for smooth gravity flow.",
    activities: [
      "Slope Angle Calculation",
      "Material Selection",
      "Safety Feature Integration",
      "Flow Control Design"
    ]
  },
  {
    title: "Manufacturing",
    subtitle: "Precision Fabrication",
    icon: <Factory className="text-primary" size={48} />,
    description: "High-quality manufacturing using FRP, stainless steel, or other suitable materials with smooth surface finishing.",
    activities: [
      "Material Fabrication",
      "Surface Finishing",
      "Quality Control Testing",
      "Assembly Preparation"
    ]
  },
  {
    title: "Installation",
    subtitle: "Professional Setup",
    icon: <Settings className="text-primary" size={48} />,
    description: "Expert installation with proper alignment, support structures, and safety measures for optimal performance.",
    activities: [
      "Site Preparation",
      "Structural Installation",
      "Alignment & Testing",
      "Safety Commissioning"
    ]
  }
];

const industriesData = [
  {
    title: "Food Processing",
    icon: <Utensils className="text-primary" size={48} />,
    description: "Gravity chutes for handling grains, seeds, processed foods, and other food products with hygienic design requirements.",
    features: ["Food-Grade Materials", "Hygienic Design", "Easy Cleaning"]
  },
  {
    title: "Mining & Quarrying",
    icon: <HardHat className="text-primary" size={48} />,
    description: "Heavy-duty gravity chutes for ore, coal, and mineral transport in mining operations with abrasion-resistant construction.",
    features: ["Heavy-Duty Construction", "Abrasion Resistance", "High Capacity"]
  },
  {
    title: "Chemical Processing",
    icon: <Droplets className="text-primary" size={48} />,
    description: "Corrosion-resistant FRP chutes for chemical powders, granules, and other chemical products requiring special materials.",
    features: ["Chemical Resistance", "FRP Construction", "Safety Features"]
  },
  {
    title: "Agriculture",
    icon: <Wheat className="text-primary" size={48} />,
    description: "Gravity chutes for grain handling, seed processing, and agricultural product transport with gentle handling capabilities.",
    features: ["Gentle Handling", "Weather Resistance", "Easy Maintenance"]
  },
  {
    title: "Manufacturing",
    icon: <Factory className="text-primary" size={48} />,
    description: "Industrial gravity chutes for small parts, components, and manufactured goods with customizable configurations.",
    features: ["Custom Design", "Versatile Applications", "Cost Effective"]
  },
  {
    title: "Logistics & Warehousing",
    icon: <Warehouse className="text-primary" size={48} />,
    description: "Package and parcel handling chutes for distribution centers and warehouses with space-efficient designs.",
    features: ["Space Efficient", "Package Friendly", "Quick Installation"]
  }
];

const additionalIndustriesData = [
  "Pharmaceutical Manufacturing",
  "Cement & Construction Materials",
  "Recycling & Waste Management",
  "Plastics & Polymers",
  "Textile Manufacturing",
  "Paper & Pulp Industry"
];

const applicationsData = [
  {
    title: "Bulk Material Handling",
    icon: <Package size={48} />,
    description: "Gravity transport of bulk materials like grains, powders, and granules"
  },
  {
    title: "Food Processing",
    icon: <Utensils size={48} />,
    description: "Hygienic handling of food products and ingredients"
  },
  {
    title: "Mining Operations",
    icon: <HardHat size={48} />,
    description: "Ore and mineral transport in mining facilities"
  },
  {
    title: "Chemical Transport",
    icon: <Droplets size={48} />,
    description: "Safe handling of chemical powders and granules"
  },
  {
    title: "Manufacturing",
    icon: <Factory size={48} />,
    description: "Component and parts handling in production lines"
  },
  {
    title: "Warehouse Operations",
    icon: <Warehouse size={48} />,
    description: "Package sorting and distribution in logistics centers"
  }
];

const bottomSectionData = {
  title: "Efficient Gravity-Powered Material Transport",
  description: "Gravity chute conveyors represent the most cost-effective and environmentally friendly solution for downward material transport. By harnessing the natural force of gravity, these systems eliminate the need for external power sources, reducing operational costs and environmental impact. Available in various materials including corrosion-resistant FRP construction, our gravity chutes are designed for gentle material handling while maximizing space utilization. From simple straight chutes to complex spiral configurations, these systems provide reliable, maintenance-free operation across diverse industries including food processing, mining, chemical handling, and logistics."
};

const faqData = [
  {
    question: "What are the main advantages of gravity chute conveyors?",
    answer: "Gravity chutes offer zero power consumption, maintenance-free operation, space efficiency, gentle material handling, and cost-effective transport. They eliminate electricity costs and require minimal maintenance due to their simple design."
  },
  {
    question: "What materials can be transported using gravity chutes?",
    answer: "Gravity chutes can handle bulk materials like grains, powders, granules, small parts, chemicals, food products, and other free-flowing materials. The chute design is customized based on material properties and flow characteristics."
  },
  {
    question: "How do you determine the optimal slope angle for a gravity chute?",
    answer: "The slope angle is determined based on material properties (friction coefficient, particle size, density), desired flow speed, space constraints, and safety requirements. Typically ranges from 15-45 degrees for optimal performance."
  },
  {
    question: "What are the benefits of FRP construction for gravity chutes?",
    answer: "FRP (Fiber Reinforced Plastic) offers excellent corrosion resistance, chemical compatibility, smooth surface finish, lightweight construction, durability, and low maintenance requirements, making it ideal for harsh environments."
  },
  {
    question: "Can gravity chutes be customized for specific applications?",
    answer: "Yes, gravity chutes can be fully customized including slope angles, dimensions, material construction, entry/exit points, flow control features, and safety measures to meet specific application requirements."
  },
  {
    question: "What safety measures are incorporated in gravity chute systems?",
    answer: "Safety features include proper guarding, emergency stops, flow control mechanisms, anti-jam devices, proper lighting, safety signage, and compliance with industrial safety standards to ensure safe operation."
  }
];

const GravityChuteConveyor = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <ProductLayout>

         <Helmet>
              <title>FRP Spiral Chute| VIVIAN CONVEYORS INDIA</title>
              <meta name="description" content="FRP Spiral Chute Conveyor make the use of gravity, they help to take goods downward easily. These are maintenance free & save electricity." />
              <meta name="keywords" content="FRP Spiral Chute | Chute Conveyor | Vivian Conveyor" />
            </Helmet>
      <main className="pt-0 bg-background">
        
        {/* Hero Section */}
        <ProductHero
          title="Gravity Chute Conveyor"
          subtitle=""
          description="Efficient gravity-powered conveyor systems for downward material transport. Maintenance-free operation with zero electricity consumption, perfect for bulk materials, food processing, mining, and industrial applications."
          features={features}
          ctaText="Get Quote"
          secondaryCtaText="Download Specs"
          backgroundImage={gravityChuteConveyorBg}
        />

        <VideoGallerySection
          title="Product Videos"
          subtitle="Watch our gravity chute conveyors in action for efficient material handling operations"
          videos={[
            "https://vivianconveyors.in/wp-content/uploads/2025/11/FRP-Chute-with-conveyor.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/11/FRP-Chute-.mp4"
          ]}
          altPrefix="Gravity Chute Conveyor"
        />
        <CTASection 
          ctaSection={{
            title: "Ready for Gravity Chute Conveyor?",
            subtitle: "Get a custom gravity chute conveyor solution for your operations.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />

        <PhotoGallerySection
          title="Project Gallery"
          subtitle="View our gravity chute conveyor installations across various industries"
          images={[
    "https://vivianconveyors.in/wp-content/uploads/2022/02/FRP-CHUTE--1024x613.jpeg",
    "https://vivianconveyors.in/wp-content/uploads/2024/01/chute.jpeg",
    "https://vivianconveyors.in/wp-content/uploads/2022/02/Gravity-1-e1754377043323.png",
    "https://vivianconveyors.in/wp-content/uploads/2024/01/Round-Spiral-chute-of-Conveyor-2-1024x724.jpg",
    "https://vivianconveyors.in/wp-content/uploads/2024/01/Round-Spiral-chute-of-Conveyor-1-1024x724.jpg",
]}
          altPrefix="Gravity Chute Conveyor"
        />
         <CTASection 
          ctaSection={{
            title: "Ready for Gravity Chute Conveyor?",
            subtitle: "Get a custom gravity chute conveyor solution for your operations.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />

        {/* Product Features Section */}
        <ProductFeaturesSection
          product="Gravity Chute Conveyors"
          heading="Why Choose Our Gravity Chutes"
          description="Engineered for cost-effective, maintenance-free material transport using natural gravity force"
          features={whyChooseFeatures}
        />
         <CTASection 
          ctaSection={{
            title: "Ready for Gravity Chute Conveyor?",
            subtitle: "Get a custom gravity chute conveyor solution for your operations.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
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
            title: "Ready for Gravity Chute Conveyor?",
            subtitle: "Get a custom gravity chute conveyor solution for your operations.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />


        {/* Showcase Section with Tabs */}
        <ShowcaseSection
          title="Gravity Chute Solutions"
          subtitle="Comprehensive gravity-powered transport systems"
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={["System Types", "Key Advantages"]}
        >
          {activeTab === 0 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Complete Gravity Transport Solutions</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-primary">Straight Gravity Chutes</h4>
                  <p className="text-foreground mb-4">
                    Simple straight-line chutes for direct downward material transport with controlled slope angles 
                    for optimal flow speed and gentle handling.
                  </p>
                  <ul className="space-y-2 text-foreground">
                    <li>• Direct material flow</li>
                    <li>• Adjustable slope angles</li>
                    <li>• Simple installation</li>
                    <li>• Cost-effective solution</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-primary">FRP Spiral Chutes</h4>
                  <p className="text-foreground mb-4">
                    Advanced spiral chutes made from fiber-reinforced plastic offering corrosion resistance, 
                    smooth flow, and space-efficient design for complex installations.
                  </p>
                  <ul className="space-y-2 text-foreground">
                    <li>• Corrosion-resistant FRP construction</li>
                    <li>• Space-efficient spiral design</li>
                    <li>• Smooth surface finish</li>
                    <li>• Custom configurations</li>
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
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Zero Power Consumption</b><br /><span className="text-foreground text-sm">Gravity-powered operation eliminates electricity costs</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Maintenance Free</b><br /><span className="text-foreground text-sm">Simple design requires minimal maintenance</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Space Efficient</b><br /><span className="text-foreground text-sm">Compact design fits in tight spaces</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Gentle Handling</b><br /><span className="text-foreground text-sm">Smooth flow prevents material damage</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Corrosion Resistant</b><br /><span className="text-foreground text-sm">FRP construction for harsh environments</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Custom Design</b><br /><span className="text-foreground text-sm">Tailored to specific applications</span></span></li>
                </ul>
              </div>
            </div>
          )}
        </ShowcaseSection>
        <CTASection 
          ctaSection={{
            title: "Ready for Gravity Chute Conveyor?",
            subtitle: "Get a custom gravity chute conveyor solution for your operations.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />


        {/* How We Work Process Section */}
        <ProcessSection
          title="How We Work"
          subtitle="Our systematic approach ensures optimal gravity chute solutions for your specific material handling requirements."
          steps={processSteps}
          background="dark"
        />  

<CTASection 
          ctaSection={{
            title: "Ready for Gravity Chute Conveyor?",
            subtitle: "Get a custom gravity chute conveyor solution for your operations.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />


        {/* Industries We Serve Section */}
        <IndustriesSection
          title="Industries We Serve"
          subtitle="Specialized gravity chute solutions across diverse industries requiring cost-effective and maintenance-free material transport."
          industries={industriesData}
          additionalIndustries={additionalIndustriesData}
          background="darker"
        />
         <CTASection 
          ctaSection={{
            title: "Ready for Gravity Chute Conveyor?",
            subtitle: "Get a custom gravity chute conveyor solution for your operations.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />

        {/* Applications Section */}
        <ApplicationsSection
          title="Applications of"
          productName="Gravity Chute Conveyors"
          subtitle="Versatile gravity-powered transport solutions for diverse material handling needs"
          applications={applicationsData}
          bottomSection={bottomSectionData}
          background="dark"
        />

        <CTASection 
          ctaSection={{
            title: "Ready for Gravity Chute Conveyor?",
            subtitle: "Get a custom gravity chute conveyor solution for your operations.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />


        {/* SEO Content Section */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none text-foreground">
              
              <h2 className="text-3xl font-bold text-foreground mb-8">What is a Gravity Chute Conveyor?</h2>
              
              <p className="mb-6">
                A gravity chute, also known as a gravity conveyor chute or gravity slide, is a type of decline conveyor system that relies on gravity to move items or materials from a higher level to a lower level. It consists of a sloped channel or enclosed tube through which items slide under the influence of their own weight, without the need for external power sources. Gravity chutes are commonly used for transporting bulk materials, small packages, and other items that can flow easily.
              </p>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Advantages of Gravity Chute Conveyor</h3>
              
              <p className="mb-6">
                Making the use of gravity chute conveyor helps to take goods downward. It is maintenance free, saves electricity, saves space and manpower. Spiral chutes are the only option instead of down-comer conveyor.
              </p>

              <div className="bg-card p-6 rounded-lg mb-8">
                <h4 className="text-xl font-semibold text-foreground mb-4">Key Features and Characteristics</h4>
                <ul className="space-y-3">
                  <li><strong className="text-foreground">Slope Angle:</strong> Gravity chutes are designed with a specific slope angle that allows items to slide down smoothly and at a controlled speed. The slope angle is carefully determined based on factors such as the materials properties, desired speed of descent, and space constraints.</li>
                  <li><strong className="text-foreground">Material and Construction:</strong> Gravity chutes are often made of materials such as stainless steel, plastic, or other durable materials that facilitate smooth movement and prevent excessive wear. The inner surface of the chute may be lined or coated with materials that reduce friction and prevent damage to the transported items.</li>
                  <li><strong className="text-foreground">Entry and Exit Points:</strong> Gravity chutes typically have entry points at higher elevations and exit points at lower elevations, enabling a seamless flow of materials. These entry and exit points may be connected to other conveyor systems or production processes.</li>
                  <li><strong className="text-foreground">Control and Safety Measures:</strong> While gravity chutes don't require motors or power sources to operate, control mechanisms such as baffles, guides, and diverters can be incorporated to ensure items move smoothly and avoid jams. Safety measures are also implemented to prevent worker injuries and ensure safe operation.</li>
                </ul>
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Industry Applications</h3>
              
              <p className="mb-6">
                Gravity chutes are commonly used in industries such as logistics, manufacturing, mining, agriculture, and food processing. They offer several advantages, including:
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Cost-Efficiency</h4>
                  <p>Gravity chutes don't require external power sources, reducing energy consumption and operating costs.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Space Utilization</h4>
                  <p>Gravity chutes can be designed to fit into tight spaces and navigate around existing equipment, making them suitable for locations with limited room.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Gentle Handling</h4>
                  <p>Gravity chutes provide gentle handling of materials, reducing the risk of damage to fragile items.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Low Maintenance</h4>
                  <p>Due to their simple design and lack of complex moving parts, gravity chutes generally require less maintenance compared to motor-driven conveyors.</p>
                </div>
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-6">FRP Spiral Chutes - Advanced Solution</h3>
              
              <p className="mb-6">
                An FRP (Fiber Reinforced Plastic) spiral chute is a specific type of gravity chute that is constructed using composite materials made from a combination of fiberglass and resin. FRP materials are known for their strength, durability, and corrosion resistance, making them suitable for various industrial applications, including chute systems.
              </p>

              <div className="bg-card p-6 rounded-lg mb-8">
                <h4 className="text-xl font-semibold text-foreground mb-4">Key Features and Benefits of FRP Spiral Chutes</h4>
                <ul className="space-y-3">
                  <li><strong className="text-foreground">Corrosion Resistance:</strong> FRP materials are highly resistant to corrosion, chemicals, and environmental factors. This makes FRP spiral chutes suitable for applications in harsh or corrosive environments.</li>
                  <li><strong className="text-foreground">Strength and Durability:</strong> The combination of fiberglass and resin in FRP materials provides exceptional strength and durability. This ensures that the spiral chute can handle the weight of transported items and withstand continuous use.</li>
                  <li><strong className="text-foreground">Smooth Surface:</strong> FRP spiral chutes are designed with a smooth inner surface that facilitates the smooth flow of materials without causing excessive wear or damage to the items being transported.</li>
                  <li><strong className="text-foreground">Customizable Design:</strong> FRP spiral chutes can be customized to meet specific application requirements, including the desired slope angle, entry and exit points, and any additional features needed for control and safety.</li>
                  <li><strong className="text-foreground">Easy Installation:</strong> FRP spiral chutes are often prefabricated and easy to install, reducing the need for extensive construction work.</li>
                  <li><strong className="text-foreground">Low Maintenance:</strong> FRP materials require minimal maintenance and do not corrode, rust, or degrade over time, contributing to the long-term reliability of the chute.</li>
                </ul>
              </div>

              <p className="mb-6">
                FRP spiral chutes find applications in various industries, including food processing, mining, agriculture, manufacturing, and logistics. They are commonly used for handling products like grains, seeds, chemicals, and small parts.
              </p>

              <div className="bg-primary/10 border border-primary/20 p-6 rounded-lg">
                <p className="text-foreground">
                  <strong>Important Considerations:</strong> When designing and implementing an FRP spiral chute system, it's important to consider factors such as the type of materials being transported, the required slope angle, the available space, safety regulations, and the overall production process. Proper design and installation are essential to ensure that the chute operates smoothly and safely. As with any chute system, safety measures, proper maintenance, and adherence to industry standards are vital to ensure the effective and safe operation of FRP spiral chutes.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Common questions about our gravity chute conveyor systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready for Zero-Power Transport?",
            subtitle: "Get a custom quote for your gravity chute conveyor requirements today.",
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

export default GravityChuteConveyor;
