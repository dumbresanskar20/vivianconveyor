import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import multiUtilityConveyorBg from "@/assets/ButterflyConveyor.png";
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes, Lightbulb, Move, Timer, Layers, DollarSign, TrendingUp, Maximize, Grip, ArrowUpDown, RotateCcw, Zap as Lightning, Shuffle } from 'lucide-react';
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
import VideoPreview from '../../components/VideoPreview';
// Data for Multi Utility Conveyor
const features = [
  'Height of both booms can be adjusted as per custom requirement',
  'Super structured with no possibility of tearing bags',
  'Castor wheels provide 360 degree movement for conveyor',
  'Four activities with one multi utility conveyor',
  'Works as truck loader as well as stacker (butterfly unit)',
  'Can be used at ground level as well as platform level'
];

const technicalFeatures = [
  {
    label: "Dual Boom System",
    value: "Adjustable height for both booms"
  },
  {
    label: "Mobility",
    value: "360° movement with castor wheels"
  },
  {
    label: "Versatility",
    value: "Truck loader + stacker functionality"
  },
  {
    label: "Structure",
    value: "Super structured, no bag tearing"
  }
];
/**
 * Design : Multiutilty / Butterfly Conveyor

Type Of Conveyor : Double Boom Conveyor /Two Boom Conveyor

Height Adjustment : Both Side Hydraulic

Total Length Boom 1 : 5 Meter

Total Length Boom 2 : 3 Meter

Total Length : 8 Meter

Stacking Height Boom 1 : 4 Meter

Stacking Height Boom 2: 2 Meter

Type Belt : Cheveron Belt

Belt Width : 650mm

Frequency : 50

Material used to build : Mild Steel

Capacity : 1000+ Bags Per Hour

Max weight of material in Kg : 100 Kg

Material moved : Raw Cashew nut bags

Phase : 3 Phase

Movement System : Portable Mounted On Wheels

Voltage : 440

Client Problem : Time required to load a truck

Labour Saved : 5
 */
const specifications = [
  {
    label: "Design",
    value: "Multi Utility / Butterfly Conveyor"
  },
  {
    label: "Type Of Conveyor",
    value: "Double Boom Conveyor /Two Boom Conveyor"
  },
  {
    label: "Hydraulic System",
    value: "Both side hydraulic cylinders"
  },
  {
    label: "Total Length Boom 1",
    value: "5 Meter"
  },
  {
    label: "Total Length Boom 2",
    value: "3 Meter"
  },
  {
    label: "Stacking Height Boom 1",
    value: "4 Meter"
  },
  {
    label: "Stacking Height Boom 2",
    value: "2 Meter"
  },
  {
    label: "Power",
    value: "5HP, 3 Phase with reduction gear"
  },
  {
    label: "Movement System",
    value: "Portable Mounted On Wheels"
  },
  {
    label: "Material used to build",
    value: "Mild Steel"
  },
  {
    label: "Capacity",
    value: "1000+ Bags Per Hour"
  },
  {
    label: "Max weight of material in Kg",
    value: "100 Kg"
  },
  {
    label: "Material moved",
    value: "Raw Cashew nut bags"
  },
  {
    label: "Phase",
    value: "3 Phase"
  },
  {
    label: "Voltage",
    value: "440"
  },
  {
    label: "Labour Saved",
    value: "5"
  }
];

const whyChooseFeatures = [
  {
    icon: <Shuffle className="text-primary" size={40} />,
    title: "Multi-Functionality",
    description: "Works as both truck loader and stacker - truly a butterfly unit with dual capabilities"
  },
  {
    icon: <ArrowUpDown className="text-primary" size={40} />,
    title: "Adjustable Heights",
    description: "Both boom heights can be adjusted as per customer requirements for maximum flexibility"
  },
  {
    icon: <RotateCcw className="text-primary" size={40} />,
    title: "360° Movement",
    description: "Castor wheels provide complete 360-degree movement for easy positioning"
  },
  {
    icon: <Lightning className="text-primary" size={40} />,
    title: "Four Activities",
    description: "Perform four different activities with one multi utility conveyor system"
  }
];

const processSteps = [
  {
    title: "Analysis",
    subtitle: "Requirement Assessment",
    icon: <Clipboard className="text-primary" size={48} />,
    description: "We analyze your specific loading/unloading requirements, space constraints, and operational needs to design the optimal multi-utility solution.",
    activities: [
      "Site Assessment",
      "Operational Analysis",
      "Space Planning",
      "Custom Configuration"
    ]
  },
  {
    title: "Engineering",
    subtitle: "Precision Manufacturing",
    icon: <Cog className="text-primary" size={48} />,
    description: "Our engineering team manufactures your multi-utility conveyor with dual boom systems, hydraulic controls, and robust construction.",
    activities: [
      "Dual Boom Design",
      "Hydraulic Integration",
      "Quality Manufacturing",
      "Performance Testing"
    ]
  },
  {
    title: "Deployment",
    subtitle: "Installation & Training",
    icon: <Wrench className="text-primary" size={48} />,
    description: "Professional installation with comprehensive training on all four operational modes and ongoing technical support.",
    activities: [
      "Professional Setup",
      "Multi-Mode Training",
      "Safety Protocols",
      "Maintenance Support"
    ]
  }
];

const industriesData = [
  {
    title: "Logistics Centers",
    icon: <Truck className="text-primary" size={48} />,
    description: "High-volume logistics centers requiring efficient loading and unloading operations with maximum flexibility.",
    features: ["Fast Processing", "Space Optimization", "Multi-Mode Operation"]
  },
  {
    title: "Distribution Hubs",
    icon: <Warehouse className="text-primary" size={48} />,
    description: "Distribution hubs needing versatile material handling for various container and truck sizes.",
    features: ["Flexible Operations", "Quick Turnaround", "Space Efficiency"]
  },
  {
    title: "Manufacturing",
    icon: <Factory className="text-primary" size={48} />,
    description: "Manufacturing facilities requiring both loading and stacking capabilities in one system.",
    features: ["Dual Functionality", "Production Support", "Cost Efficiency"]
  },
  {
    title: "Warehousing",
    icon: <Package className="text-primary" size={48} />,
    description: "Warehouses needing efficient material movement from trucks to stacking points and vice versa.",
    features: ["Direct Transfer", "Height Flexibility", "Portable Design"]
  },
  {
    title: "Food Processing",
    icon: <Utensils className="text-primary" size={48} />,
    description: "Food processing facilities handling bags and boxes with gentle, tear-free operation.",
    features: ["Gentle Handling", "Food Safety", "Hygienic Design"]
  },
  {
    title: "Ports & Terminals",
    icon: <Anchor className="text-primary" size={48} />,
    description: "Port terminals and container yards requiring deep reach and flexible positioning.",
    features: ["Deep Reach", "Container Handling", "Heavy Duty"]
  }
];

const additionalIndustriesData = [
  "E-commerce Fulfillment",
  "Automotive Parts Distribution",
  "Pharmaceutical Logistics",
  "Textile & Garment Industry",
  "Chemical Processing",
  "Construction Materials"
];

const applicationsData = [
  {
    title: "Truck Loading",
    icon: <Truck size={48} />,
    description: "Efficient truck loading directly from stacking points with adjustable boom heights"
  },
  {
    title: "Truck Unloading",
    icon: <Box size={48} />,
    description: "Unload materials directly from truck to stacking point with dual boom system"
  },
  {
    title: "Container Handling",
    icon: <Package size={48} />,
    description: "Deep reach into containers with telescopic and articulated design for tight spaces"
  },
  {
    title: "Stacking Operations",
    icon: <Layers size={48} />,
    description: "Versatile stacking capabilities with adjustable height and positioning"
  },
  {
    title: "Multi-Level Operations",
    icon: <ArrowUpDown size={48} />,
    description: "Can be used at ground level as well as platform level for maximum versatility"
  }
];

const bottomSectionData = {
  title: "The Ultimate Multi-Purpose Solution",
  description: "Multi Utility Conveyor is mainly used for unloading material directly from truck to stacking point. Similarly it is used for loading the truck directly from stacking point. With its dual boom system and 360-degree mobility, it offers unmatched flexibility in material handling operations. The butterfly unit design allows for four different activities with one conveyor system, making it the most versatile solution for modern logistics and warehousing needs."
};

const faqData = [
  {
    question: "What makes this conveyor a 'multi-utility' or 'butterfly' unit?",
    answer: "The Multi Utility Conveyor can function as both a truck loader and stacker in one unit. With dual adjustable booms and 360-degree movement, it can perform four different activities, earning it the nickname 'butterfly unit' for its versatile functionality."
  },
  {
    question: "Can both boom heights be adjusted independently?",
    answer: "Yes, the height of both booms can be adjusted independently as per customer requirements. The discharge height ranges from 800mm to 3600mm, and feeding height from 600mm to 2000mm, providing maximum operational flexibility."
  },
  {
    question: "How does the 360-degree movement work?",
    answer: "The conveyor is equipped with castor wheels that provide complete 360-degree movement, allowing easy positioning and repositioning without manual lifting or complex maneuvering. This makes it truly portable and adaptable to different work areas."
  },
  {
    question: "Is there any risk of bag tearing during operation?",
    answer: "No, the conveyor features a super structured design that eliminates the possibility of tearing bags. The smooth operation and quality construction ensure gentle handling of all materials including delicate packaging."
  },
  {
    question: "Can it be used on different levels?",
    answer: "Yes, the Multi Utility Conveyor can be used at both ground level and platform level, making it adaptable to various facility layouts and operational requirements. Its adjustable boom system accommodates different working heights."
  }
];

const MultiUtilityConveyor = () => {
  const [activeTab, setActiveTab] = React.useState(0);

  return (
    <ProductLayout>
      <Helmet>
        <title>Multi Utility Conveyor - VIVIAN CONVEYORS INDIA</title>
        <meta name="description" content="Multi Utility Conveyor is a special unit which can work as a truck loader as well as stacker" />
        <meta name="keywords" content="Multiutility Conveyor, Butterfly conveyor" />
      </Helmet>
      <main className="pt-0 bg-background">
        <ProductHero
          title="Multi Utility Conveyor"
          subtitle=""
          description="Versatile conveyor solutions for diverse material handling applications. Our multi utility conveyors provide flexible, efficient transportation for various industries with customizable configurations, robust construction, and reliable performance across different operational requirements."
          backgroundImage={multiUtilityConveyorBg}
        />

         {/* Video Gallery Section */}
                <section className="py-16 bg-bg2">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                      <h2 className="text-4xl font-bold text-foreground mb-6">Product Videos</h2>
                      <p className="text-xl text-foreground max-w-3xl mx-auto">
                        Watch our Multi Utility Conveyor in action across various industrial applications
                      </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {[
                       "https://vivianconveyors.in/wp-content/uploads/2025/11/Multi-Utility-Conveyor.mp4",
                        "https://vivianconveyors.in/wp-content/uploads/2025/11/Multi-Utility-Conveyor-3.mp4",
                        "https://vivianconveyors.in/wp-content/uploads/2025/11/Butterfly-Conveyor--Multi-Utility.mp4",
                       "https://vivianconveyors.in/wp-content/uploads/2025/05/WhatsApp-Video-2025-05-23-at-16.54.50.mp4",
                       "https://vivianconveyors.in/wp-content/uploads/2025/05/WhatsApp-Video-2025-05-23-at-16.54.51.mp4",
                       "https://vivianconveyors.in/wp-content/uploads/2025/06/WhatsApp-Video-2025-06-09-at-11.13.23.mp4"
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
        
        
        {/* Why Choose Section */}
        <section className="py-10 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProductFeaturesSection
              product="Multi Utility Conveyor"
              heading="Why Choose Our Multi Utility Conveyor?"
              description="Versatile, efficient, and built to last. Our multi utility conveyors offer unmatched flexibility for diverse material handling applications."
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
            title: "Ready to Streamline Your Operations?",
            subtitle: "Get a custom quote for your multi-utility conveyor system today.",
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
          subtitle="Explore the versatility and capabilities of our multi-utility conveyor system"
          tabs={["Overview", "Features", "Applications"]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        >
          {activeTab === 0 && (
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">What is a Multi Utility Conveyor?</h3>
              <p className="text-foreground mb-4">
                A Multi Utility Conveyor, also known as a butterfly unit, is a specialized material handling system that combines the functionality of a truck loader and stacker in one versatile unit. It features dual telescopic booms that can extend and retract independently, providing maximum flexibility in loading and unloading operations.
              </p>
              <p className="text-foreground text-sm">
                Perfect for high-volume warehouses, logistics centers, and distribution hubs where space efficiency and operational flexibility are paramount.
              </p>
            </div>
          )}
          {activeTab === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Key Features</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Dual Boom System</b><br /><span className="text-foreground text-sm">Both boom heights adjustable per requirement</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Super Structure</b><br /><span className="text-foreground text-sm">No possibility of tearing bags</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>360° Movement</b><br /><span className="text-foreground text-sm">Castor wheels for complete mobility</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Multi-Functionality</b><br /><span className="text-foreground text-sm">Four activities with one conveyor</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Portable Design</b><br /><span className="text-foreground text-sm">Ground level and platform level operation</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Butterfly Unit</b><br /><span className="text-foreground text-sm">Truck loader + stacker in one</span></span></li>
                </ul>
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Applications</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Truck Loading</b><br /><span className="text-foreground text-sm">Direct loading from stacking point</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Truck Unloading</b><br /><span className="text-foreground text-sm">Direct unloading to stacking point</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Container Handling</b><br /><span className="text-foreground text-sm">Deep reach into containers</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Material Handling</b><br /><span className="text-foreground text-sm">Parcels to bulk goods</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Warehouse Operations</b><br /><span className="text-foreground text-sm">Efficient space utilization</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Distribution Centers</b><br /><span className="text-foreground text-sm">High-volume processing</span></span></li>
                </ul>
              </div>
            </div>
          )}
        </ShowcaseSection>

        {/* How We Work Process Section */}
        <ProcessSection
          title="How We Work"
          subtitle="Our comprehensive approach ensures you get the perfect multi-utility conveyor solution that maximizes efficiency and operational flexibility."
          steps={processSteps}
          background="darker"
        />

        {/* Industries We Serve Section */}
        <IndustriesSection
          title="Industries We Serve"
          subtitle="Providing versatile multi-utility conveyor solutions across industries requiring flexible and efficient material handling systems."
          industries={industriesData}
          additionalIndustries={additionalIndustriesData}
          background="dark"
        />

        {/* Applications Section */}
        <ApplicationsSection
          title="Applications of"
          productName="Multi Utility Conveyors"
          subtitle="Versatile solutions for diverse material handling challenges"
          applications={applicationsData}
          bottomSection={bottomSectionData}
          background="darker"
        />

        {/* SEO Content Section */}
        <section className="py-16 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Main Product Description */}
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-8">Multi Utility Conveyor / Multiboom Conveyor</h2>
              <div className="prose prose-lg text-foreground max-w-4xl mx-auto space-y-6">
                <p>
                  A Multiboom Conveyor is a specialized material handling system designed for efficient loading and unloading operations, 
                  especially in trucks and containers. It features multiple booms that extend and retract, allowing the conveyor to reach 
                  deep into loading areas without repositioning. This flexibility greatly reduces manual labor and loading time.
                </p>
                <p>
                  Multi Utility Conveyor is a special unit which can work as a truck loader as well as stacker. Special feature of this 
                  unit is, height of both booms can be adjusted as per customer requirement. We call this conveyor as butterfly unit also.
                </p>
              </div>
            </div>

            {/* Applications */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold text-foreground mb-8 text-center">Applications</h3>
              <div className="bg-card p-8 rounded-lg">
                <p className="text-lg text-foreground leading-relaxed">
                  <strong>Multi Utility Conveyor</strong> is mainly used for unloading material directly from truck to stacking point. 
                  Similarly it is used for loading the truck directly from stacking point. These conveyors are ideal for high-volume 
                  warehouses, logistics centers, and distribution hubs.
                </p>
              </div>
            </div>

            {/* Advantages */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold text-foreground mb-8 text-center">Advantages of Multi Utility Conveyor</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  "It is mainly used for unloading bags and boxes from truck and convey directly to stacking point",
                  "Can be used for truck loading purpose",
                  "It can be used at ground level as well as platform level",
                  "As it is portable unit, it can be easily moved from one place to another"
                ].map((advantage, index) => (
                  <div key={index} className="bg-card p-6 rounded-lg shadow-sm border-l-4 border-primary">
                    <p className="text-foreground">{advantage}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold text-foreground mb-8 text-center">Features of Multi Utility Conveyor</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Adjustable Height",
                    description: "Height of both booms can be adjusted as per custom requirement"
                  },
                  {
                    title: "Super Structured",
                    description: "Super structured and no possibility of tearing bags"
                  },
                  {
                    title: "360° Movement",
                    description: "Castor wheels provide 360 degree movement for conveyor"
                  },
                  {
                    title: "Multi-Purpose",
                    description: "Four activities with one multi utility conveyor is easy"
                  }
                ].map((feature, index) => (
                  <div key={index} className="bg-card p-6 rounded-lg shadow-sm">
                    <h4 className="text-lg font-semibold text-foreground mb-3">{feature.title}</h4>
                    <p className="text-foreground">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Characteristics */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold text-foreground mb-8 text-center">Key Characteristics</h3>
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="bg-card p-6 rounded-lg">
                    <h4 className="text-xl font-semibold text-foreground mb-4">Modularity & Adjustability</h4>
                    <p className="text-foreground">
                      Built with modular components that can be easily rearranged or replaced to adapt to changing needs. 
                      Adjustable parameters such as speed, incline/decline angle, and width allow handling of different materials.
                    </p>
                  </div>
                  <div className="bg-card p-6 rounded-lg">
                    <h4 className="text-xl font-semibold text-foreground mb-4">Attachments & Accessories</h4>
                    <p className="text-foreground">
                      Can be equipped with various attachments including side guides, diverts, merge points, sorters, 
                      and interchangeable belts suitable for different types of products.
                    </p>
                  </div>
                  <div className="bg-card p-6 rounded-lg">
                    <h4 className="text-xl font-semibold text-foreground mb-4">Material Compatibility</h4>
                    <p className="text-foreground">
                      Designed to handle a wide range of materials, from lightweight items to heavy loads, 
                      accommodating various conveying modes including flat, incline, and decline conveying.
                    </p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="bg-card p-6 rounded-lg">
                    <h4 className="text-xl font-semibold text-foreground mb-4">Double Boom System</h4>
                    <p className="text-foreground">
                      Features two telescopic boom arms that can extend and retract independently, allowing selective 
                      loading or unloading of specific areas within cargo holds for better space utilization.
                    </p>
                  </div>
                  <div className="bg-card p-6 rounded-lg">
                    <h4 className="text-xl font-semibold text-foreground mb-4">Hydraulic Control</h4>
                    <p className="text-foreground">
                      Hydraulic power ensures precise and controlled movement, allowing operators to position 
                      the conveyor accurately for optimal loading and unloading operations.
                    </p>
                  </div>
                  <div className="bg-card p-6 rounded-lg">
                    <h4 className="text-xl font-semibold text-foreground mb-4">Space Efficiency</h4>
                    <p className="text-foreground">
                      Designed with space efficiency in mind, making them suitable for installations in facilities 
                      where space is limited while maintaining high operational flexibility.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Industrial Applications */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold text-foreground mb-8 text-center">Industrial Applications</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: "Material Handling",
                    description: "Move raw materials, components, and finished products throughout production facilities"
                  },
                  {
                    title: "Sorting & Distribution",
                    description: "Route items to different destinations with diverters and sorters based on specific criteria"
                  },
                  {
                    title: "Assembly Lines",
                    description: "Facilitate assembly processes by transporting parts to different workstations"
                  },
                  {
                    title: "Packaging Operations",
                    description: "Support filling, sealing, labeling, and other packaging processes"
                  },
                  {
                    title: "Warehousing",
                    description: "Assist in efficient movement of goods within warehouses and distribution centers"
                  },
                  {
                    title: "Loading & Unloading",
                    description: "Handle trucks, containers, railcars and other transport vehicles efficiently"
                  }
                ].map((application, index) => (
                  <div key={index} className="bg-card p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                    <h4 className="text-lg font-semibold text-foreground mb-3">{application.title}</h4>
                    <p className="text-foreground text-sm">{application.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Specifications */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold text-foreground mb-8 text-center">Technical Specifications</h3>
              <div className="bg-card p-8 rounded-lg">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-semibold text-foreground mb-4">Standard Specifications</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="font-medium">Model Name</span>
                        <span className="text-foreground">Multi Utility Conveyor - 10 Meter</span>
                      </div>
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="font-medium">Belt Width</span>
                        <span className="text-foreground">650mm</span>
                      </div>
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="font-medium">Rear Boom Length</span>
                        <span className="text-foreground">4000mm</span>
                      </div>
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="font-medium">Front Boom Length</span>
                        <span className="text-foreground">6000mm</span>
                      </div>
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="font-medium">Discharge Height</span>
                        <span className="text-foreground">800mm to 3600mm</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-foreground mb-4">Power & Construction</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="font-medium">Feeding Height</span>
                        <span className="text-foreground">600mm to 2000mm</span>
                      </div>
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="font-medium">Power</span>
                        <span className="text-foreground">5 HP, 3 Phase with reduction gear</span>
                      </div>
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="font-medium">Operating Supply</span>
                        <span className="text-foreground">3 Phase, Electrical Control Panel</span>
                      </div>
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="font-medium">Material of Construction</span>
                        <span className="text-foreground">MS with RAL 5012 coating</span>
                      </div>
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="font-medium">Price (Ex-Work Pune)</span>
                        <span className="text-foreground">Starting from INR 3,99,000/-</span>
                      </div>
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
          subtitle="Common questions about our multi utility conveyor systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready to Experience Multi-Utility Efficiency?",
            subtitle: "Get a custom quote for your multi utility conveyor requirements today.",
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

export default MultiUtilityConveyor;
