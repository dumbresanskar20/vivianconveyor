import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import inclineDeclineConveyorBg from "@/assets/Incline Decline conveyor.png";
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes, Lightbulb, Move, Timer, Layers, DollarSign, TrendingUp, Maximize, Grip, ArrowUpDown, RotateCcw, Zap as Lightning, Shuffle, TrendingUp as InclineIcon, TrendingDown as DeclineIcon, Mountain, ArrowDown } from 'lucide-react';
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
import VideoGallerySection from '../../components/VideoGallerySection';
import PhotoGallerySection from '../../components/PhotoGallerySection';

// Data for Incline/Decline Conveyor
const features = [
  'Equipped with cleats, flights, or buckets to prevent sliding',
  'Variable incline/decline angles for different applications',
  'Hydraulic belt stacker with 8-meter total length',
  'Adjustable discharge height from 2000mm to 5000mm',
  'Efficient use of space with vertical transportation',
  'Suitable for various materials and load capacities'
];

const technicalFeatures = [
  {
    label: "Angle Flexibility",
    value: "Variable incline/decline angles"
  },
  {
    label: "Safety Features",
    value: "Cleats, flights & buckets for security"
  },
  {
    label: "Height Range",
    value: "2000mm to 5000mm discharge"
  },
  {
    label: "Control System",
    value: "Hydraulic with electrical panel"
  }
];

const specifications = [
  {
    label: "Model Name",
    value: "Hydraulic Belt Stacker - 8 Meter"
  },
  {
    label: "Belt Width",
    value: "650mm"
  },
  {
    label: "Total Length",
    value: "8000mm"
  },
  {
    label: "Feeding Height",
    value: "800/900mm"
  },
  {
    label: "Discharge Height",
    value: "2000mm to 5000mm"
  },
  {
    label: "Power",
    value: "3HP, 3 Phase with reduction gear"
  },
  {
    label: "Operating Supply",
    value: "3 Phase"
  },
  {
    label: "Control Panel",
    value: "Electrical Control Panel"
  },
  {
    label: "Finish",
    value: "RAL 5012 coating"
  }
];

const whyChooseFeatures = [
  {
    icon: <Mountain className="text-primary" size={40} />,
    title: "Multi-Level Transport",
    description: "Efficiently transport materials between different elevation points with variable angles"
  },
  {
    icon: <Shield className="text-primary" size={40} />,
    title: "Secure Transportation",
    description: "Cleats, flights, and buckets prevent items from sliding or falling during transport"
  },
  {
    icon: <Maximize className="text-primary" size={40} />,
    title: "Space Efficiency",
    description: "Optimal use of vertical space, transport materials over obstacles and equipment"
  },
  {
    icon: <Settings className="text-primary" size={40} />,
    title: "Configurable Design",
    description: "Various configurations including belt, gravity roller, spiral, and chute systems"
  }
];

const processSteps = [
  {
    title: "Assessment",
    subtitle: "Angle & Load Analysis",
    icon: <Clipboard className="text-primary" size={48} />,
    description: "We analyze your elevation requirements, material types, load capacity, and space constraints to determine optimal incline/decline angles.",
    activities: [
      "Elevation Analysis",
      "Material Assessment",
      "Load Calculations",
      "Angle Optimization"
    ]
  },
  {
    title: "Engineering",
    subtitle: "Custom Design & Build",
    icon: <Cog className="text-primary" size={48} />,
    description: "Our engineering team designs and manufactures your incline/decline conveyor with appropriate safety features and control systems.",
    activities: [
      "Custom Angle Design",
      "Safety Integration",
      "Hydraulic Systems",
      "Quality Manufacturing"
    ]
  },
  {
    title: "Installation",
    subtitle: "Setup & Safety Training",
    icon: <Wrench className="text-primary" size={48} />,
    description: "Professional installation with comprehensive safety training and ongoing maintenance support for optimal performance.",
    activities: [
      "Professional Installation",
      "Safety Training",
      "Performance Testing",
      "Maintenance Support"
    ]
  }
];

const industriesData = [
  {
    title: "Manufacturing",
    icon: <Factory className="text-primary" size={48} />,
    description: "Manufacturing facilities requiring efficient vertical material transport between production levels.",
    features: ["Production Flow", "Level Integration", "Process Optimization"]
  },
  {
    title: "Agriculture",
    icon: <Wheat className="text-primary" size={48} />,
    description: "Agricultural operations for grain handling, crop processing, and vertical material movement.",
    features: ["Grain Handling", "Crop Processing", "Storage Integration"]
  },
  {
    title: "Mining",
    icon: <Mountain className="text-primary" size={48} />,
    description: "Mining operations requiring robust incline systems for ore and material transport.",
    features: ["Heavy Duty", "Steep Angles", "Bulk Materials"]
  },
  {
    title: "Logistics",
    icon: <Truck className="text-primary" size={48} />,
    description: "Logistics centers and distribution hubs with multi-level sorting and storage systems.",
    features: ["Multi-Level Sorting", "Space Optimization", "Fast Processing"]
  },
  {
    title: "Warehousing",
    icon: <Warehouse className="text-primary" size={48} />,
    description: "Warehouse operations requiring vertical material movement and mezzanine level access.",
    features: ["Vertical Storage", "Mezzanine Access", "Space Efficiency"]
  },
  {
    title: "Airports",
    icon: <Plane className="text-primary" size={48} />,
    description: "Airport baggage handling systems with incline/decline conveyor requirements.",
    features: ["Baggage Handling", "Level Changes", "High Volume"]
  }
];

const additionalIndustriesData = [
  "Food Processing Plants",
  "Pharmaceutical Manufacturing",
  "Automotive Assembly",
  "Recycling Facilities",
  "Construction Materials",
  "Chemical Processing"
];

const applicationsData = [
  {
    title: "Belt Incline Systems",
    icon: <InclineIcon size={48} />,
    description: "Continuous belt systems with cleats or flights for secure upward material transport"
  },
  {
    title: "Gravity Decline Systems",
    icon: <DeclineIcon size={48} />,
    description: "Gravity-powered roller systems for controlled downward material movement"
  },
  {
    title: "Spiral Conveyors",
    icon: <RotateCcw size={48} />,
    description: "Space-efficient spiral systems for vertical transport in limited horizontal space"
  },
  {
    title: "Chute Systems",
    icon: <ArrowDown size={48} />,
    description: "Sloped channel systems for gravity-fed material transport and sorting"
  },
  {
    title: "Multi-Level Transport",
    icon: <Layers size={48} />,
    description: "Complex systems connecting multiple levels with various incline/decline angles"
  }
];

const bottomSectionData = {
  title: "Vertical Transportation Solutions",
  description: "Incline and decline conveyors offer efficient solutions for transporting materials between different elevation points. With various configurations including belt, gravity roller, spiral, and chute systems, they provide optimal space utilization and reduced manual labor. These systems are essential for modern facilities requiring vertical material flow, from manufacturing plants to distribution centers and airports."
};

const faqData = [
  {
    question: "What's the difference between incline and decline conveyors?",
    answer: "Incline conveyors transport materials upward at an angle, while decline conveyors move materials downward. Both use similar design principles but decline conveyors require additional safety features like braking systems to control descent speed."
  },
  {
    question: "What safety features prevent materials from sliding?",
    answer: "Our incline/decline conveyors are equipped with cleats, flights, or buckets on the belt surface to prevent items from sliding or falling during transportation. The design varies based on material type and incline angle."
  },
  {
    question: "What angles can incline/decline conveyors handle?",
    answer: "The incline angle varies depending on the application and material being transported. Our hydraulic belt stacker can adjust discharge height from 2000mm to 5000mm, allowing for flexible angle configurations based on your requirements."
  },
  {
    question: "How do you control speed on decline conveyors?",
    answer: "Decline conveyors incorporate braking systems and speed control mechanisms to ensure safe operation. Our electrical control panel allows precise speed adjustment and includes safety features to prevent items from moving too fast."
  },
  {
    question: "Can these conveyors handle different types of materials?",
    answer: "Yes, incline/decline conveyors can be customized for various materials from lightweight items to heavy loads, dry goods to bulk materials. The design considers load capacity, material type, and specific handling requirements."
  }
];

const InclineDeclineConveyor = () => {
  const [activeTab, setActiveTab] = React.useState(0);

  return (
    <ProductLayout>
      <Helmet>
        <title>Incline Decline Belt Conveyor | VIVIAN CONVEYORS INDIA</title>
        <meta name="description" content="Incline and decline conveyors are specialized types of conveyor systems designed to move materials between different elevations." />
        <meta name="keywords" content="Incline Decline Conveyor" />
      </Helmet>
      <main className="pt-0 bg-background">
        <ProductHero
          title="Incline Decline Conveyor"
          subtitle="Systems"
          description="Versatile incline and decline conveyor solutions for multi-level material handling. Our systems provide efficient transportation across different elevations with adjustable angles, robust construction, and reliable performance for various industrial applications requiring vertical material movement."
          backgroundImage={inclineDeclineConveyorBg}
        />

        <VideoGallerySection
          title="Product Videos"
          subtitle="Watch our incline and decline conveyors in action for efficient vertical material handling"
          videos={[
            "https://vivianconveyors.in/wp-content/uploads/2025/04/Inclined-Belt-Conveyor.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/04/Inclined-Belt-Conveyor-4-1.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/04/Decline-Belt-Conveyor.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/04/Inclined-Belt-Conveyor-2.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/04/Inclined-Belt-Conveyor-4.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/04/Incline-Conveyor.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/04/Incline-Conveyor-1.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2026/10/Decline-Conveyor-Reliance-1-1.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2026/10/Biscuit-Incline-Decline-Conveyor-1.mp4"
          ]}
          altPrefix="Incline Decline Conveyor"
        />
        <CTASection 
          ctaSection={{
            title: "Need Custom Incline Solutions?",
            subtitle: "Get expert consultation for your elevation-based material handling needs.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />
        <PhotoGallerySection
          title="Project Gallery"
          subtitle="View our incline and decline conveyor installations across various industries"
          images={[
                "https://vivianconveyors.in/wp-content/uploads/2023/01/belt-conveyor-1.png"
          ]}
          altPrefix="Incline Decline Conveyor"
        />
        
        {/* Why Choose Section */}
        <section className="py-10 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProductFeaturesSection
              product="Incline/Decline Conveyor"
              heading="Why Choose Our Incline/Decline Conveyor?"
              description="Versatile, efficient, and engineered for challenging terrain. Our incline/decline conveyors provide reliable material transportation across varying elevations."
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
            title: "Need Custom Incline Solutions?",
            subtitle: "Get expert consultation for your elevation-based material handling needs.",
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

        <CTASection 
          ctaSection={{
            title: "Need Custom Incline Solutions?",
            subtitle: "Get expert consultation for your elevation-based material handling needs.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />

        <ShowcaseSection
          title="Product Showcase"
          subtitle="Explore the versatility and configurations of our incline/decline conveyor systems"
          tabs={["Overview", "Configurations", "Safety Features"]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        >
          {activeTab === 0 && (
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">What are Incline/Decline Conveyors?</h3>
              <p className="text-foreground mb-4">
                Incline and decline conveyors are specialized material handling systems designed to transport materials between different elevation points at various angles. They efficiently move items upward (incline) or downward (decline) on angled surfaces, offering space-efficient solutions for vertical material flow.
              </p>
              <p className="text-foreground text-sm">
                These systems are equipped with safety features like cleats, flights, or buckets to prevent materials from sliding, making them ideal for diverse industrial applications.
              </p>
            </div>
          )}
          {activeTab === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">System Configurations</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Belt Incline/Decline</b><br /><span className="text-foreground text-sm">Continuous belt with cleats or flights</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Gravity Roller Decline</b><br /><span className="text-foreground text-sm">Gravity-powered roller systems</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Spiral Systems</b><br /><span className="text-foreground text-sm">Space-efficient spiral design</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Chute Decline</b><br /><span className="text-foreground text-sm">Sloped channel systems</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Hydraulic Systems</b><br /><span className="text-foreground text-sm">Powered height adjustment</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Custom Angles</b><br /><span className="text-foreground text-sm">Variable incline/decline angles</span></span></li>
                </ul>
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Safety Features</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Anti-Slip Design</b><br /><span className="text-foreground text-sm">Cleats, flights, and buckets prevent sliding</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Speed Control</b><br /><span className="text-foreground text-sm">Controlled descent with braking systems</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Load Monitoring</b><br /><span className="text-foreground text-sm">Capacity and weight monitoring</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Emergency Stops</b><br /><span className="text-foreground text-sm">Quick stop mechanisms</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Material Containment</b><br /><span className="text-foreground text-sm">Side guards and spillage prevention</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Regular Inspections</b><br /><span className="text-foreground text-sm">Maintenance and safety protocols</span></span></li>
                </ul>
              </div>
            </div>
          )}
        </ShowcaseSection>

        <CTASection 
          ctaSection={{
            title: "Need Custom Incline Solutions?",
            subtitle: "Get expert consultation for your elevation-based material handling needs.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />

        {/* How We Work Process Section */}
        <ProcessSection
          title="How We Work"
          subtitle="Our systematic approach ensures optimal incline/decline conveyor solutions tailored to your specific elevation and material handling requirements."
          steps={processSteps}
          background="darker"
        />
        <CTASection 
          ctaSection={{
            title: "Need Custom Incline Solutions?",
            subtitle: "Get expert consultation for your elevation-based material handling needs.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />
        {/* Industries We Serve Section */}
        <IndustriesSection
          title="Industries We Serve"
          subtitle="Providing efficient incline and decline conveyor solutions across industries requiring vertical material transport and space optimization."
          industries={industriesData}
          additionalIndustries={additionalIndustriesData}
          background="dark"
        />
        <CTASection 
          ctaSection={{
            title: "Need Custom Incline Solutions?",
            subtitle: "Get expert consultation for your elevation-based material handling needs.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />
        {/* Applications Section */}
        <ApplicationsSection
          title="Applications of"
          productName="Incline/Decline Conveyors"
          subtitle="Versatile vertical transportation solutions for diverse industrial needs"
          applications={applicationsData}
          bottomSection={bottomSectionData}
          background="darker"
        />
        
        {/* SEO Content Section */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none text-foreground">
              
              <h2 className="text-3xl font-bold text-foreground mb-8">What is an Incline/Decline Conveyor?</h2>
              
              <p className="mb-6">
                An incline conveyor is a type of conveyor system used to transport materials or products between different levels at an angle. It is designed to move items upward or downward on an inclined surface rather than on a horizontal plane. Incline conveyors are commonly used in various industries, such as manufacturing, agriculture, mining, and logistics, to efficiently transfer goods between different elevation points.
              </p>

              <p className="mb-6">
                These conveyors typically consist of a belt, chain, or other conveying mechanism that is equipped with cleats, flights, or buckets to prevent items from sliding or falling during transportation. The incline angle can vary depending on the application and the material being transported. The conveyor design also considers factors such as load capacity, speed, and the type of material being moved.
              </p>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Incline Conveyor Configurations</h3>
              
              <div className="bg-card p-6 rounded-lg mb-8">
                <h4 className="text-xl font-semibold text-foreground mb-4">Belt Incline Conveyor</h4>
                <p className="mb-4">
                  This type of conveyor uses a continuous belt to move items up or down the incline. The belt is often equipped with cleats or flights to keep items secure. Incline conveyors offer several advantages, including efficient use of space, reduced manual labor, and the ability to transport materials over obstacles like walls or other equipment.
                </p>
                <p>
                  However, they also come with challenges such as ensuring the proper grip and stability of the transported items, as well as dealing with potential material spillage on steeper inclines.
                </p>
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Decline Conveyor Systems</h3>
              
              <p className="mb-6">
                A decline conveyor is a type of conveyor system that operates in the opposite manner of an incline conveyor. Instead of moving materials or products upward between different levels, a decline conveyor is designed to transport items downward at an angle. Like incline conveyors, decline conveyors are commonly used in various industries to efficiently move goods between different elevation points.
              </p>

              <p className="mb-6">
                The basic design principles and configurations of decline conveyors are similar to those of incline conveyors, but with some differences to ensure the safe and controlled transportation of items in a downward direction.
              </p>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Types of Decline Conveyors</h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Belt Decline Conveyor</h4>
                  <p>Similar to incline conveyors, belt decline conveyors use a continuous belt to move items downward. Cleats or flights on the belt can help maintain control and prevent items from sliding.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Gravity Roller Decline Conveyor</h4>
                  <p>This type of conveyor relies on gravity to move items down a decline. It uses a series of rollers on an inclined surface, allowing items to move under their own weight.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Spiral Decline Conveyor</h4>
                  <p>In situations where there is limited horizontal space, spiral decline conveyors are often used. These conveyors feature a spiral-shaped belt or chute that allows items to move in a downward spiral motion.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Chute Decline Conveyor</h4>
                  <p>A chute decline conveyor consists of a sloped channel or tube through which items slide down due to gravity.</p>
                </div>
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Design Considerations</h3>
              
              <p className="mb-6">
                When designing a decline conveyor system, it is essential to consider factors such as the type and size of materials being transported, the required decline angle, the available space, safety regulations, and the overall production process.
              </p>

              <div className="bg-card p-6 rounded-lg mb-8">
                <h4 className="text-xl font-semibold text-foreground mb-4">Key Design Factors</h4>
                <ul className="space-y-3">
                  <li><strong className="text-foreground">Material Properties:</strong> Type, size, weight, and flow characteristics of materials being transported</li>
                  <li><strong className="text-foreground">Incline/Decline Angle:</strong> Optimal angle based on material properties and space constraints</li>
                  <li><strong className="text-foreground">Load Capacity:</strong> Maximum weight and volume the system needs to handle</li>
                  <li><strong className="text-foreground">Speed Control:</strong> Appropriate conveying speed for safe and efficient operation</li>
                  <li><strong className="text-foreground">Safety Features:</strong> Cleats, flights, buckets, and braking systems for secure transport</li>
                  <li><strong className="text-foreground">Space Requirements:</strong> Available horizontal and vertical space for installation</li>
                </ul>
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Safety Considerations</h3>
              
              <p className="mb-6">
                Safety measures are particularly crucial for decline conveyors to prevent items from moving too fast or becoming jammed. Additionally, some decline conveyors may incorporate braking systems or other mechanisms to control the speed of descent and ensure safe operation.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Speed Control</h4>
                  <p>Braking systems and speed control mechanisms prevent items from moving too fast during descent operations.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Anti-Slip Features</h4>
                  <p>Cleats, flights, and buckets prevent materials from sliding or falling during incline/decline transportation.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Emergency Stops</h4>
                  <p>Quick-stop mechanisms and emergency controls ensure immediate shutdown when needed for safety.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Regular Maintenance</h4>
                  <p>Proper maintenance, regular inspections, and adherence to safety guidelines ensure reliable operation.</p>
                </div>
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Industrial Applications</h3>
              
              <p className="mb-6">
                Decline conveyors are often used in applications where products or materials are being transported from a higher level to a lower level, such as in distribution centers, warehouses, manufacturing facilities, and baggage handling systems at airports.
              </p>

              <div className="bg-card p-6 rounded-lg mb-8">
                <h4 className="text-xl font-semibold text-foreground mb-4">Common Applications</h4>
                <ul className="space-y-3">
                  <li><strong className="text-foreground">Distribution Centers:</strong> Moving packages and goods between different floor levels</li>
                  <li><strong className="text-foreground">Warehouses:</strong> Transporting materials from storage areas to shipping docks</li>
                  <li><strong className="text-foreground">Manufacturing Facilities:</strong> Moving components and finished products between production levels</li>
                  <li><strong className="text-foreground">Airport Baggage Systems:</strong> Handling luggage between different terminal levels</li>
                  <li><strong className="text-foreground">Mining Operations:</strong> Transporting ore and materials from extraction points</li>
                  <li><strong className="text-foreground">Agricultural Processing:</strong> Moving grain and crops between processing stages</li>
                </ul>
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Advantages of Incline/Decline Conveyors</h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Space Efficiency</h4>
                  <p>Efficient use of vertical space, allowing transport over obstacles and equipment while minimizing floor space requirements.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Labor Reduction</h4>
                  <p>Reduced manual labor requirements for moving materials between different elevation points.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Versatile Configuration</h4>
                  <p>Various configurations available including belt, gravity roller, spiral, and chute systems to meet specific needs.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Continuous Operation</h4>
                  <p>Continuous material flow between levels without interruption, improving overall operational efficiency.</p>
                </div>
              </div>

              <div className="bg-primary/10 border border-primary/20 p-6 rounded-lg">
                <p className="text-foreground">
                  <strong>Important Note:</strong> Proper maintenance, regular inspections, and adherence to safety guidelines are vital to ensure the reliable and safe operation of incline and decline conveyors. Professional installation and ongoing support are essential for optimal performance and longevity of these critical material handling systems.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Common questions about our incline and decline conveyor systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready to Optimize Your Vertical Material Flow?",
            subtitle: "Get a custom quote for your incline/decline conveyor requirements today.",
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

export default InclineDeclineConveyor;
