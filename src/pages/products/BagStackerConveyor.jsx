import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes, Lightbulb, Move, Timer, Layers, DollarSign, TrendingUp, Maximize, Grip } from 'lucide-react';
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
import bagStackerBg from "@/assets/Bags stacker Conveyors.png";
import VideoPreview from '../../components/VideoPreview';


// Data for Bag Stacker Conveyor
const features = [
  'Hydraulic cylinders for lifting and height adjustment',
  'Total structure mounted on chassis for proper balance',
  'Chevron belt provided for proper gripping instead of flat belt',
  'Square tube structure for strength and durability',
  'No chains, sprockets or couplings for time-saving operation',
  'Manual or motor-controlled winch for height adjustment'
];

const technicalFeatures = [
  {
    label: "Lifting System",
    value: "Hydraulic cylinders for height adjustment"
  },
  {
    label: "Structure Design",
    value: "Square tube for strength & durability"
  },
  {
    label: "Belt Type",
    value: "Chevron belt for proper gripping"
  },
  {
    label: "Control System",
    value: "Manual or motor-controlled winch"
  }
];

/* 
Design : Bag stacker

Heigth Adjustment : Hydraulic

Stacking Height : 15 Feet

Type Belt : Chevron Rubber belt

Belt Width : 650 mm

Frequency : 50Hz

Material used to build : Mild Steel

Capacity : 1000 Bags / Hour

Max weight of material in Kg : Each bag 50 Kg

Material moved : Animal Feed bags

Phase : 3

Boom Length : 8 Mtr

Movement System : Mobile mounted on wheels

Voltage : 440

Labour Saved : 4
*/

const specifications = [
  {
    label: "Design",
    value: "Heavy-duty angle frame on chassis"
  },
  {
    label: "Height Adjustment",
    value: "Hydraulic cylinders with winch"
  },
  {
    label: "Stacking Height",
    value: "15 Feet"
  },
  {
    label: "Belt Width",
    value: "650 mm"
  },
  {
    label: "Frequency",
    value: "50Hz"
  },
  {
    label: "Material used to build",
    value: "Mild Steel"
  },
  {
    label: "Capacity",
    value: "1000 Bags / Hour"
  }
];

const whyChooseFeatures = [
  {
    icon: <DollarSign className="text-primary" size={40} />,
    title: "Lower Labor Costs",
    description: "Significantly reduces staff requirements and operational expenses"
  },
  {
    icon: <Layers className="text-primary" size={40} />,
    title: "Advanced Stacking",
    description: "Allows advanced stacking and retreat setup for optimal storage"
  },
  {
    icon: <TrendingUp className="text-primary" size={40} />,
    title: "Cost Effective",
    description: "Lowest average cost per tonne for any stacking approach"
  },
  {
    icon: <Maximize className="text-primary" size={40} />,
    title: "Space Saving",
    description: "Maximizes storage space with efficient vertical stacking"
  }
];

const processSteps = [
  {
    title: "Assessment",
    subtitle: "Site & Requirement Analysis",
    icon: <Clipboard className="text-primary" size={48} />,
    description: "We analyze your warehouse layout, bag types, and stacking requirements to design the optimal bag stacker solution.",
    activities: [
      "Warehouse Assessment",
      "Bag Type Analysis",
      "Height Requirements",
      "Custom Design Planning"
    ]
  },
  {
    title: "Manufacturing",
    subtitle: "Precision Engineering",
    icon: <Cog className="text-primary" size={48} />,
    description: "Our expert team manufactures your bag stacker with heavy-duty materials, hydraulic systems, and quality components.",
    activities: [
      "Heavy-duty Construction",
      "Hydraulic System Setup",
      "Quality Testing",
      "Performance Validation"
    ]
  },
  {
    title: "Installation",
    subtitle: "Setup & Training",
    icon: <Wrench className="text-primary" size={48} />,
    description: "Professional installation with complete system commissioning, operator training, and ongoing support services.",
    activities: [
      "Professional Setup",
      "System Commissioning",
      "Operator Training",
      "Maintenance Support"
    ]
  }
];

const industriesData = [
  {
    title: "Grain Industries",
    icon: <Wheat className="text-primary" size={48} />,
    description: "Specialized bag stackers for grain storage and handling in agricultural facilities.",
    features: ["Grain Bag Handling", "Bulk Storage", "Moisture Protection"]
  },
  {
    title: "Sugar Industries",
    icon: <Package className="text-primary" size={48} />,
    description: "Efficient sugar bag stacking solutions for refineries and processing plants.",
    features: ["Sugar Bag Stacking", "Clean Environment", "High Capacity"]
  },
  {
    title: "Warehouses",
    icon: <Warehouse className="text-primary" size={48} />,
    description: "Warehouse bag stacking systems for optimal storage and inventory management.",
    features: ["Storage Optimization", "Inventory Control", "Space Efficiency"]
  },
  {
    title: "Food Processing",
    icon: <Utensils className="text-primary" size={48} />,
    description: "Food-grade bag stackers for cereal, flour, and other food product handling.",
    features: ["Food Safety", "Hygienic Design", "Quality Control"]
  },
  {
    title: "Logistics Centers",
    icon: <Truck className="text-primary" size={48} />,
    description: "Bag stacking solutions for logistics and distribution centers.",
    features: ["Fast Processing", "Load Management", "Transport Ready"]
  },
  {
    title: "Manufacturing",
    icon: <Factory className="text-primary" size={48} />,
    description: "Industrial bag stackers for manufacturing facilities and production plants.",
    features: ["Production Support", "Material Handling", "Process Integration"]
  }
];

const additionalIndustriesData = [
  "Rice Mills & Processing",
  "Fertilizer Industries",
  "Chemical Processing",
  "Animal Feed Production",
  "Cement & Construction",
  "Export & Import Facilities"
];

const applicationsData = [
  {
    title: "Bag Loading",
    icon: <Box size={48} />,
    description: "Efficient loading of bags into godowns or vehicles for transportation"
  },
  {
    title: "Warehouse Stacking",
    icon: <Warehouse size={48} />,
    description: "Stack bags at various heights from floor to ceiling in warehouses"
  },
  {
    title: "Truck Unloading",
    icon: <Truck size={48} />,
    description: "Unload bags from trucks and transport to stacking positions"
  },
  {
    title: "Height Adjustment",
    icon: <Settings size={48} />,
    description: "Adjustable height system for different stacking requirements"
  },
  {
    title: "Material Transport",
    icon: <Move size={48} />,
    description: "Transport bags from ground level to elevated stacking positions"
  }
];

const bottomSectionData = {
  title: "Efficient Bag Handling Solutions",
  description: "Stacker for Bags Conveyors can be used to stack bags at various heights, from the floor to the ceiling. The operators will unload the bags from the trucks and set them on the conveyor, transporting them to the top of the bag stacking position. These conveyors are mainly used in warehouse stockpiling and provide the most economical and adaptable means of transporting and stacking bags."
};

const faqData = [
  {
    question: "What types of bags can be handled by the stacker?",
    answer: "Our bag stacker conveyors can handle cereals, sugar, grain, and various other types of bags. The chevron belt design ensures proper gripping for different bag materials and sizes."
  },
  {
    question: "How much labor cost can be saved?",
    answer: "The bag stacker significantly reduces staff requirements, leading to substantial labor cost savings. It provides the lowest average cost per tonne for any stacking approach."
  },
  {
    question: "Can the height be adjusted during operation?",
    answer: "Yes, the bag stacker features hydraulic cylinders and a winch system that allows height adjustment. You can control the winch manually or with the help of a motor based on your requirements."
  },
  {
    question: "What makes this system more durable?",
    answer: "The square tube structure provides strength and durability. Additionally, having no chains, sprockets, or couplings means less maintenance and more reliable operation over time."
  },
  {
    question: "Is the system mobile and easy to relocate?",
    answer: "Yes, the total structure is mounted on a chassis with tires, making it easy to move and relocate as needed within your facility or between different locations."
  }
];

const BagStackerConveyor = () => {
  const [activeTab, setActiveTab] = React.useState(0);

  return (
    <ProductLayout>
      <Helmet>
        <title>Bag Stacker - VIVIAN CONVEYORS INDIA</title>
        <meta name="description" content="Bag Stacker having no chains and no sprocket mean it saves time while lifting. Bag Stacker Conveyors are suitable for stacking bags." />
        <meta name="keywords" content="Bag Stacker | Bag Stacker Conveyor | Bag Conveyor | Bag Loader" />
      </Helmet>
      <main className="pt-0 bg-background">
        <ProductHero
          title="Bag Stacker"
          subtitle="Conveyor"
          description="We design and build bag stackers for loading bags into godowns or vehicles for any further transportation. Cereals, sugar, grain, and sugar bags are all handled with a stacker. It saves time and money by reducing staff."
          backgroundImage={bagStackerBg}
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
                       "https://vivianconveyors.in/wp-content/uploads/2025/11/Bag-Stacker-Conveyor.mp4",
                         "https://vivianconveyors.in/wp-content/uploads/2025/11/Bag-Stacker-004.mp4",
                        "https://vivianconveyors.in/wp-content/uploads/2025/11/Bag-Stacker-001.mp4",
                        "https://vivianconveyors.in/wp-content/uploads/2025/11/Box-Stacker-Conveyor.mp4",
                       "https://vivianconveyors.in/wp-content/uploads/2025/05/WhatsApp-Video-2025-05-28-at-20.20.21.mp4",
                       "https://vivianconveyors.in/wp-content/uploads/2025/06/WhatsApp-Video-2025-06-09-at-11.06.54.mp4",
                       "https://vivianconveyors.in/wp-content/uploads/2025/06/WhatsApp-Video-2025-06-09-at-11.14.19.mp4",
                       "https://vivianconveyors.in/wp-content/uploads/2025/06/WhatsApp-Video-2025-06-09-at-11.14.03.mp4",
                       "https://vivianconveyors.in/wp-content/uploads/2026/10/Vivian-box-stacker-video-1.mp4"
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
              product="Bag Stacker Conveyor"
              heading="Why Choose Our Bag Stacker Conveyor?"
              description="Engineered for efficiency, built for reliability. Our bag stacker conveyors deliver unmatched performance in vertical material handling applications."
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
          subtitle="Explore our comprehensive bag stacker conveyor solutions"
          tabs={["Overview", "Features", "Advantages"]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        >
          {activeTab === 0 && (
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">What is a Bag Stacker Conveyor?</h3>
              <p className="text-foreground mb-4">
                A bag stacker conveyor is a specialized material handling system designed for loading bags into godowns or vehicles. The equipment consists of a heavy-duty angle frame installed on a chassis with tires, featuring hydraulic cylinders for height adjustment.
              </p>
              <p className="text-foreground text-sm">
                Perfect for handling cereals, sugar, grain, and other bagged materials with maximum efficiency and minimum labor requirements.
              </p>
            </div>
          )}
          {activeTab === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Key Features</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Hydraulic System</b><br /><span className="text-foreground text-sm">Hydraulic cylinders for lifting and height adjustment</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Chassis Mounted</b><br /><span className="text-foreground text-sm">Total structure mounted on chassis for balance</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Chevron Belt</b><br /><span className="text-foreground text-sm">Proper gripping instead of flat belt</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Square Tube Structure</b><br /><span className="text-foreground text-sm">Strength and durability</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>No Chains/Sprockets</b><br /><span className="text-foreground text-sm">Saves time while lifting</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Winch Control</b><br /><span className="text-foreground text-sm">Manual or motor-controlled</span></span></li>
                </ul>
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Advantages</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Lower Labor Expenses</b><br /><span className="text-foreground text-sm">Reduces staff requirements significantly</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Advanced Stacking</b><br /><span className="text-foreground text-sm">Allows advanced stacking and retreat setup</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Cost Effective</b><br /><span className="text-foreground text-sm">Lowest average cost per tonne</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Economical Transport</b><br /><span className="text-foreground text-sm">Most economical means of transporting</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Space Saving</b><br /><span className="text-foreground text-sm">Maximizes storage efficiency</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Adaptable</b><br /><span className="text-foreground text-sm">Most adaptable stacking solution</span></span></li>
                </ul>
              </div>
            </div>
          )}
        </ShowcaseSection>

        {/* How We Work Process Section */}
        <ProcessSection
          title="How We Work"
          subtitle="Our comprehensive approach ensures you get the perfect bag stacker conveyor solution tailored to your specific requirements."
          steps={processSteps}
          background="darker"
        />

        {/* Industries We Serve Section */}
        <IndustriesSection
          title="Industries We Serve"
          subtitle="Providing efficient bag stacking solutions across diverse industries with specialized requirements and applications."
          industries={industriesData}
          additionalIndustries={additionalIndustriesData}
          background="dark"
        />

        {/* Applications Section */}
        <ApplicationsSection
          title="Applications of"
          productName="Bag Stacker Conveyors"
          subtitle="Versatile bag handling solutions for various industrial applications"
          applications={applicationsData}
          bottomSection={bottomSectionData}
          background="darker"
        />

           {/* SEO Content Section */}
           <section className="py-16 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Product Description */}
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">About Bag Stacker Conveyors</h2>
                <div className="prose prose-lg text-foreground space-y-4">
                  <p>
                    We design and build bag stackers for loading bags into godowns or vehicles for any further transportation. 
                    Cereals, sugar, grain, and sugar bags are all handled with a stacker. It saves time and money by reducing staff.
                  </p>
                  <p>
                    The equipment is made up of a frame made of heavy-duty angle that is installed on a chassis with tires. 
                    A winch is provided to alter the height at which you must place the bags. You can control the winch manually 
                    or with the help of a motor. Stackers could be used to unload and load bags from trucks.
                  </p>
                </div>
              </div>

              {/* Applications */}
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Applications</h2>
                <div className="prose prose-lg text-foreground space-y-4">
                  <p>
                    <strong>Stacker for Bags Conveyors</strong> can be used to stack bags at various heights, from the floor to the ceiling. 
                    The operators will unload the bags from the trucks and set them on the conveyor, transporting them to the top of 
                    the bag stacking position.
                  </p>
                  <p>
                    These conveyors are mainly used in <strong>warehouse stockpiling</strong> operations where efficient vertical 
                    material handling is crucial for maximizing storage space and operational efficiency.
                  </p>
                </div>
              </div>
            </div>

            {/* Advantages Section */}
            <div className="mt-16">
              <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Advantages of Bag Stacker Conveyor</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: "Lowers Labor Expenses",
                    description: "Significantly reduces manual labor requirements for bag stacking operations"
                  },
                  {
                    title: "Advanced Stacking Setup",
                    description: "Allows advanced stacking and retreat setup for optimal warehouse organization"
                  },
                  {
                    title: "Cost-Effective Solution",
                    description: "Any stacking approach has the lowest average cost per tonne handled"
                  },
                  {
                    title: "Economical Transportation",
                    description: "The most economical and adaptable means of transporting and stacking materials"
                  },
                  {
                    title: "Space Saving",
                    description: "Maximizes vertical storage space utilization in warehouses and storage facilities"
                  },
                  {
                    title: "Increased Efficiency",
                    description: "Streamlines material handling processes and improves overall operational efficiency"
                  }
                ].map((advantage, index) => (
                  <div key={index} className="bg-card p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg font-semibold text-foreground mb-3">{advantage.title}</h3>
                    <p className="text-foreground">{advantage.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Features Section */}
            <div className="mt-16">
              <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Key Features of Bag Stacker Conveyor</h2>
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  {
                    title: "Hydraulic Cylinders",
                    description: "Hydraulic cylinders play a vital role to lift the conveyor and for height adjustment, providing precise control and reliable operation."
                  },
                  {
                    title: "Chassis Mounted Structure",
                    description: "Total structure is mounted on chassis for proper balance and mobility, ensuring stable operation during material handling."
                  },
                  {
                    title: "Chevron Belt Design",
                    description: "Instead of flat belt, chevron belt is provided for proper gripping of bags, preventing slippage during transportation."
                  },
                  {
                    title: "Square Tube Construction",
                    description: "Square tube structure gives it strength and more durability, ensuring long-lasting performance in industrial environments."
                  },
                  {
                    title: "Simplified Mechanism",
                    description: "Having no chains, no sprocket and no couplings means it saves time while lifting and reduces maintenance requirements."
                  },
                  {
                    title: "Mobile Design",
                    description: "Mounted on wheels for easy positioning and relocation within warehouse facilities as operational needs change."
                  }
                ].map((feature, index) => (
                  <div key={index} className="bg-card p-6 rounded-lg shadow-sm border-l-4 border-primary">
                    <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                    <p className="text-foreground leading-relaxed">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Common questions about our bag stacker conveyor systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready to Optimize Your Bag Handling Process?",
            subtitle: "Get a custom quote for your bag stacker conveyor requirements today.",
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

export default BagStackerConveyor;
