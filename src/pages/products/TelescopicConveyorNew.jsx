import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import telescopicConveyorBg from "@/assets/Telescopic Conveyor.png";
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import telescopicImage from "@/assets/telescopic.jpg";
import telescopicBg from "@/assets/telescopic_bg.jpeg";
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
import VideoPreview from '../../components/VideoPreview';
import CTASection from '../../components/CtaSection';

// Data for Telescopic Conveyor
const features = [
  'Variable length adjustment for maximum flexibility',
  'Heavy-duty construction for industrial applications',
  'Quick setup and maintenance for minimal downtime',
  'Customizable to specific requirements and applications',
  'Advanced belt materials with non-slip surface',
  'Siemens PLC controller with IP65 protection'
];

/*
Design : Platform Level Telescopic Covnveyor

Frequency : 50Hz

Material : Mild Steel

Capacity : 1200 Boxes / Hour ++

Maximum weight of material (Bags,Box, Crates) in Kg : 15

Material : Soap

Phase : 3 phase

Base (mm) : 4500

Booms : 2

Extension (mm) : 5000

Total Length (mm) : 9500

Voltage : 440 voltage

Client Problem :Labors Saved with saved obtained in loading of trucks

Labor Saved : 4
*/

const technicalFeatures = [
  { 
    label: "Extension Range",
    value: "5-40 meters telescopic reach"
  },
  {
    label: "Belt Type",
    value: "PVC, Nylon, or Rubber"
  },
  {
    label: "Drive System",
    value: "3 kW motorized pulley system"
  },
  {
    label: "Control System",
    value: "Siemens PLC with IP65 protection"
  }
];

const specifications = [
  {
    label: "Frequency",
    value: "50Hz"
  },
  {
    label: "Material",
    value: "Mild Steel"
  },
  {
    label: "Capacity",
    value: "1200 Boxes / Hour ++"
  },
  {
    label: "Phase",
    value: "3 phase"
  },
  {
    label: "Base",
    value: "4500mm"
  },
  {
    label: "Booms",
    value: "2"
  },
  {
    label: "Extension",
    value: "5000mm"
  },
  {
    label: "Total Length",
    value: "9500mm"
  },
  {
    label: "Voltage",
    value: "440 voltage"
  }
];

const whyChooseFeatures = [
  {
    icon: <Wrench className="text-primary" size={40} />,
    title: "Telescopic Design",
    description: "Variable length adjustment for maximum flexibility and reach"
  },
  {
    icon: <Dumbbell className="text-primary" size={40} />,
    title: "Heavy-duty Construction",
    description: "Built for industrial applications with robust materials"
  },
  {
    icon: <Zap className="text-primary" size={40} />,
    title: "Easy Installation",
    description: "Quick setup and maintenance for minimal downtime"
  },
  {
    icon: <Target className="text-primary" size={40} />,
    title: "Customizable",
    description: "Tailored to specific requirements and applications"
  }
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
    description: "Advanced telescopic conveyor systems for efficient distribution center operations with flexible reach capabilities.",
    features: ["Flexible Reach", "High-Speed Processing", "Space Optimization"]
  },
  {
    title: "Warehouses",
    icon: <Warehouse className="text-primary" size={48} />,
    description: "Telescopic warehouse solutions to optimize loading/unloading operations with variable length adjustment.",
    features: ["Variable Length", "Quick Setup", "Space Efficient"]
  },
  {
    title: "Factories",
    icon: <Factory className="text-primary" size={48} />,
    description: "Industrial telescopic systems designed for manufacturing environments with heavy-duty reliability.",
    features: ["Heavy-Duty Design", "Flexible Integration", "Quality Control"]
  },
  {
    title: "Ports",
    icon: <Anchor className="text-primary" size={48} />,
    description: "Specialized telescopic handling equipment for container movement and cargo processing operations.",
    features: ["Container Handling", "Extended Reach", "Marine Environment"]
  },
  {
    title: "Processing Plant",
    icon: <Cog className="text-primary" size={48} />,
    description: "Tailored telescopic solutions for processing plants with adjustable length for various applications.",
    features: ["Adjustable Length", "Quality Assurance", "Automated Systems"]
  },
  {
    title: "Food Industries",
    icon: <Utensils className="text-primary" size={48} />,
    description: "Hygienic telescopic conveyor systems for food processing with safety compliance and flexible reach.",
    features: ["Hygienic Design", "Food Safety", "Flexible Reach"]
  }
];

const additionalIndustriesData = [
  "Loading & Unloading Operations",
  "Truck Loading Systems",
  "Airport Baggage Handling",
  "Retail Distribution Centers",
  "Manufacturing Assembly Lines",
  "Cold Storage Facilities"
];
const ctaSection = {
  title: "Ready to Optimize Your Material Handling?",
  subtitle: "Get a custom quote for your conveyor requirements today.",
  primaryButton: "Request Quote",
  secondaryButton: "Schedule Consultation"
}

const applicationsData = [
  {
    title: "Loading & Unloading",
    icon: <Box size={48} />,
    description: "Extends into trucks and containers for efficient loading and unloading operations"
  },
  {
    title: "Factory Operations",
    icon: <Cog size={48} />,
    description: "Adjustable length for transporting goods across different workstation distances"
  },
  {
    title: "Airports",
    icon: <Plane size={48} />,
    description: "Handles luggage and cargo with variable reach for different aircraft configurations"
  },
  {
    title: "Farming & Food Processing",
    icon: <Wheat size={48} />,
    description: "Flexible reach for moving agricultural products and processed foods efficiently"
  },
  {
    title: "Recycling Centers",
    icon: <Recycle size={48} />,
    description: "Adjustable length for sorting and moving recyclable materials to different processing areas"
  }
];

const bottomSectionData = {
  title: "Smart Machines for Smarter Industries",
  description: "Telescopic conveyors are smart machines that make it easier to move goods in and out of trucks quickly and safely. They are designed to save time, reduce heavy manual labor, and improve workflow across various industries. Because of their flexibility and ease of use, these conveyors are used in many places — including warehouses, retail stores, and manufacturing units."
};

const faqData = [
  {
    question: "What is the typical lifespan of a telescopic conveyor?",
    answer: "Our telescopic conveyors are built for durability and typically last 15-20 years with proper maintenance. The robust construction and quality components ensure minimal wear and maximum longevity."
  },
  {
    question: "Can the conveyor be customized for specific requirements?",
    answer: "Yes, absolutely! We offer complete customization including extension length (5-40 meters), belt width, height adjustments, and specialized features like different belt materials and control systems to suit your specific application needs."
  },
  {
    question: "What maintenance is required?",
    answer: "Telescopic conveyors require minimal maintenance due to their robust design. Regular cleaning, periodic belt inspection, lubrication of telescopic mechanisms, and occasional system checks are typically sufficient."
  },
  {
    question: "Do you provide installation and training services?",
    answer: "Yes, we provide comprehensive installation services with our specialized engineering team. We also offer complete staff training to ensure optimal performance and safe operation of your telescopic conveyor system."
  },
  {
    question: "What is the warranty period?",
    answer: "We offer a comprehensive 2-year warranty on all telescopic conveyor systems, covering manufacturing defects and component failures. Extended warranty options are also available for additional peace of mind."
  }
];

const TelescopicConveyor = () => {
  const [activeTab, setActiveTab] = React.useState(0);

  return (
    <ProductLayout>
      <Helmet>
        <title>Telescopic Conveyor</title>
        <meta name="description" content="Telescopic conveyor has an extended boom which can be extended automatically at the touch of a button hence it utilizes less floor space." />
        <meta name="keywords" content="Telescopic Conveyor | Telescopic Conveyors" />
      </Helmet>
      <main className="pt-0 bg-background">
        <ProductHero
          title="Telescopic Conveyor"
          subtitle=""
          description="Our telescopic conveyors provide adjustable length capabilities, efficient loading/unloading operations, and space-saving designs perfect for warehouses, distribution centers, and logistics facilities with varying operational requirements. It is provided with options for loading from ground and platform as well."
          backgroundImage={telescopicConveyorBg}
          brochure="https://vivianconveyors.in/wp-content/uploads/2022/02/TELESCOPIC-CONVEYOR-CATALOGUE422-1.pdf"
        />

        {/* Video Gallery Section */}
        <section className="py-16 bg-bg2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-6">Product Videos</h2>
              <p className="text-xl text-foreground max-w-3xl mx-auto">
                Watch our telescopic conveyors in action across various industrial applications
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "https://vivianconveyors.in/wp-content/uploads/2025/11/Telescopic-Conveyor-Box-.mp4",
                "https://vivianconveyors.in/wp-content/uploads/2025/11/Telescopic-Conveyor-Box-Unloading.mp4",
                "https://vivianconveyors.in/wp-content/uploads/2025/11/Telescopic-Conveyor01.mp4",
                "https://vivianconveyors.in/wp-content/uploads/2025/11/Telescopic-conveyor.mp4",
                "https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Belt-Conveyor.mp4",
                "https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Conveyor-5.mp4",
                "https://vivianconveyors.in/wp-content/uploads/2026/10/Telescopic-Conveyor-Box-Loading-1.mp4",
                "https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Conveyor-Icecream-Crates.mp4",
                "https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-conveyor.mp4",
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

        <section>
          <CTASection 
          ctaSection={{
            title: "Ready to Optimize Your Material Handling?",
            subtitle: "Get a custom quote for your conveyor requirements today.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation",
            background:"bg-bg1"
          }}
          
          />
        </section>

        {/* Why Choose Section */}
        <section className="py-10 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProductFeaturesSection
              product="Telescopic Conveyor"
              heading="Why Choose Our Telescopic Conveyor?"
              description="Experience unmatched flexibility and efficiency with our advanced telescopic conveyor systems designed for modern industrial applications."
              features={whyChooseFeatures}
            />
            <NotableTechnicalFeatures
              title="Notable Technical Features"
              features={technicalFeatures}
            />
          </div>
        </section>

        <section>
          <CTASection
          background="bg-bg2"
          ctaSection={{
            title: "Ready to Optimize Your Material Handling?",
            subtitle: "Get a custom quote for your conveyor requirements today.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"  
          }}
          
          />
        </section>

        <ShowcaseSection
          title="Product Showcase"
          subtitle="Explore our comprehensive range of telescopic conveyor solutions"
          tabs={["Overview", "Advantages"]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        >
          {activeTab === 0 && (
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">What is a Telescopic Conveyor?</h3>
              <p className="text-foreground mb-4">
                Telescopic conveyors are advanced material handling systems with extendable length capability. They provide maximum flexibility for loading and unloading operations in various industrial settings.
              </p>
              <p className="text-foreground text-sm">
                They can extend from 5 to 40 meters, making them perfect for reaching into trucks, containers, and other hard-to-reach areas while maintaining efficient material flow.
              </p>
            </div>
          )}
          
          {activeTab === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Key Advantages</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Variable Length</b><br /><span className="text-foreground text-sm">Adjustable from 5-40 meters</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Space Efficient</b><br /><span className="text-foreground text-sm">Compact when retracted</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Reduced Labor</b><br /><span className="text-foreground text-sm">Minimizes manual handling</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Increased Reach</b><br /><span className="text-foreground text-sm">Access hard-to-reach areas</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Safety Enhancement</b><br /><span className="text-foreground text-sm">Reduces workplace injury risks</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Cost Effective</b><br /><span className="text-foreground text-sm">Lower operational costs</span></span></li>
                </ul>
              </div>
            </div>
          )}
        </ShowcaseSection>

        <section>
          <CTASection 
          background="bg-bg3"
          ctaSection={{
            title: "Ready to Optimize Your Material Handling?",
            subtitle: "Get a custom quote for your conveyor requirements today.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
          
          />
        </section>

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
          title="Applications"
          productName="Telescopic Conveyors"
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
        <section className="py-16 bg-bg2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Main SEO Content */}
            <div className="mb-16">
              <h2 className="text-4xl font-bold text-secondary mb-8 text-center">Telescopic Conveyor</h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-lg mb-6 text-secondary/90">
                  Vivian Conveyors is a telescopic conveyor manufacturer, supplier & exporter of best quality. 
                  We are a telescopic belt conveyor supplier company with excellent customer service. When loading and unloading trucks, 
                  an extendable conveyor makes a world of difference. This solution extends all the way from the permanent conveyor to the 
                  nose of the truck trailer, making the process of getting bags and boxes in and out faster, easier and safer.
                </p>
                <p className="mb-6 text-secondary/90">
                  Based on our expertise and extensive customization options, telescopic Conveyors is the best company to call for improved 
                  speed, efficiency, safety and ergonomics at the loading dock.
                </p>
              </div>
            </div>

            {/* Types of Telescopic Conveyors */}
            <div className="mb-16 bg-bg2 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-secondary mb-6">Types of Telescopic Conveyors</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-bg3 p-6 rounded-lg border border-bg3">
                  <h4 className="text-xl font-semibold text-secondary mb-3">Platform Level Telescopic Conveyor</h4>
                  <p className="text-secondary/75">Designed for elevated loading dock operations with platform-level access for efficient material handling.</p>
                </div>
                <div className="bg-bg3 p-6 rounded-lg border border-bg3">
                  <h4 className="text-xl font-semibold text-secondary mb-3">Ground Level Telescopic Conveyor</h4>
                  <p className="text-secondary/75">Ground-mounted systems for direct truck loading and unloading operations at ground level.</p>
                </div>
              </div>
            </div>

            {/* Application Section */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-secondary mb-6">Application</h3>
              <div className="bg-bg2 p-8 rounded-lg border border-bg3">
                <p className="text-secondary/90 mb-4">
                  Our telescopic conveyors are mainly used for flexible unloading and loading of trucks and trailers up to 40 feet length. 
                  The telescopic conveyors handle boxes, cases, containers and small pallets (up to 50 kg).
                </p>
                <p className="text-secondary/90 mb-4">
                  Telescopic conveyors' automatic feature helps with reducing labor and damage costs that most industries pay excessively. 
                  The telescopic conveyor is connected with a fixed and then a sliding section during production for telescoping action.
                </p>
                <p className="text-secondary/90">
                  The conveyor may go inside a truck or container since the length of the telescopic action can be regulated, allowing for 
                  secure loading and unloading of large and bulky products. These conveyors were ideal for use in large-scale storage facilities.
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="mb-16 bg-bg2 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-secondary mb-6">Features</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-secondary">Telescopic conveyors are manufactured in two / three extension booms as per requirement.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-secondary">Head lamps for visibility inside the truck, forward and reverse switch, and emergency stop switch for safety will be provided in front of panel for safety.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-secondary">Roller conveyor or feed table will be provided at the feed end for smooth loading of boxes or bags.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-secondary">Optional features such as inclination changing arrangement by hydraulic system and electronic counter will be provided on request at extra cost.</p>
                </div>
              </div>
            </div>

            {/* Advantages */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-secondary mb-6">Advantages</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  "The telescopic conveyors are dedicated to handle ≤ 50 kg loads",
                  "Can be easily moved from one place to another",
                  "Can save the space area",
                  "Improved work ergonomics",
                  "Faster loading and unloading",
                  "Safe and reliable operation"
                ].map((advantage, index) => (
                  <div key={index} className="bg-bg2 p-4 rounded-lg border border-bg3">
                    <div className="flex items-center space-x-3">
                      <Check className="text-primary flex-shrink-0" size={20} />
                      <p className="text-secondary/90">{advantage}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Business Benefits */}
            <div className="mb-16">
              <div className="bg-bg2 p-8 rounded-lg border border-bg3">
                <p className="text-secondary/90 mb-4">
                  Smart management is always looking for automation in every field of work process to reduce labour and increase efficiency. 
                  We provide solution to reduce manpower in loading / unloading and routine manufacturing processes.
                </p>
                <p className="text-secondary font-semibold mb-4">
                  Our clients reported an average payback period of 12 months on investment and then afterwards experience an increase 
                  in overall efficiency and profit every year.
                </p>
                <p className="text-secondary/90">
                  Workers can quickly and easily transport large or complex products into or out of a container/truck. Vivian Conveyors 
                  is a prominent telescopic conveyor manufacturer that can add a wide range of optional features to your Telescopic Conveyor, 
                  such as operator platforms, lifting assistance, and articulating conveyors.
                </p>
              </div>
            </div>

            {/* Why Choose Vivian */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-secondary mb-6">What is the significance of Vivian?</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="bg-bg2 p-6 rounded-lg border border-bg3">
                    <h4 className="text-lg font-semibold text-secondary mb-3">Compact and dependable design</h4>
                    <p className="text-secondary/75">Robust and slim construction for increased installation flexibility.</p>
                  </div>
                  <div className="bg-bg2 p-6 rounded-lg border border-bg3">
                    <h4 className="text-lg font-semibold text-secondary mb-3">Safety Compliance</h4>
                    <p className="text-secondary/75">Our options comply with all current safety rules and have built-in safety mechanisms.</p>
                  </div>
                  <div className="bg-bg2 p-6 rounded-lg border border-bg3">
                    <h4 className="text-lg font-semibold text-secondary mb-3">Easy maintenance</h4>
                    <p className="text-secondary/75">Subassemblies are easily accessible through a maintenance window, and customer assistance is available round the clock.</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="bg-bg2 p-6 rounded-lg border border-bg3">
                    <h4 className="text-lg font-semibold text-secondary mb-3">Reliable, high-end components</h4>
                    <p className="text-secondary/75">The entire system is only as strong as its weakest component; we only deal with top vendors.</p>
                  </div>
                  <div className="bg-bg2 p-6 rounded-lg border border-bg3">
                    <h4 className="text-lg font-semibold text-secondary mb-3">Competitive prices</h4>
                    <p className="text-secondary/75">Our telescopic conveyors are a top choice among alternative alternatives on the market because of the relationship between price and quality.</p>
                  </div>
                  <div className="bg-bg2 p-6 rounded-lg border border-bg3">
                    <h4 className="text-lg font-semibold text-secondary mb-3">Customized choices</h4>
                    <p className="text-secondary/75">Additional options can be added to our conventional machines to adapt warehouse characteristics and procedures appropriately.</p>
                  </div>
                </div>
              </div>  
            </div>

           
            {/* Detailed Information Sections */}
            <div className="space-y-16">
              {/* What is a Telescopic Conveyor */}
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">What is a Telescopic Conveyor?</h3>
                <div className="bg-background p-8 rounded-lg bg-bg2">
                  <p className="text-secondary mb-4">
                    A telescopic conveyor is an industrial equipment that consists of a platform that can be extended and retracted. 
                    It is used to move goods or materials from one place to another in a factory or warehouse.
                  </p>
                  <p className="text-secondary">
                    Telescopic conveyors are commonly used in factories and warehouses where there is a need to move materials from 
                    one point to another. They are also commonly used in the food and beverage industry, as well as the automotive industry. 
                    Telescopic conveyors are available in different sizes and capacities, and can be customized to suit the specific needs of the user.
                  </p>
                </div>
              </div>

              {/* How do Telescopic Conveyors Work */}
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">How do Telescopic Conveyors Work?</h3>
                <div className="bg-background p-8 rounded-lg bg-bg2">
                  <p className="text-secondary mb-4">
                    Telescopic conveyors are a type of mechanical handling equipment that can be used to move heavy or bulky materials 
                    from one location to another. They are often used in industrial and manufacturing settings, as well as in other commercial applications.
                  </p>
                  <p className="text-secondary mb-4">
                    Telescopic conveyors work by extending and retracting a series of tubes or arms, which can be adjusted to different lengths. 
                    This allows the conveyor to be easily positioned at different locations, as well as to extend or retract its reach as needed. 
                    The arms of the conveyor can also be rotated, which allows the device to be used in a variety of different ways.
                  </p>
                  <p className="text-secondary">
                    One advantage of telescopic conveyors is that they can be operated with very little effort on the part of the user. 
                    They are also relatively quiet when in operation, which makes them ideal for use in areas where noise levels need to be kept low. 
                    Additionally, telescopic conveyors are typically very durable and require little maintenance over their lifetime.
                  </p>
                </div>
              </div>
              
              <CTASection 
                ctaSection={ctaSection}
                background="bg-bg3"
              />
              {/* Benefits of Using a Telescopic Conveyor */}
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">The Benefits of Using a Telescopic Conveyor</h3>
                <div className="grid md:grid-cols-2 gap-8 bg-bg2">
                  <div className="bg-background p-6 rounded-lg border border-border bg-bg2">
                    <h4 className="text-lg font-semibold text-secondary mb-3">1. Increased Productivity</h4>
                    <p className="text-secondary">A telescopic conveyor can help increase productivity in your business by allowing you to move materials more quickly and efficiently.</p>
                  </div>
                  <div className="bg-background p-6 rounded-lg border border-border bg-bg2">
                    <h4 className="text-lg font-semibold text-secondary mb-3">2. Flexibility</h4>
                    <p className="text-secondary">A telescopic conveyor is very versatile and can be used in a variety of applications. It can be easily configured to meet the specific needs of your business.</p>
                  </div>
                  <div className="bg-background p-6 rounded-lg border border-border bg-bg2">
                    <h4 className="text-lg font-semibold text-secondary mb-3">3. Cost-Effective</h4>
                    <p className="text-secondary">A telescopic conveyor is a cost-effective solution for many businesses. It provides significant savings in terms of time and labor costs.</p>
                  </div>
                  <div className="bg-background p-6 rounded-lg border border-border bg-bg2">
                    <h4 className="text-lg font-semibold text-secondary mb-3">4. Safety</h4>
                    <p className="text-secondary">A telescopic conveyor can help improve safety in your workplace by reducing the need for manual handling of materials.</p>
                  </div>
                </div>
              </div>

              {/* Types of Telescopic Conveyors Detailed */}
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">Types of Telescopic Conveyors</h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-background p-6 rounded-lg border border-border bg-bg2">
                    <h4 className="text-lg font-semibold text-secondary mb-3">1. Gravity Telescopic Conveyor</h4>
                    <p className="text-secondary">A gravity telescopic conveyor uses the force of gravity to move goods from one point to another. These conveyors are typically used in warehouses and factories.</p>
                  </div>
                  <div className="bg-background p-6 rounded-lg border border-border bg-bg2">
                    <h4 className="text-lg font-semibold text-secondary mb-3">2. Powered Telescopic Conveyor</h4>
                    <p className="text-secondary">A powered telescopic conveyor uses an electric motor to power its movement. These conveyors are commonly used in airports and other places.</p>
                  </div>
                  <div className="bg-background p-6 rounded-lg border border-border bg-bg2">
                    <h4 className="text-lg font-semibold text-secondary mb-3">3. Flexible Telescopic Conveyor</h4>
                    <p className="text-secondary">A flexible telescopic conveyor is able to change its shape in order to accommodate different loads. These conveyors are often used in manufacturing facilities.</p>
                  </div>
                  <div className="bg-background p-6 rounded-lg border border-border bg-bg2">
                    <h4 className="text-lg font-semibold text-secondary mb-3">4. Portable Telescopic Conveyor</h4>
                    <p className="text-secondary">A portable telescopic conveyor can be easily moved from one location to another. These conveyors are often used in construction sites.</p>
                  </div>
                </div>
              </div>

              {/* How to Choose the Right Telescopic Conveyor */}
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6 bg-bg2">How to Choose the Right Telescopic Conveyor</h3>
                <div className="bg-background p-8 rounded-lg border border-border bg-bg2">
                  <p className="text-secondary mb-4">
                    When choosing a telescopic conveyor, there are several factors to consider in order to find the right model for your specific needs. 
                    First, you need to determine the capacity of the conveyor in terms of weight and volume. The capacity will be determined by the 
                    size and type of materials you need to transport.
                  </p>
                  <p className="text-secondary mb-4">
                    Next, you need to consider the length of the conveyor. The length will be determined by the distance between the loading and 
                    unloading points. Finally, you need to choose a conveyor that is durable and can withstand the rigors of your particular industry.
                  </p>
                  <p className="text-secondary">
                    The durability of the conveyor will be determined by the type of materials it is made from and how it is constructed.
                  </p>
                </div>
              </div>

              {/* Conclusion */}
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">Conclusion</h3>
                <div className="bg-background p-8 rounded-lg border border-border bg-bg2">
                  <p className="text-secondary">
                    Telescopic conveyors offer a number of benefits to industries, from improved safety and efficiency to cost savings. 
                    Telescoping technology is incredibly versatile and can be adapted for use in virtually any application. Whether you're 
                    looking for an efficient way to move products around your warehouse or need a simple solution for loading and unloading trucks, 
                    telescoping conveyors provide the perfect solution. Investing in quality equipment and materials will pay off as you experience 
                    increased productivity with less effort and time invested.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* FAQ Section */}
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Common questions about our telescopic conveyor systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready to Optimize Your Material Handling?",
            subtitle: "Get a custom quote for your telescopic conveyor requirements today.",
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

export default TelescopicConveyor;
