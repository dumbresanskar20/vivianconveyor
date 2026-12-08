import React, { useState } from 'react';
import crushingScreeningBg from "@/assets/crushing and screening plant.jpg";
import ProductLayout from '../../components/ProductLayout';
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes, Hammer, Filter, Layers, Truck as TruckIcon } from 'lucide-react';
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
import PhotoGallerySection from '../../components/PhotoGallerySection';
import { Helmet } from 'react-helmet-async';

const features = [
  'Complete crushing and screening solution in one plant',
  'Multiple crushing stages for optimal size reduction',
  'Advanced screening systems for precise material separation',
  'Integrated conveying systems for efficient material flow',
  'Mobile and stationary plant configurations available',
  'Optional washing and de-dusting systems',
];

const technicalFeatures = [
  {
    label: "Crushing Stages",
    value: "Primary, Secondary, Tertiary"
  },
  {
    label: "Screening System",
    value: "Vibrating screens with multiple decks"
  },
  {
    label: "Feeding System",
    value: "Vibrating grizzly feeders"
  },
  {
    label: "Configuration",
    value: "Mobile or stationary options"
  },
];

const specifications = [
  {
    label: "Capacity",
    value: "50-1000 TPH"
  },
  {
    label: "Input Size",
    value: "Up to 1200 mm"
  },
  {
    label: "Output Sizes",
    value: "0-5mm to 50-100mm"
  },
  {
    label: "Crushing Ratio",
    value: "4:1 to 8:1"
  },
  {
    label: "Power",
    value: "100-2000 HP"
  },
  {
    label: "Configuration",
    value: "Mobile/Stationary"
  },
];

const whyChooseFeatures = [
  {
    icon: <Hammer className="text-primary" size={40} />,
    title: "Multi-Stage Crushing",
    description: "Primary, secondary, and tertiary crushing for optimal size reduction"
  },
  {
    icon: <Filter className="text-primary" size={40} />,
    title: "Precise Screening",
    description: "Advanced vibrating screens for accurate material separation"
  },
  {
    icon: <Layers className="text-primary" size={40} />,
    title: "Complete Solution",
    description: "Integrated crushing, screening, and conveying systems"
  },
  {
    icon: <TruckIcon className="text-primary" size={40} />,
    title: "Mobile Options",
    description: "Portable plants for flexible site-to-site operations"
  }
];

const advantages = [
  'Complete material processing solution in single plant',
  'High efficiency with optimized crushing and screening',
  'Flexible configuration for various material types',
  'Reduced operational costs with integrated systems',
  'Mobile options for enhanced flexibility',
  'Consistent product quality and gradation',
];

const applications = [
  'Construction aggregate production',
  'Mining ore processing and beneficiation',
  'Recycling of construction and demolition waste',
  'Road construction material preparation',
  'Concrete and asphalt aggregate production',
  'Quarry operations and stone processing',
];

const types = [
  'Mobile Crushing & Screening Plants',
  'Stationary Crushing & Screening Plants',
  'Modular Crushing & Screening Systems',
  'Complete Turnkey Processing Plants',
];

const industries = [
  'Mining & Quarrying',
  'Construction & Infrastructure',
  'Recycling & Waste Management',
  'Road Construction',
  'Concrete & Asphalt Production',
  'Aggregate Production',
];

const processSteps = [
  {
    title: "Assessment",
    subtitle: "Material & Site Analysis",
    icon: <Clipboard className="text-primary" size={48} />,
    description: "Comprehensive evaluation of raw materials, site conditions, and production requirements for optimal plant design.",
    activities: [
      "Material Analysis",
      "Site Assessment",
      "Capacity Planning",
      "Product Specifications"
    ]
  },
  {
    title: "Design",
    subtitle: "Plant Configuration",
    icon: <Cog className="text-primary" size={48} />,
    description: "Custom plant design considering crushing stages, screening requirements, and material flow optimization.",
    activities: [
      "Crusher Selection",
      "Screen Configuration",
      "Conveyor Design",
      "Layout Optimization"
    ]
  },
  {
    title: "Manufacturing",
    subtitle: "Equipment Production",
    icon: <Factory className="text-primary" size={48} />,
    description: "High-quality manufacturing of crushing, screening, and conveying equipment with rigorous quality control.",
    activities: [
      "Equipment Fabrication",
      "Component Assembly",
      "Quality Testing",
      "Performance Validation"
    ]
  },
  {
    title: "Installation",
    subtitle: "Plant Commissioning",
    icon: <Settings className="text-primary" size={48} />,
    description: "Professional installation, commissioning, and operator training for optimal plant performance.",
    activities: [
      "Plant Installation",
      "System Integration",
      "Performance Testing",
      "Operator Training"
    ]
  }
];

const industriesData = [
  {
    title: "Mining & Quarrying",
    icon: <HardHat className="text-primary" size={48} />,
    description: "Processing of various ores, minerals, and quarried materials for industrial and construction applications.",
    features: ["Ore Processing", "Mineral Beneficiation", "Quarry Operations"]
  },
  {
    title: "Construction & Infrastructure",
    icon: <Building2 className="text-primary" size={48} />,
    description: "Production of construction aggregates, concrete materials, and infrastructure project supplies.",
    features: ["Aggregate Production", "Concrete Materials", "Infrastructure Supply"]
  },
  {
    title: "Recycling & Waste",
    icon: <Recycle className="text-primary" size={48} />,
    description: "Processing of construction and demolition waste into reusable aggregates and materials.",
    features: ["C&D Waste Processing", "Material Recovery", "Waste Reduction"]
  },
  {
    title: "Road Construction",
    icon: <TruckIcon className="text-primary" size={48} />,
    description: "Production of road base materials, asphalt aggregates, and highway construction materials.",
    features: ["Road Base Materials", "Asphalt Aggregates", "Highway Materials"]
  },
  {
    title: "Concrete Production",
    icon: <Factory className="text-primary" size={48} />,
    description: "Processing aggregates for concrete production with precise gradation and quality control.",
    features: ["Concrete Aggregates", "Quality Control", "Gradation Control"]
  },
  {
    title: "Aggregate Supply",
    icon: <Package className="text-primary" size={48} />,
    description: "Commercial aggregate production for various construction and industrial applications.",
    features: ["Commercial Aggregates", "Multiple Grades", "Bulk Supply"]
  }
];

const additionalIndustriesData = [
  "Sand & Gravel Operations",
  "Stone Processing Plants",
  "Cement Manufacturing",
  "Railway Ballast Production",
  "Landscaping Materials",
  "Industrial Minerals Processing"
];

const applicationsData = [
  {
    title: "Aggregate Production",
    icon: <Package size={48} />,
    description: "Production of construction aggregates in various sizes and grades"
  },
  {
    title: "Mining Operations",
    icon: <HardHat size={48} />,
    description: "Ore processing and mineral beneficiation in mining facilities"
  },
  {
    title: "Recycling Plants",
    icon: <Recycle size={48} />,
    description: "Processing construction and demolition waste into reusable materials"
  },
  {
    title: "Road Construction",
    icon: <TruckIcon size={48} />,
    description: "Production of road base and asphalt aggregate materials"
  },
  {
    title: "Quarry Operations",
    icon: <Factory size={48} />,
    description: "Stone processing and aggregate production from quarried materials"
  },
  {
    title: "Concrete Plants",
    icon: <Building2 size={48} />,
    description: "Aggregate processing for ready-mix concrete production"
  }
];

const bottomSectionData = {
  title: "Complete Material Processing Solutions",
  description: "Crushing and screening plants represent the backbone of material processing operations across mining, construction, and recycling industries. These integrated systems combine multiple crushing stages with advanced screening technology to transform raw materials into precisely graded products. From mobile units that can move between job sites to large stationary installations capable of processing thousands of tons per hour, our crushing and screening plants deliver consistent quality, operational efficiency, and maximum productivity for diverse material processing applications."
};

const faqData = [
  {
    question: "What is the difference between mobile and stationary crushing plants?",
    answer: "Mobile plants offer flexibility to move between sites and are ideal for smaller operations or temporary projects. Stationary plants provide higher capacity, lower operating costs for permanent installations, and are better suited for large-scale continuous operations."
  },
  {
    question: "How do you determine the right crushing and screening configuration?",
    answer: "Configuration depends on input material characteristics, required output sizes, production capacity, site conditions, and mobility requirements. Our engineers analyze these factors to design the optimal crushing stages and screening setup."
  },
  {
    question: "What types of materials can crushing and screening plants process?",
    answer: "These plants can process various materials including hard rock, limestone, granite, recycled concrete, asphalt, demolition debris, ores, minerals, and aggregates. The equipment selection varies based on material hardness and abrasiveness."
  },
  {
    question: "What maintenance is required for crushing and screening plants?",
    answer: "Regular maintenance includes wear part replacement (jaw plates, impact bars, screen media), lubrication, belt inspection, and component alignment checks. Preventive maintenance schedules help maximize equipment life and minimize downtime."
  },
  {
    question: "Can additional processes be integrated into the plant?",
    answer: "Yes, additional processes such as washing systems for clean aggregates, de-dusting equipment for environmental compliance, magnetic separators for metal recovery, and sorting systems can be integrated based on specific requirements."
  },
  {
    question: "What are the typical output sizes achievable?",
    answer: "Output sizes typically range from fine materials (0-5mm) to large aggregates (50-100mm or larger). Multiple screen decks allow simultaneous production of different size fractions to meet various application requirements."
  }
];

const CrushingScreeningPlant = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <ProductLayout>
      <Helmet>
              <title>Crushing & Screening Plant</title>
              <meta name="description" content="A crushing and screening plant is a facility used in mining, construction, or recycling industries to break down and separate raw materials into smaller, more manageable pieces." />
              <meta name="keywords" content="Crushing & Screening Plant" />
            </Helmet>
      <main className="pt-0 bg-background">
        
        {/* Hero Section */}
        <ProductHero
          title="Crushing & Screening"
          subtitle=""
          description="Complete crushing and screening plant solutions for aggregate production. Our integrated systems provide efficient material processing with high-capacity crushers, precision screening equipment, and automated controls for optimal aggregate quality and production efficiency."
          features={features}
          ctaText="Get Quote"
          secondaryCtaText="Download Specs"
          backgroundImage={crushingScreeningBg}
        />

        <PhotoGallerySection
          title="Project Gallery"
          subtitle="View our crushing & screening plants in action across mining and construction projects"
          images={[
    "https://vivianconveyors.in/wp-content/uploads/2022/03/DSC02646-1024x576.jpg",
    "https://vivianconveyors.in/wp-content/uploads/2022/03/DSC02667-1024x576.jpg",
    "https://vivianconveyors.in/wp-content/uploads/2022/03/DSC02652-1024x576.jpg",
    "https://vivianconveyors.in/wp-content/uploads/2022/03/DSC02666-1024x576.jpg",
    "https://vivianconveyors.in/wp-content/uploads/2022/03/DSC02664-1024x576.jpg",
    "https://vivianconveyors.in/wp-content/uploads/2022/03/DSC02663-1024x576.jpg"
]}
          altPrefix="Crushing & Screening Plant"
        />

        {/* Product Features Section */}
        <ProductFeaturesSection
          product="Crushing & Screening Plants"
          heading="Why Choose Our Crushing & Screening Plants"
          description="Engineered for maximum efficiency with integrated crushing, screening, and conveying systems"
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
          title="Crushing & Screening Solutions"
          subtitle="Comprehensive material processing plant systems"
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={["Process Overview", "Plant Types", "Key Benefits"]}
        >
          {activeTab === 0 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Complete Processing Solution</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-primary">Processing Stages</h4>
                  <p className="text-foreground mb-4">
                    Our crushing and screening plants integrate multiple processing stages to transform raw materials 
                    into precisely graded products through systematic crushing, screening, and material handling.
                  </p>
                  <ul className="space-y-2 text-foreground">
                    <li>• Primary crushing for initial size reduction</li>
                    <li>• Secondary/tertiary crushing for final sizing</li>
                    <li>• Multi-deck screening for size separation</li>
                    <li>• Integrated conveying systems</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-primary">Key Components</h4>
                  <p className="text-foreground mb-4">
                    Each plant includes carefully selected components optimized for specific material characteristics 
                    and production requirements, ensuring maximum efficiency and product quality.
                  </p>
                  <ul className="space-y-2 text-foreground">
                    <li>• Vibrating grizzly feeders</li>
                    <li>• Jaw, cone, or impact crushers</li>
                    <li>• Vibrating screens with multiple decks</li>
                    <li>• Conveyor systems and stockpiling</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
          {activeTab === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Available Plant Types</h3>
              <div className="flex gap-6 justify-center flex-wrap">
                <Card className="w-64 bg-primary p-6 rounded-xl text-center">
                  <div className="mb-4 h-28 bg-card rounded-lg" />
                  <div className="font-bold text-foreground mb-1">Mobile Plants</div>
                  <div className="text-foreground text-sm">Portable units for flexible operations</div>
                </Card>
                <Card className="w-64 bg-primary p-6 rounded-xl text-center">
                  <div className="mb-4 h-28 bg-card rounded-lg" />
                  <div className="font-bold text-foreground mb-1">Stationary Plants</div>
                  <div className="text-foreground text-sm">High-capacity permanent installations</div>
                </Card>
                <Card className="w-64 bg-primary p-6 rounded-xl text-center">
                  <div className="mb-4 h-28 bg-card rounded-lg" />
                  <div className="font-bold text-foreground mb-1">Modular Systems</div>
                  <div className="text-foreground text-sm">Expandable and customizable configurations</div>
                </Card>
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Key Benefits</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Complete Solution</b><br /><span className="text-foreground text-sm">Integrated crushing, screening, and conveying</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>High Efficiency</b><br /><span className="text-foreground text-sm">Optimized material flow and processing</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Flexible Configuration</b><br /><span className="text-foreground text-sm">Mobile and stationary options</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Quality Output</b><br /><span className="text-foreground text-sm">Consistent product gradation</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Cost Effective</b><br /><span className="text-foreground text-sm">Reduced operational costs</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Versatile Materials</b><br /><span className="text-foreground text-sm">Handles various rock and ore types</span></span></li>
                </ul>
              </div>
            </div>
          )}
        </ShowcaseSection>

        {/* How We Work Process Section */}
        <ProcessSection
          title="How We Work"
          subtitle="Our systematic approach ensures optimal crushing and screening plant solutions for your material processing needs."
          steps={processSteps}
          background="dark"
        />

        {/* Industries We Serve Section */}
        <IndustriesSection
          title="Industries We Serve"
          subtitle="Specialized material processing solutions across diverse industries requiring efficient crushing and screening operations."
          industries={industriesData}
          additionalIndustries={additionalIndustriesData}
          background="darker"
        />

        {/* Applications Section */}
        <ApplicationsSection
          title="Applications of"
          productName="Crushing & Screening Plants"
          subtitle="Comprehensive processing solutions for diverse material handling needs"
          applications={applicationsData}
          bottomSection={bottomSectionData}
          background="dark"
        />

        {/* FAQ Section */}
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Common questions about our crushing and screening plant systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready to Process Your Materials Efficiently?",
            subtitle: "Get a custom quote for your crushing and screening plant requirements today.",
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

export default CrushingScreeningPlant;
