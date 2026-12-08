import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import spiralGravityChuteImg from "@/assets/StainlessSteelSpiralGravityChute.jpg";
import ProductLayout from '../../components/ProductLayout';
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes, RotateCw, Droplets, Battery, Sparkles } from 'lucide-react';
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
import VideoGallery from '../../components/VideoGallery';

const features = [
  'SS 304 stainless steel construction for corrosion resistance',
  'Gravity-powered operation with no electricity required',
  'Spiral design for controlled gradual descent',
  'Smooth polished surface minimizes friction',
  'Space-efficient vertical transportation solution',
  'Low maintenance with minimal operational costs',
];

const technicalFeatures = [
  {
    label: "Material Grade",
    value: "SS 304 stainless steel"
  },
  {
    label: "Operation",
    value: "Gravity-powered, no electricity"
  },
  {
    label: "Design",
    value: "Spiral configuration"
  },
  {
    label: "Surface Finish",
    value: "Smooth polished finish"
  },
];

const specifications = [
  {
    label: "Material",
    value: "SS 304 Stainless Steel"
  },
  {
    label: "Diameter",
    value: "300-2000 mm (customizable)"
  },
  {
    label: "Length",
    value: "2-20 meters (customizable)"
  },
  {
    label: "Pitch Angle",
    value: "15-45 degrees (adjustable)"
  },
  {
    label: "Capacity",
    value: "50-500 kg/hr"
  },
  {
    label: "Finish",
    value: "Mirror/Satin polish"
  },
];

const whyChooseFeatures = [
  {
    icon: <RotateCw className="text-primary" size={40} />,
    title: "Spiral Efficiency",
    description: "Controlled gradual descent using gravitational force with space-efficient design"
  },
  {
    icon: <Droplets className="text-primary" size={40} />,
    title: "SS 304 Construction",
    description: "High resistance to corrosion and rust, ideal for moisture and chemical environments"
  },
  {
    icon: <Battery className="text-primary" size={40} />,
    title: "Power-Free Operation",
    description: "No motors or electrical power required, reducing energy costs and maintenance needs"
  },
  {
    icon: <Sparkles className="text-primary" size={40} />,
    title: "Smooth Surface",
    description: "Polished SS 304 surface reduces material sticking and facilitates consistent flow"
  }
];

const advantages = [
  'Zero operational costs with gravity-powered operation',
  'Excellent corrosion and rust resistance',
  'Minimal maintenance requirements',
  'Space-efficient spiral design saves floor space',
  'Smooth surface prevents material sticking',
  'Suitable for food-grade applications',
];

const applications = [
  'Warehouse material handling and logistics',
  'Food processing and packaging industries',
  'Mining and mineral processing operations',
  'Agricultural grain and seed handling',
  'Pharmaceutical material transport',
  'Chemical and bulk material processing',
];

const types = [
  'Standard Spiral Gravity Chutes',
  'Enclosed Spiral Chutes with Covers',
  'Food-Grade Hygienic Chutes',
  'Heavy-Duty Industrial Chutes',
];

const industries = [
  'Warehousing & Logistics',
  'Food Processing',
  'Mining & Minerals',
  'Agriculture',
  'Pharmaceuticals',
  'Chemical Processing',
];

const processSteps = [
  {
    title: "Assessment",
    subtitle: "Site & Material Analysis",
    icon: <Clipboard className="text-primary" size={48} />,
    description: "Comprehensive evaluation of material properties, space constraints, and flow requirements for optimal chute design.",
    activities: [
      "Material Analysis",
      "Space Assessment",
      "Flow Requirements",
      "Environmental Conditions"
    ]
  },
  {
    title: "Design",
    subtitle: "Custom Engineering",
    icon: <Cog className="text-primary" size={48} />,
    description: "Detailed engineering design considering material characteristics, descent angle, and space optimization.",
    activities: [
      "Spiral Configuration",
      "Pitch Angle Calculation",
      "Diameter Sizing",
      "Surface Finish Selection"
    ]
  },
  {
    title: "Manufacturing",
    subtitle: "Precision Fabrication",
    icon: <Factory className="text-primary" size={48} />,
    description: "High-quality fabrication using premium SS 304 stainless steel with precision welding and finishing.",
    activities: [
      "SS 304 Fabrication",
      "Precision Welding",
      "Surface Polishing",
      "Quality Control"
    ]
  },
  {
    title: "Installation",
    subtitle: "Professional Setup",
    icon: <Settings className="text-primary" size={48} />,
    description: "Expert installation with proper alignment and testing to ensure optimal performance.",
    activities: [
      "Professional Installation",
      "Alignment Testing",
      "Flow Verification",
      "Performance Validation"
    ]
  }
];

const industriesData = [
  {
    title: "Warehousing & Logistics",
    icon: <Warehouse className="text-primary" size={48} />,
    description: "Efficient transport of cartons, packages, and parcels between different levels in distribution centers.",
    features: ["Package Handling", "Multi-Level Transport", "Space Optimization"]
  },
  {
    title: "Food Processing",
    icon: <Utensils className="text-primary" size={48} />,
    description: "Hygienic handling of food products with food-safe SS 304 stainless steel construction.",
    features: ["Food-Safe Materials", "Hygienic Design", "Easy Cleaning"]
  },
  {
    title: "Mining & Minerals",
    icon: <HardHat className="text-primary" size={48} />,
    description: "Reliable transport of bulk materials like ores, minerals, and aggregates in harsh environments.",
    features: ["Bulk Material Handling", "Corrosion Resistance", "Heavy-Duty Construction"]
  },
  {
    title: "Agriculture",
    icon: <Wheat className="text-primary" size={48} />,
    description: "Gentle handling of grains, seeds, and agricultural products with minimal damage.",
    features: ["Grain Transport", "Seed Handling", "Gentle Flow"]
  },
  {
    title: "Pharmaceuticals",
    icon: <Package className="text-primary" size={48} />,
    description: "Clean, contamination-free transport of pharmaceutical materials and products.",
    features: ["Contamination Control", "Clean Environment", "Precise Flow"]
  },
  {
    title: "Chemical Processing",
    icon: <Factory className="text-primary" size={48} />,
    description: "Chemical-resistant handling of various industrial chemicals and bulk materials.",
    features: ["Chemical Resistance", "Bulk Processing", "Industrial Grade"]
  }
];

const additionalIndustriesData = [
  "Packaging & Distribution",
  "Textile & Fiber Processing",
  "Plastic & Polymer Industries",
  "Recycling & Waste Management",
  "Construction Materials",
  "Electronics & Components"
];

const applicationsData = [
  {
    title: "Warehouse Operations",
    icon: <Warehouse size={48} />,
    description: "Multi-level package and carton transport in distribution centers"
  },
  {
    title: "Food Processing",
    icon: <Utensils size={48} />,
    description: "Hygienic transport of food products and ingredients"
  },
  {
    title: "Bulk Materials",
    icon: <Package size={48} />,
    description: "Mining, agricultural, and industrial bulk material handling"
  },
  {
    title: "Grain Handling",
    icon: <Wheat size={48} />,
    description: "Gentle transport of grains, seeds, and agricultural products"
  },
  {
    title: "Industrial Processing",
    icon: <Factory size={48} />,
    description: "Chemical, pharmaceutical, and manufacturing applications"
  },
  {
    title: "Logistics Centers",
    icon: <Truck size={48} />,
    description: "Efficient sorting and distribution operations"
  }
];

const bottomSectionData = {
  title: "Gravity-Powered Material Handling Excellence",
  description: "Stainless Steel Spiral Gravity Chutes represent the perfect fusion of simplicity and efficiency in material handling. By harnessing the power of gravity, these innovative systems provide cost-effective, maintenance-free solutions for vertical material transport. The SS 304 construction ensures durability and hygiene standards required across diverse industries, while the spiral design maximizes space efficiency and provides controlled material flow. From warehouses to food processing facilities, these chutes deliver reliable performance with minimal operational costs."
};

const faqData = [
  {
    question: "What makes SS 304 stainless steel ideal for spiral gravity chutes?",
    answer: "SS 304 stainless steel offers excellent corrosion resistance, durability, and a smooth surface finish. It's food-safe, easy to clean, and maintains its properties even in harsh environments with moisture, chemicals, or abrasive materials."
  },
  {
    question: "How do you determine the right pitch angle for the spiral chute?",
    answer: "The pitch angle (15-45 degrees) is determined based on material characteristics, desired flow rate, and space constraints. Our engineers calculate the optimal angle to ensure controlled descent while preventing material jamming or excessive speed."
  },
  {
    question: "Can spiral gravity chutes handle different types of materials?",
    answer: "Yes, they can handle various materials including packages, cartons, bulk materials, grains, chemicals, and food products. The smooth SS 304 surface accommodates both free-flowing and slightly cohesive materials."
  },
  {
    question: "What maintenance is required for spiral gravity chutes?",
    answer: "Minimal maintenance is required - mainly periodic cleaning and inspection for wear. The stainless steel construction and gravity operation eliminate the need for motor maintenance, lubrication, or electrical components."
  },
  {
    question: "Are covers or enclosures available for dust control?",
    answer: "Yes, we offer optional covers and enclosures for dust control, weather protection, and to prevent material loss. These can be customized based on your specific environmental requirements."
  },
  {
    question: "How do you customize the chute size and configuration?",
    answer: "We customize diameter (300-2000mm), length (2-20m), pitch angle, and surface finish based on your material type, flow requirements, space constraints, and installation environment. Each chute is engineered for optimal performance."
  }
];

const SpiralGravityChute = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <ProductLayout>
      <Helmet>
        <title>Stainless Steel Spiral Gravity Chute - VIVIAN CONVEYORS</title>
        <meta name="description" content="An SS 304 Spiral Gravity Chute is a specific type of spiral chute designed to allow materials to move between levels by the force of gravity alone" />
        <meta name="keywords" content="Stainless Steel Spiral Gravity Chute" />
      </Helmet>
      <main className="pt-0 bg-background">
        
        {/* Hero Section */}
        <ProductHero
          title="Stainless Steel Spiral Gravity Chute"
          subtitle=""
          description="Advanced SS 304 spiral gravity chutes designed for efficient, cost-effective vertical material transport. Perfect for warehousing, food processing, mining, and agricultural applications requiring reliable, maintenance-free material handling solutions."
          backgroundImage={spiralGravityChuteImg}
        />
        
        <VideoGallery
          videos={[
            "https://vivianconveyors.in/wp-content/uploads/2025/11/SS-Chute-001.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/11/SS-Chute.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/11/SS-Chute-004.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/11/SS-Chute-2.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/11/SS-Chute-1.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-4.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-5.mp4"
          ]}
          title="Product Videos"
          subtitle="Watch our SS 304 spiral gravity chutes in action for various material handling applications"
          altPrefix="Spiral Gravity Chute Video"
        />

        

        {/* Product Features Section */}
        <ProductFeaturesSection
          product="Spiral Gravity Chutes"
          heading="Why Choose Our Spiral Gravity Chutes"
          description="Engineered for efficiency with gravity-powered operation and premium SS 304 construction"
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

        {/* Technical Specifications */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-6">
                Technical Specifications
              </h2>
              <p className="text-foreground text-lg">
                Detailed specifications for our SS 304 spiral gravity chute systems
              </p>
            </div>

            <TechnicalSpecsGrid specifications={specifications} />
          </div>
        </section>

        {/* Showcase Section with Tabs */}
        <ShowcaseSection
          title="Spiral Gravity Chute Solutions"
          subtitle="Comprehensive gravity-powered material handling systems"
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={["Overview", "Types", "Advantages"]}
        >
          {activeTab === 0 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Complete Gravity-Powered Solutions</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-primary">How Spiral Gravity Chutes Work</h4>
                  <p className="text-foreground mb-4">
                    Spiral gravity chutes utilize gravitational force to transport materials between levels through a controlled spiral descent. 
                    The SS 304 stainless steel construction provides a smooth, corrosion-resistant surface for optimal material flow.
                  </p>
                  <ul className="space-y-2 text-foreground">
                    <li>• Gravity-powered operation</li>
                    <li>• Controlled spiral descent</li>
                    <li>• Smooth material flow</li>
                    <li>• No electricity required</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-primary">Key Benefits</h4>
                  <p className="text-foreground mb-4">
                    Our spiral gravity chutes offer unmatched cost-efficiency with zero operational costs, 
                    minimal maintenance requirements, and excellent durability in various industrial environments.
                  </p>
                  <ul className="space-y-2 text-foreground">
                    <li>• Zero operational costs</li>
                    <li>• Corrosion resistance</li>
                    <li>• Space-efficient design</li>
                    <li>• Food-grade applications</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
          {activeTab === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Available Types</h3>
              <div className="flex gap-6 justify-center flex-wrap">
                <Card className="w-64 bg-primary p-6 rounded-xl text-center">
                  <div className="mb-4 h-28 bg-card rounded-lg" />
                  <div className="font-bold text-foreground mb-1">Standard Spiral</div>
                  <div className="text-foreground text-sm">Open design for general applications</div>
                </Card>
                <Card className="w-64 bg-primary p-6 rounded-xl text-center">
                  <div className="mb-4 h-28 bg-card rounded-lg" />
                  <div className="font-bold text-foreground mb-1">Enclosed Chute</div>
                  <div className="text-foreground text-sm">With covers for dust control</div>
                </Card>
                <Card className="w-64 bg-primary p-6 rounded-xl text-center">
                  <div className="mb-4 h-28 bg-card rounded-lg" />
                  <div className="font-bold text-foreground mb-1">Food-Grade</div>
                  <div className="text-foreground text-sm">Hygienic design for food processing</div>
                </Card>
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Key Advantages</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Cost-Efficient</b><br /><span className="text-foreground text-sm">Zero operational costs, no electricity</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Durable Construction</b><br /><span className="text-foreground text-sm">SS 304 resists corrosion and wear</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Space-Efficient</b><br /><span className="text-foreground text-sm">Spiral design saves floor space</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Low Maintenance</b><br /><span className="text-foreground text-sm">Minimal maintenance requirements</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Smooth Flow</b><br /><span className="text-foreground text-sm">Polished surface prevents sticking</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Customizable</b><br /><span className="text-foreground text-sm">Tailored to specific requirements</span></span></li>
                </ul>
              </div>
            </div>
          )}
        </ShowcaseSection>

        {/* How We Work Process Section */}
        <ProcessSection
          title="How We Work"
          subtitle="Our systematic approach ensures optimal spiral gravity chute solutions for your material handling needs."
          steps={processSteps}
          background="dark"
        />

        {/* Industries We Serve Section */}
        <IndustriesSection
          title="Industries We Serve"
          subtitle="Specialized gravity-powered material handling solutions across diverse industries requiring efficient vertical transport."
          industries={industriesData}
          additionalIndustries={additionalIndustriesData}
          background="darker"
        />

        {/* Applications Section */}
        <ApplicationsSection
          title="Applications of"
          productName="Spiral Gravity Chutes"
          subtitle="Versatile gravity-powered solutions for diverse material handling needs"
          applications={applicationsData}
          bottomSection={bottomSectionData}
          background="dark"
        />
        {/* SEO Content Section */}
        <section className="py-16 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  SS 304 Spiral Gravity Chute: Advanced Material Handling Solution
                </h2>
                <div className="prose prose-lg text-foreground space-y-4">
                  <p>
                    Our SS 304 Spiral Gravity Chutes represent the pinnacle of gravity-powered material handling technology. 
                    Constructed from premium stainless steel grade 304, these chutes provide exceptional corrosion resistance 
                    and durability for demanding industrial environments.
                  </p>
                  <p>
                    The spiral design enables controlled vertical transportation of materials using only gravitational force, 
                    eliminating the need for motors, electricity, or complex mechanical systems. This results in zero operational 
                    costs and minimal maintenance requirements while ensuring consistent, reliable material flow.
                  </p>
                  <p>
                    Perfect for food processing, pharmaceuticals, chemicals, mining, and agricultural applications, our spiral 
                    gravity chutes handle a wide range of materials including grains, powders, granules, and small components. 
                    The smooth, polished SS 304 surface prevents material sticking and facilitates easy cleaning for hygienic applications.
                  </p>
                  <p>
                    Each chute is custom-designed to meet specific height, capacity, and material requirements, ensuring optimal 
                    performance for your unique application. The space-efficient spiral configuration maximizes vertical transport 
                    while minimizing floor space requirements.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground mb-4">Key Benefits & Features</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">SS 304 Construction</h4>
                      <p className="text-foreground text-sm">Superior corrosion resistance and food-grade safety compliance</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Gravity-Powered Operation</h4>
                      <p className="text-foreground text-sm">Zero electricity consumption and minimal operational costs</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Controlled Descent</h4>
                      <p className="text-foreground text-sm">Spiral design ensures gentle, controlled material transportation</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Space Efficient</h4>
                      <p className="text-foreground text-sm">Vertical design maximizes transport height while minimizing footprint</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Low Maintenance</h4>
                      <p className="text-foreground text-sm">Simple design with no moving parts reduces maintenance needs</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Custom Design</h4>
                      <p className="text-foreground text-sm">Tailored dimensions and specifications for specific applications</p>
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
          subtitle="Common questions about our spiral gravity chute systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready to Optimize Your Material Flow?",
            subtitle: "Get a custom quote for your spiral gravity chute requirements today.",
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

export default SpiralGravityChute;
