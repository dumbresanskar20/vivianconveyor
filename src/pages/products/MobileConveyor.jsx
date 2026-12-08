import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import mobileConveyorBg from "@/assets/Mobile Conveyors.png";
import ProductLayout from '../../components/ProductLayout';
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes } from 'lucide-react';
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
import VideoGallerySection from '../../components/VideoGallerySection';
import PhotoGallerySection from '../../components/PhotoGallerySection';

const features = [
  'Square tube structure for strength',
  'Direct coupled gearbox and motor (no chains, sprockets, or couplings)',
  'Solid tyres for lifelong durability',
  'Telescopic legs on both sides to maintain level',
  'Light weight and easily moveable',
  'No maintenance required',
];

const technicalFeatures = [
  {
    label: "Mobility",
    value: "Solid tyres, telescopic legs"
  },
  {
    label: "Structure",
    value: "Durable square tube frame"
  },
  {
    label: "Drive System",
    value: "Direct gearbox & motor"
  },
  {
    label: "Portability",
    value: "Lightweight and movable"
  },
];

const specifications = [
  {
    label: "Length",
    value: "5-40 meters"
  },
  {
    label: "Width",
    value: "1.2 meters"
  },
  {
    label: "Height",
    value: "1.2 meters"
  },
  {
    label: "Weight",
    value: "1.2 meters"
  },
  {
    label: "Material",
    value: "1.2 meters"
  },
  {
    label: "Material",
    value: "1.2 meters"
  },
];

const whyChooseFeatures = [
  {
    icon: <Wrench className="text-accent" size={40} />,
    title: "Telescopic Design",
    description: "Variable length adjustment for maximum flexibility and reach"
  },
  {
    icon: <Dumbbell className="text-accent" size={40} />,
    title: "Heavy-duty Construction",
    description: "Built for industrial applications with robust materials"
  },
  {
    icon: <Zap className="text-accent" size={40} />,
    title: "Easy Installation",
    description: "Quick setup and maintenance for minimal downtime"
  },
  {
    icon: <Target className="text-primary" size={40} />,
    title: "Customizable",
    description: "Tailored to specific requirements and applications"
  }
];


const advantages = [
  'Cheapest way to move material long distances',
  'Virtually no degradation of product during conveyance',
  'Material is visible on the belt while conveying',
  'Weighing unit can be installed between two mobile conveyors',
  'Sidewalls can be added to belts to prevent spillage',
];

const applications = [
  'Industrial environments',
  'Go down areas',
  'Warehouses',
  'Logistics',
  'Bags, boxes, crates, containers, glass bottles',
];

const types = [
  'Wheel-Mounted Conveyors',
  'Track-Mounted Conveyors',
  'Telescopic Conveyors',
  'Stacking Conveyors',
];

const industries = [
  'Construction',
  'Agriculture',
  'Mining & Quarrying',
  'Warehousing & Distribution',
  'Loading & Unloading (trucks, ships, railcars)',
];

const processSteps = [
  {
    title: "Request",
    subtitle: "Initial Consultation",
    icon: <Clipboard className="text-primary" size={48} />,
    description: "Indicate what kind of conveyor you are interested in. Our team analyzes your specific requirements and material handling needs.",
    activities: [
      "Initial Consultation",
      "Site Assessment",
      "Requirement Analysis",
      "Custom Solutions"
    ]
  },
  {
    title: "Development",
    subtitle: "Engineering & Design",
    icon: <Cog className="text-primary" size={48} />,
    description: "We give specific attention to your technical needs while the conveyor is being developed with precision engineering and quality materials.",
    activities: [
      "Technical Design",
      "Quality Materials",
      "Engineering Review",
      "Performance Testing"
    ]
  },
  {
    title: "Installation",
    subtitle: "Implementation & Training",
    icon: <Wrench className="text-primary" size={48} />,
    description: "Our specialized engineers install the conveyor system with complete commissioning, testing, and staff training for optimal performance.",
    activities: [
      "Professional Installation",
      "System Commissioning",
      "Performance Testing",
      "Staff Training"
    ]
  }
];

const industriesData = [
  {
    title: "Distribution Centre",
    icon: <Package className="text-primary" size={48} />,
    description: "Advanced conveyor systems for efficient distribution center operations with automated sorting and packaging solutions.",
    features: ["Automated Sorting", "High-Speed Processing", "Real-time Tracking"]
  },
  {
    title: "Warehouses",
    icon: <Warehouse className="text-primary" size={48} />,
    description: "Comprehensive warehouse automation solutions to optimize storage, retrieval, and inventory management.",
    features: ["Storage Optimization", "Inventory Management", "Quick Retrieval"]
  },
  {
    title: "Factories",
    icon: <Factory className="text-primary" size={48} />,
    description: "Industrial conveyor systems designed for manufacturing environments with heavy-duty reliability.",
    features: ["Heavy-Duty Design", "Production Line Integration", "Quality Control"]
  },
  {
    title: "Ports",
    icon: <Anchor className="text-primary" size={48} />,
    description: "Specialized port handling equipment for container movement and cargo processing operations.",
    features: ["Container Handling", "Cargo Processing", "Marine Environment"]
  },
  {
    title: "Processing Plant",
    icon: <Cog className="text-primary" size={48} />,
    description: "Tailored solutions for processing plants including crushing, screening, and material transformation.",
    features: ["Material Processing", "Quality Assurance", "Automated Systems"]
  },
  {
    title: "Food Industries",
    icon: <Utensils className="text-primary" size={48} />,
    description: "Hygienic conveyor systems for food processing, packaging, and distribution with safety compliance.",
    features: ["Hygienic Design", "Food Safety", "Temperature Control"]
  }
];

const additionalIndustriesData = [
  "Crushing & Screening Plants",
  "Food & Grains Processing",
  "Foundries & Sugar Industries",
  "Beverages Manufacturing",
  "Paper Industries & Flour Mills",
  "Fertilizer, Chemical & Cement"
];

const applicationsData = [
  {
    title: "Loading & Unloading",
    icon: <Box size={48} />,
    description: "Speeds up movement of boxes and packages in logistics hubs and warehouses"
  },
  {
    title: "Factory Operations",
    icon: <Cog size={48} />,
    description: "Transports components and finished goods across different workstations"
  },
  {
    title: "Airports",
    icon: <Plane size={48} />,
    description: "Handles luggage and cargo efficiently for safer, organized transfer"
  },
  {
    title: "Farming & Food Processing",
    icon: <Wheat size={48} />,
    description: "Moves fruits, grains, and packaged foods quickly to reduce spoilage"
  },
  {
    title: "Recycling Centers",
    icon: <Recycle size={48} />,
    description: "Assists in sorting and moving materials like plastic, paper, and scrap"
  }
];

const bottomSectionData = {
  title: "Smart Machines for Smarter Industries",
  description: "Mobile conveyors are smart machines that make it easier to move goods in and out of trucks quickly and safely. They are designed to save time, reduce heavy manual labor, and improve workflow across various industries. Because of their flexibility and ease of use, these conveyors are used in many places — including warehouses, retail stores, and manufacturing units."
};

const faqData = [
  {
    question: "What is the typical lifespan of a mobile conveyor?",
    answer: "Our mobile conveyors are built for durability and typically last 15-20 years with proper maintenance. The solid tire construction and direct-coupled gearbox system ensure minimal wear and maximum longevity."
  },
  {
    question: "Can the conveyor be customized for specific requirements?",
    answer: "Yes, absolutely! We offer complete customization including length (5-40 meters), belt width, height adjustments, and specialized features like sidewalls, weighing units, and different belt materials to suit your specific application needs."
  },
  {
    question: "What maintenance is required?",
    answer: "Mobile conveyors require minimal maintenance due to their robust design. Regular cleaning, periodic belt inspection, and occasional lubrication of moving parts are typically sufficient. Our direct-coupled system eliminates the need for chain and sprocket maintenance."
  },
  {
    question: "Do you provide installation and training services?",
    answer: "Yes, we provide comprehensive installation services with our specialized engineering team. We also offer complete staff training to ensure optimal performance and safe operation of your conveyor system."
  },
  {
    question: "What is the warranty period?",
    answer: "We offer a comprehensive 2-year warranty on all mobile conveyor systems, covering manufacturing defects and component failures. Extended warranty options are also available for additional peace of mind."
  }
];

const MobileConveyor = () => {
  const [activeTab, setActiveTab] = React.useState(0);
  return (
  <ProductLayout>
    <Helmet>
      <title>Mobile Conveyor | Mobile Belt Conveyor | Vivian Conveyors</title>
      <meta name="description" content="Mobile conveyors is portable and hence is extremely useful and popular type of conveyor among all types. Mobile conveyor is mainly used in warehouses, chemical industries, food industries etc.." />
      <meta name="keywords" content="mobile belt conveyor" />
    </Helmet>
      <main className="pt-0 bg-background">
        <ProductHero
          title="Mobile Conveyor"
          subtitle=""
          description="Portable conveyor solutions designed for situations when no proper loading dock is available. Our mobile conveyors offer strength, reliability, and versatility for handling materials across different distances and directions with hydraulic systems and custom configurations."
          backgroundImage={mobileConveyorBg}
        />  

        <VideoGallerySection
          title="Product Videos"
          subtitle="Watch our mobile conveyors in action for efficient material handling operations"
          videos={[
            "https://vivianconveyors.in/wp-content/uploads/2025/09/WhatsApp-Video-2025-09-01-at-11.05.09-2.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/04/Mobile-Conveyor.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/06/WhatsApp-Video-2025-06-09-at-11.07.47.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/07/WhatsApp-Video-2025-07-12-at-14.49.03.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/05/WhatsApp-Video-2025-05-28-at-18.10.09.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2026/10/WhatsApp-Video-2026-10-28-at-4.42.39-PM.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2026/10/WhatsApp-Video-2026-10-28-at-4.42.38-PM-1.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2026/10/WhatsApp-Video-2026-10-28-at-4.42.38-PM.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2026/10/WhatsApp-Video-2026-10-28-at-4.42.37-PM.mp4",
          ]}
          altPrefix="Mobile Conveyor"
        />
         <CTASection 
          ctaSection={{
            title: "Ready to Optimize Your Material Handling?",
            subtitle: "Get a custom quote for your conveyor requirements today.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />
        <PhotoGallerySection
          title="Project Gallery"
          subtitle="View our mobile conveyor installations across various industries"
          images={[
              "https://vivianconveyors.in/wp-content/uploads/2024/01/mobile-conveyor-1024x768.jpeg",
              "https://vivianconveyors.in/wp-content/uploads/2023/01/mobile-conveyor-sketch.png"
          ]}
          altPrefix="Mobile Conveyor"
        />

        {/* Why Choose Section */}
        <section className="py-10 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProductFeaturesSection
              product="Mobile Conveyor"
              heading="Why Choose Our Mobile Conveyor?"
              description="Engineered for efficiency, built for reliability. Our telescopic conveyors deliver unmatched performance in material handling applications."
              features={whyChooseFeatures.map(f => ({...f, icon: React.cloneElement(f.icon, {size: 40, className: f.icon.props.className + ' text-yellow-400'})}))}
            />
            <NotableTechnicalFeatures
              features={technicalFeatures}
            />

          </div>
        </section>

        
          <CTASection 
          ctaSection={{
            title: "Ready to Optimize Your Material Handling?",
            subtitle: "Get a custom quote for your conveyor requirements today.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
          
          />
        

        {/* Technical Specifications */}
        <section className="py-20 bg-background">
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
            title: "Ready to Optimize Your Material Handling?",
            subtitle: "Get a custom quote for your conveyor requirements today.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
          
          />
        

        <ShowcaseSection
  title="Product Showcase"
  subtitle="Explore our comprehensive range of mobile conveyor solutions"
  tabs={["Overview", "Advantages"]}
  activeTab={activeTab}
  onTabChange={setActiveTab}
>
  {activeTab === 0 && (
    <div className="text-center">
      <h3 className="text-xl font-semibold mb-4">What is a Mobile Conveyor?</h3>
      <p className="text-foreground mb-4">
        Mobile conveyors are versatile machines designed for easy movement of materials in various industries. They provide flexibility, efficiency, and can be used in warehouses, construction, agriculture, and more.
      </p>
      <p className="text-foreground text-sm">
        They can be moved to where they are needed, reducing manual labor and speeding up operations. Great for loading, unloading, and transporting goods quickly.
      </p>
    </div>
  )}
  
  {activeTab === 1 && (
    <div>
      <h3 className="text-xl font-semibold mb-8 text-center">Key Advantages</h3>
      <div className="grid md:grid-cols-2 gap-8">
        <ul className="space-y-3">
          <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Flexible Operation</b><br /><span className="text-foreground text-sm">Adjustable for various loading scenarios</span></span></li>
          <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Space Efficient</b><br /><span className="text-foreground text-sm">Compact design when not in use</span></span></li>
          <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Reduced Labor</b><br /><span className="text-foreground text-sm">Minimizes manual handling</span></span></li>
        </ul>
        <ul className="space-y-3">
          <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Increased Productivity</b><br /><span className="text-foreground text-sm">Faster loading/unloading</span></span></li>
          <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Safety Enhancement</b><br /><span className="text-foreground text-sm">Reduces workplace injury risks</span></span></li>
          <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Cost Effective</b><br /><span className="text-foreground text-sm">Lower operational costs</span></span></li>
        </ul>
      </div>
    </div>
  )}
</ShowcaseSection>

          <CTASection 
          ctaSection={{
            title: "Ready to Optimize Your Material Handling?",
            subtitle: "Get a custom quote for your conveyor requirements today.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
          
          />

        {/* How We Work Process Section */}
        <ProcessSection
          title="How We Work"
          subtitle="Our streamlined process ensures efficient delivery and installation of your conveyor systems with minimal downtime and maximum performance."
          steps={processSteps}
          background="darker"
        />

        <section>
          <CTASection 
          ctaSection={{
            title: "Ready to Optimize Your Material Handling?",
            subtitle: "Get a custom quote for your conveyor requirements today.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
          
          />
        </section>

        {/* Industries We Serve Section */}
        <IndustriesSection
          title="Industries We Serve"
          subtitle="Vivian acts as a matchmaker to ensure the operation side of the business creates the highest level of efficiency to fulfill their customer services and promises."
          industries={industriesData}
          additionalIndustries={additionalIndustriesData}
          background="dark"
        />

        <section>
          <CTASection 
          ctaSection={{
            title: "Ready to Optimize Your Material Handling?",
            subtitle: "Get a custom quote for your conveyor requirements today.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
          
          />
        </section>

        {/* Applications Section */}
        <ApplicationsSection
          title="Applications of"
          productName="Mobile Conveyors"
          subtitle="Versatile solutions for diverse material handling challenges"
          applications={applicationsData}
          bottomSection={bottomSectionData}
          background="darker"
        />

        <section>
          <CTASection 
          ctaSection={{
            title: "Ready to Optimize Your Material Handling?",
            subtitle: "Get a custom quote for your conveyor requirements today.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
          
          />
        </section>

        {/* SEO Content Section */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none text-foreground">
              
              <h2 className="text-3xl font-bold text-foreground mb-8">What is a Mobile Conveyor?</h2>
              
              <p className="mb-6">
                A mobile conveyor is a type of conveyor system that is designed to be easily moved and relocated from one location to another. This mobility makes mobile conveyors highly versatile and suitable for various industries and applications where flexibility and temporary material handling solutions are required. Mobile conveyors can be used for tasks such as loading and unloading trucks, transferring materials between different parts of a facility, and more.
              </p>

              <p className="mb-6">
                The mobile belt conveyors are one of the most prevalent conveyor systems in use today. These conveyors are useful for internal conveyance, i.e. transporting bags and boxes within a facility. This type of conveyors are arranged in series to cover the require distance. Items are placed on top of the moving belt and carried from one end to the other. Items can be carried in the straight path as well as they can be turned 90 degree by the help of turning rollers.
              </p>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Key Features and Characteristics</h3>
              
              <div className="bg-card p-6 rounded-lg mb-8">
                <ul className="space-y-3">
                  <li><strong className="text-foreground">Mobility:</strong> The primary feature of a mobile conveyor is its ability to move from one location to another. This can be achieved through wheels, tracks, or other transport mechanisms.</li>
                  <li><strong className="text-foreground">Portability:</strong> Mobile conveyors are designed to be portable and easy to set up, making them ideal for temporary or changing material handling needs.</li>
                  <li><strong className="text-foreground">Adjustable Height and Angle:</strong> Many mobile conveyors offer adjustable height and incline/decline angles to adapt to different loading and unloading situations.</li>
                  <li><strong className="text-foreground">Variable Length:</strong> Mobile conveyors can come in various lengths to suit the specific needs of different applications.</li>
                  <li><strong className="text-foreground">Power Source:</strong> Depending on the design, mobile conveyors can be powered by electric motors, hydraulic systems, or even manually operated.</li>
                </ul>
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Features of Our Mobile Conveyors</h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Structural Strength</h4>
                  <p>The strength of this conveyor is in its structure which is the square tube construction for maximum durability.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Direct Drive System</h4>
                  <p>Direct coupled gearbox and motor means no chains, no sprocket and no couplings for reduced maintenance.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Durable Tyres</h4>
                  <p>Solid tyres are provided in place of rubber tyres for lifelong durability and reliability.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Level Adjustment</h4>
                  <p>Telescopic legs are provided both sides to maintain horizontal level on uneven surfaces.</p>
                </div>
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Applications Across Industries</h3>
              
              <p className="mb-6">
                Mobile belt conveyors are often the conveyor of choice for industrial environments, go down areas, warehouse, logistics etc. Fitted with right belt, it can convey bags, boxes, crates, container, glass bottles, etc. with the standard speed of 0.4 m/s (can be varied by adding VFD).
              </p>

              <div className="bg-card p-6 rounded-lg mb-8">
                <h4 className="text-xl font-semibold text-foreground mb-4">Industry Applications</h4>
                <ul className="space-y-3">
                  <li><strong className="text-foreground">Construction Sites:</strong> Mobile conveyors are commonly used on construction sites for efficient material handling, especially when space is limited.</li>
                  <li><strong className="text-foreground">Agriculture:</strong> They can be used for tasks like loading harvested crops, transferring materials between processing points, and more.</li>
                  <li><strong className="text-foreground">Mining and Quarrying:</strong> Mobile conveyors can assist in transporting materials within mining and quarry operations.</li>
                  <li><strong className="text-foreground">Warehousing and Distribution:</strong> They facilitate the movement of goods within warehouses and distribution centers.</li>
                  <li><strong className="text-foreground">Loading and Unloading:</strong> Mobile conveyors are frequently used for loading and unloading trucks, ships, and railcars.</li>
                </ul>
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Key Advantages</h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Cost-Effective</h4>
                  <p>It is one of the cheapest ways to move material long distances with minimal operational costs.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Product Protection</h4>
                  <p>There is virtually no degradation of your product caused by conveying, ensuring material integrity.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Visibility</h4>
                  <p>The material can be visible on the belt while being conveyed for easy monitoring and quality control.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Integration Capability</h4>
                  <p>Weighing unit can be installed between two mobile conveyors for automated weight measurement.</p>
                </div>
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-6">Types of Mobile Conveyors</h3>
              
              <div className="bg-card p-6 rounded-lg mb-8">
                <ul className="space-y-3">
                  <li><strong className="text-foreground">Wheel-Mounted Conveyors:</strong> These conveyors are equipped with wheels that allow them to be easily moved around a site.</li>
                  <li><strong className="text-foreground">Track-Mounted Conveyors:</strong> Track-mounted conveyors use tracks instead of wheels for movement. They offer stability and are often used in rugged terrain.</li>
                  <li><strong className="text-foreground">Telescopic Conveyors:</strong> Telescopic mobile conveyors have an extendable section that allows them to reach greater lengths for loading and unloading.</li>
                  <li><strong className="text-foreground">Stacking Conveyors:</strong> Stacking mobile conveyors can be used to create stockpiles of material, making them useful in mining and aggregate industries.</li>
                </ul>
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-6">How to Choose the Right Mobile Conveyor</h3>
              
              <p className="mb-6">
                When choosing a mobile conveyor, there are many factors to consider in order to find the best solution for your needs:
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Material Assessment</h4>
                  <p>Determine the material you will be conveying. This will dictate the type of conveyor you need based on weight, size, and handling requirements.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Facility Layout</h4>
                  <p>Consider the layout of your facility including space size, shape, and any obstacles that might affect conveyor placement.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Budget Planning</h4>
                  <p>Determine your budget as mobile conveyors can vary greatly in price depending on features and specifications.</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Comparison Analysis</h4>
                  <p>Compare different models and brands of mobile conveyors before making your final decision for optimal value.</p>
                </div>
              </div>

              <div className="bg-primary/10 border border-primary/20 p-6 rounded-lg">
                <p className="text-foreground">
                  <strong>Conclusion:</strong> The mobile conveyor is an amazing piece of equipment for industrial settings, making it easier to move items and materials from one place to another. It offers a safe and efficient way of transporting goods in any industry environment. With its versatility and portability, the mobile conveyor is definitely worth considering for your business needs. By providing increased safety with reduced costs, this type of equipment can help enhance productivity while keeping your budget in check.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Common questions about our mobile conveyor systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready to Optimize Your Material Handling?",
            subtitle: "Get a custom quote for your mobile conveyor requirements today.",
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

export default MobileConveyor;
