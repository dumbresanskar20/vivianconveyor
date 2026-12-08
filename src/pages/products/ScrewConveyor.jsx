import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes, Lightbulb, Move, Timer, Layers, DollarSign, TrendingUp, Maximize, Grip, ArrowUpDown, RotateCcw, Zap as Lightning, Shuffle, TrendingUp as InclineIcon, TrendingDown as DeclineIcon, Mountain, ArrowDown, ArrowUp, Building, Repeat, Droplets, Pickaxe, ArrowRight } from 'lucide-react';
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
import CTASection from '../../components/CtaSection';

// Data for Screw Conveyor
const features = [
  'Versatile handling of dry, non-free flowing materials',
  'Rotating helical screw blade for efficient material movement',
  'Enclosed design prevents dust and contamination',
  'Horizontal, inclined, and vertical configurations available',
  'Compact design saves space compared to other conveyor types',
  'Durable construction for heavy loads and abrasive materials'
];

const technicalFeatures = [
  {
    label: "Material Range",
    value: "Dry to non-free flowing materials"
  },
  {
    label: "Design Types",
    value: "Horizontal, inclined, vertical options"
  },
  {
    label: "Construction",
    value: "Steel/stainless steel helical flights"
  },
  {
    label: "Containment",
    value: "Enclosed design for dust control"
  }
];

const specifications = [
  {
    label: "Conveyor Type",
    value: "Screw Conveyor with Helical Flight"
  },
  {
    label: "Material Handling",
    value: "Bulk materials - powders to granules"
  },
  {
    label: "Orientations",
    value: "Horizontal, Inclined, Vertical"
  },
  {
    label: "Flight Material",
    value: "Steel or Stainless Steel"
  },
  {
    label: "Casing Options",
    value: "Open trough or enclosed tube"
  },
  {
    label: "Drive System",
    value: "Motor with gearbox/belt drive"
  },
  {
    label: "Bearing Support",
    value: "End bearings with shaft seals"
  },
  {
    label: "Dust Control",
    value: "Enclosed design prevents spillage"
  },
  {
    label: "Applications",
    value: "Agriculture, food, mining, construction"
  }
];

const whyChooseFeatures = [
  {
    icon: <Repeat className="text-primary" size={40} />,
    title: "Reliable & Cost-Effective",
    description: "One of the most reliable and cost-effective methods for conveying bulk materials"
  },
  {
    icon: <Package className="text-primary" size={40} />,
    title: "Versatile Material Handling",
    description: "Handles wide variety from agro chemicals to spices, salt, flour, and detergents"
  },
  {
    icon: <Shield className="text-primary" size={40} />,
    title: "Dust Control",
    description: "Enclosed design prevents dust and contamination, ideal for food and chemical industries"
  },
  {
    icon: <Maximize className="text-primary" size={40} />,
    title: "Compact Design",
    description: "Space-saving design with horizontal, inclined, and vertical configurations"
  }
];

const processSteps = [
  {
    title: "Analysis",
    subtitle: "Material & Application Study",
    icon: <Clipboard className="text-primary" size={48} />,
    description: "We analyze your bulk material properties, handling requirements, and space constraints to design optimal screw conveyor solutions.",
    activities: [
      "Material Analysis",
      "Flow Requirements",
      "Space Assessment",
      "Configuration Planning"
    ]
  },
  {
    title: "Design",
    subtitle: "Custom Engineering",
    icon: <Cog className="text-primary" size={48} />,
    description: "Our engineering team designs custom screw conveyors with appropriate flight design, casing, and drive systems for your application.",
    activities: [
      "Flight Design",
      "Casing Selection",
      "Drive Sizing",
      "Performance Optimization"
    ]
  },
  {
    title: "Implementation",
    subtitle: "Installation & Support",
    icon: <Wrench className="text-primary" size={48} />,
    description: "Professional installation with comprehensive training and ongoing maintenance support for optimal conveyor performance.",
    activities: [
      "Professional Installation",
      "System Testing",
      "Operator Training",
      "Maintenance Support"
    ]
  }
];

const industriesData = [
  {
    title: "Agriculture",
    icon: <Wheat className="text-primary" size={48} />,
    description: "Agricultural operations for conveying grains, seeds, and feed between processing stages.",
    features: ["Grain Handling", "Seed Processing", "Feed Transport"]
  },
  {
    title: "Food Processing",
    icon: <Utensils className="text-primary" size={48} />,
    description: "Food industry applications for moving ingredients, powders, and bulk food items safely.",
    features: ["Ingredient Handling", "Powder Transport", "Food Safety"]
  },
  {
    title: "Mining & Quarrying",
    icon: <Pickaxe className="text-primary" size={48} />,
    description: "Mining operations for efficient transport of minerals, ores, and bulk materials.",
    features: ["Mineral Transport", "Ore Handling", "Heavy Duty"]
  },
  {
    title: "Construction",
    icon: <Building2 className="text-primary" size={48} />,
    description: "Construction industry for handling cement, sand, aggregates, and building materials.",
    features: ["Cement Handling", "Aggregate Transport", "Material Processing"]
  },
  {
    title: "Wastewater Treatment",
    icon: <Droplets className="text-primary" size={48} />,
    description: "Wastewater facilities for dewatering sludge and transporting waste materials.",
    features: ["Sludge Handling", "Waste Transport", "Dewatering"]
  },
  {
    title: "Chemical Processing",
    icon: <Factory className="text-primary" size={48} />,
    description: "Chemical industry for handling powders, granules, and various chemical materials.",
    features: ["Chemical Handling", "Powder Transport", "Contamination Control"]
  }
];

const additionalIndustriesData = [
  "Pharmaceutical Manufacturing",
  "Plastics & Polymers",
  "Recycling Facilities",
  "Power Generation",
  "Pulp & Paper",
  "Textile Manufacturing"
];

const applicationsData = [
  {
    title: "Horizontal Screw",
    icon: <ArrowRight size={48} />,
    description: "Horizontal material movement for grain processing, agriculture, and food production"
  },
  {
    title: "Inclined Screw",
    icon: <InclineIcon size={48} />,
    description: "Angled transport for elevating materials from lower to higher levels"
  },
  {
    title: "Vertical Screw",
    icon: <ArrowUp size={48} />,
    description: "Vertical transport when floor space is limited and lifting is essential"
  },
  {
    title: "Flexible Screw",
    icon: <RotateCcw size={48} />,
    description: "Flexible design for tight spaces and non-linear material paths"
  },
  {
    title: "Shaftless Screw",
    icon: <Repeat size={48} />,
    description: "No central shaft for handling sticky materials like sludge and food waste"
  }
];

const bottomSectionData = {
  title: "Efficient Bulk Material Handling",
  description: "Screw conveyors are essential, cost-effective equipment in various industries, designed for moving materials in controlled, enclosed environments. With versatile configurations including horizontal, inclined, and vertical options, they provide reliable solutions for bulk material handling from agriculture to mining, food processing to construction."
};

const faqData = [
  {
    question: "What types of materials can screw conveyors handle?",
    answer: "Screw conveyors can handle a wide variety of bulk materials ranging from dry, non-free flowing materials like agro chemical powder, spices, salt, flour, detergents, grains, seeds, minerals, and many other bulk materials."
  },
  {
    question: "What are the main advantages of screw conveyors?",
    answer: "Key advantages include reliable and cost-effective operation, versatile material handling, compact space-saving design, excellent dust control with enclosed design, and durability for heavy loads and abrasive materials."
  },
  {
    question: "What configurations are available for screw conveyors?",
    answer: "Screw conveyors are available in horizontal, inclined, vertical, flexible, and shaftless configurations. Each type is designed for specific applications and material handling requirements."
  },
  {
    question: "Are there any limitations to screw conveyors?",
    answer: "Limitations include energy consumption requirements, suitability for short to moderate distances, and potential for clogging with sticky materials if not properly designed. However, proper design can minimize these issues."
  },
  {
    question: "How do inclined screw conveyors help with plant layout?",
    answer: "Inclined screw conveyors solve the need for conveying bulk materials at specific distances while elevating them. They help create optimum plant layouts, reduce equipment count, avoid manual movements, and increase productivity."
  }
];

const ScrewConveyor = () => {
  const [activeTab, setActiveTab] = React.useState(0);

  return (
    <ProductLayout>
      <Helmet>
        <title>Screw Conveyor</title>
        <meta name="description" content="Screw conveyors are one of the most reliable and cost-effective methods for conveying bulk materials. Due to their versatility, screw conveyors can convey a wide variety of bulk materials ranging from dry, non free flowing material like agro chemical powder, spices, salt, flour, detergents etc. with hopper inclined screw." />
        <meta name="keywords" content="Screw conveyors - VIVIAN CONVEYORS INDIA" />
      </Helmet>
      <main className="pt-0 bg-background">
        <ProductHero
          title="Screw"
          subtitle="Conveyor"
          description="One of the most reliable and cost-effective methods for conveying bulk materials. Versatile screw conveyors handle a wide variety of materials from dry, non-free flowing substances like agro chemicals, spices, salt, flour, and detergents with superior efficiency."
        />
        
        {/* Why Choose Section */}
        <section className="py-10 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProductFeaturesSection
              product="Screw Conveyor"
              heading="Why Choose Our Screw Conveyor?"
              description="Reliable, efficient, and versatile. Our screw conveyors provide superior performance for handling various bulk materials in challenging environments."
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
            title: "Need a Custom Screw Conveyor Solution?",
            subtitle: "Get expert consultation and pricing for your bulk material handling needs.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />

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
          subtitle="Explore the versatility and configurations of our screw conveyor systems"
          tabs={["Overview", "Types", "Components"]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        >
          {activeTab === 0 && (
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">What is a Screw Conveyor?</h3>
              <p className="text-foreground mb-4">
                A screw conveyor is a versatile mechanism that uses a rotating helical screw blade (flight) housed within a tube or trough to move bulk materials efficiently from one point to another. It can operate in horizontal, inclined, or vertical orientations.
              </p>
              <p className="text-foreground text-sm">
                The enclosed design prevents dust and contamination while providing reliable, cost-effective material handling for various industries.
              </p>
            </div>
          )}
          {activeTab === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Types of Screw Conveyors</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Horizontal Screw</b><br /><span className="text-foreground text-sm">For horizontal material movement</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Inclined Screw</b><br /><span className="text-foreground text-sm">Moves materials at an angle</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Vertical Screw</b><br /><span className="text-foreground text-sm">Vertical transport for limited space</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Flexible Screw</b><br /><span className="text-foreground text-sm">Bends around obstacles</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Shaftless Screw</b><br /><span className="text-foreground text-sm">For sticky materials</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Custom Designs</b><br /><span className="text-foreground text-sm">Tailored to specific needs</span></span></li>
                </ul>
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Key Components</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Helical Screw Blade</b><br /><span className="text-foreground text-sm">Central rotating flight component</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Trough or Tube</b><br /><span className="text-foreground text-sm">Open or enclosed casing</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Drive Motor</b><br /><span className="text-foreground text-sm">Powers screw rotation</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>End Bearings</b><br /><span className="text-foreground text-sm">Support and reduce friction</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Shaft Seals</b><br /><span className="text-foreground text-sm">Prevent material leakage</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Inlet/Outlet Points</b><br /><span className="text-foreground text-sm">Material entry and exit</span></span></li>
                </ul>
              </div>
            </div>
          )}
        </ShowcaseSection>

        {/* How We Work Process Section */}
        <ProcessSection
          title="How We Work"
          subtitle="Our systematic approach ensures optimal screw conveyor solutions tailored to your specific bulk material handling requirements and operational needs."
          steps={processSteps}
          background="darker"
        />

        {/* Industries We Serve Section */}
        <IndustriesSection
          title="Industries We Serve"
          subtitle="Providing reliable screw conveyor solutions across industries requiring efficient bulk material handling and processing capabilities."
          industries={industriesData}
          additionalIndustries={additionalIndustriesData}
          background="dark"
        />

        {/* Applications Section */}
        <ApplicationsSection
          title="Applications of"
          productName="Screw Conveyors"
          subtitle="Versatile bulk material handling solutions for diverse industrial applications"
          applications={applicationsData}
          bottomSection={bottomSectionData}
          background="darker"
        />

        {/* SEO Content Section */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none text-foreground">
              
              <h2 className="text-3xl font-bold text-foreground mb-8">What is a Screw Conveyor?</h2>
              
              <p className="mb-6">
                A Screw Conveyor is a versatile mechanism used to move bulk materials, typically in a horizontal or inclined orientation. It uses a rotating helical screw blade, called a "flight," housed within a tube or trough, to convey various materials efficiently from one point to another.
              </p>

              <p className="mb-6">
                Screw conveyors are one of the most reliable and cost-effective methods for conveying bulk materials. Due to their versatility, screw conveyors can convey a wide variety of bulk materials ranging from dry, non-free flowing material like agro chemical powder, spices, salt, flour, detergents etc. with hopper inclined screw.
              </p>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Key Components of a Screw Conveyor</h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">1. Helical Screw Blade (Flight)</h4>
                  <p>The central rotating component of the conveyor, usually made from durable steel or stainless steel. Spiral shape facilitates the forward movement of materials as it rotates.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">2. Trough or Tube</h4>
                  <p>The casing around the screw, which can be open (trough) or enclosed (tube). Enclosed designs help contain dust and prevent material spillage, while open troughs provide easy maintenance access.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">3. Drive Motor</h4>
                  <p>Powers the rotation of the screw and determines the conveyor's speed and capacity. Usually connected to the screw via a gearbox or belt drive to maintain consistent, controlled operation.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">4. End Bearings and Shaft Seals</h4>
                  <p>Bearings on both ends support the screw and help reduce friction. Seals prevent leakage of materials, especially when dealing with fine or fluid materials.</p>
                </div>
              </div>

              <div className="bg-card p-6 rounded-lg mb-8">
                <h4 className="text-xl font-semibold text-foreground mb-4">5. Inlet and Outlet Points</h4>
                <p>Entry and exit points for loading and discharging materials, designed for optimal material flow and system integration.</p>
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Types of Screw Conveyors</h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Horizontal Screw Conveyor</h4>
                  <p>Moves materials horizontally, commonly used in handling bulk materials in grain processing, agriculture, and food production.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Inclined Screw Conveyor</h4>
                  <p>Moves materials at an angle, with higher incline angles requiring more power. Useful for transferring materials from lower levels to elevated positions.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Vertical Screw Conveyor</h4>
                  <p>Transports materials vertically, typically used when floor space is limited, and lifting materials is essential.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Flexible Screw Conveyor</h4>
                  <p>Made from flexible plastic or stainless steel, allowing it to bend around obstacles. Suited for tight spaces and moving materials over longer, non-linear paths.</p>
                </div>
              </div>

              <div className="bg-card p-6 rounded-lg mb-8">
                <h4 className="text-xl font-semibold text-foreground mb-4">Shaftless Screw Conveyor</h4>
                <p>Has no central shaft, allowing it to handle sticky or sluggish materials like sludge, pulp, or food waste more effectively.</p>
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Inclined Screw Conveyors</h3>
              
              <p className="mb-6">
                Inclined screw conveyors are used to convey and elevate bulk materials from one level to another. Depending upon the bulk material handling, proper design and construction of an inclined screw conveyor will be provided, we have many years of experience in manufacturing, installation and service.
              </p>

              <p className="mb-6">
                Inclined screw conveyors solve the basic need for conveying bulk materials at specific distances while elevating it. Because of equipment stack up, inclined screw conveyors are needed to create the optimum plant layout and reduce the number of equipment in the process flow which avoids manual movements and increases productivity.
              </p>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Applications of Screw Conveyors</h3>
              
              <div className="bg-card p-6 rounded-lg mb-8">
                <ul className="space-y-3">
                  <li><strong className="text-foreground">Agriculture:</strong> For conveying grains, seeds, and feed between different processing stages.</li>
                  <li><strong className="text-foreground">Food Processing:</strong> Used for moving ingredients, powders, and other bulk food items.</li>
                  <li><strong className="text-foreground">Mining and Quarrying:</strong> Efficiently transports minerals, ores, and other bulk materials.</li>
                  <li><strong className="text-foreground">Wastewater Treatment:</strong> Commonly used for dewatering sludge and transporting waste.</li>
                  <li><strong className="text-foreground">Construction:</strong> For handling materials like cement, sand, and aggregates.</li>
                </ul>
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Advantages of Screw Conveyors</h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Efficient Material Movement</h4>
                  <p>Handles a variety of materials, from granules to powders, efficiently with consistent flow rates.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Compact Design</h4>
                  <p>Saves space compared to other conveyor types, especially when configured vertically or inclined.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Dust Control</h4>
                  <p>The enclosed design prevents dust and contamination, making it ideal for food and chemical industries.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Customizable</h4>
                  <p>Can be adapted with different diameters, screw lengths, and materials for specific applications.</p>
                </div>
              </div>

              <div className="bg-card p-6 rounded-lg mb-8">
                <h4 className="text-xl font-semibold text-foreground mb-4">Durable Construction</h4>
                <p>Built to withstand heavy loads and abrasive materials, with options for corrosion-resistant materials for harsh environments.</p>
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Limitations of Screw Conveyors</h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Energy Consumption</h4>
                  <p>Requires consistent power, especially for high inclines or heavy materials, which can increase operational costs.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Limited Distance</h4>
                  <p>Generally suitable for short to moderate conveying distances, as material degradation can occur over longer distances.</p>
                </div>
              </div>

              <div className="bg-card p-6 rounded-lg mb-8">
                <h4 className="text-xl font-semibold text-foreground mb-4">Potential for Clogging</h4>
                <p>Sticky or cohesive materials can sometimes clog the conveyor if not appropriately designed for the specific material characteristics.</p>
              </div>

              <div className="bg-primary/10 border border-primary/20 p-6 rounded-lg">
                <p className="text-foreground">
                  <strong>Summary:</strong> In summary, screw conveyors are essential, cost-effective equipment in various industries, designed for moving materials in controlled, enclosed environments. With proper design considerations and regular maintenance, they provide reliable and efficient bulk material handling solutions across diverse applications from agriculture to mining, food processing to construction.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Common questions about our screw conveyor systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready to Optimize Your Bulk Material Handling?",
            subtitle: "Get a custom quote for your screw conveyor requirements today.",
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

export default ScrewConveyor;
