import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import truckLoaderBg from "@/assets/truck loader.webp";
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes, Lightbulb, Move, Timer } from 'lucide-react';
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
import VideoGallery from '../../components/VideoGallery';
import CTASection from '../../components/CtaSection';

// Data for Truck Loader
const features = [
  'Slider bed design instead of idlers for smooth conveyance',
  'Power switch installed in front for easy flow control',
  'Side rails provided to avoid material spillage',
  'Headlamps provided for working in dark conditions',
  'Portable unit that can be handled by single person',
  'Hydraulic inclination system for height adjustment'
];

const technicalFeatures = [
  {
    label: "Design Type",
    value: "Slider bed for smooth conveyance"
  },
  {
    label: "Control System",
    value: "Front-mounted power switch"
  },
  {
    label: "Price (Ex-Work Pune)",
    value: "Starting from INR 3,99,000/-"
  },
  {
    label: "Safety Features",
    value: "Side rails and headlamps"
  },
  {
    label: "Mobility",
    value: "Portable, single-person operation"
  }
];

/*
Design : Ground Level Mobile Truck Loader Conveyor

Type : Multi V Rubber Conveyor Belt

Frequency : 50HZ

Material used to build : Mild Steel

Capacity : 1200 Bags / Hour ++

Maxweight of material in Kg : 50 Kg

Material moved : Polymer Granules

Phase : 3

Truck side boom length in Meters : 3.5 Meter

Outside truck boom length in Meters : 2.5 meter

Movement System : Hydraulic for truck side boom up and down movement 1.8 meter to 3.5 meter

Total Length (meter) : 6 meter

Voltage : 440

description : Polymer Granule Bags

Client ProblemClient  : Time and Labour Saved with speed obtained in loading of trucks

Labour Saved: 6

 

 
*/

const specifications = [
  {
    label: "Design",
    value: "Ground Level Hydraulic Truck Loader"
  },
  {
    label: "Type",
    value: "Multi V Rubber Conveyor Belt"
  },
  {
    label: "Frequency",
    value: "50HZ"
  },
  {
    label: "Material used to build",
    value: "Mild Steel"
  },
  {
    label: "Capacity",
    value: "1200 Bags / Hour ++"
  },
  {
    label: "Maxweight of material in Kg",
    value: "50 Kg"
  },
  {
    label: "Material moved",
    value: "Polymer Granules"
  },
  {
    label: "Phase",
    value: "3 Phase"
  },
  {
    label: "Truck side boom length in Meters",
    value: "3.5 Meter"
  },
  {
    label: "Outside truck boom length in Meters",
    value: "2.5 meter"
  },
  {
    label: "Movement System",
    value: "Hydraulic for truck side boom up and down movement"
  },
  {
    label: "Total Length (meter)",
    value: "6 meter"
  },
  {
    label: "Voltage",
    value: "440"
  },
  {
    label: "Labour Saved",
    value: "6"
  },
  {
    label: "Price (Ex-Work Pune)",
    value: "Starting from INR 3,99,000/-"
  }
];

const whyChooseFeatures = [
  {
    icon: <Move className="text-primary" size={40} />,
    title: "Easy Movability",
    description: "Portable unit that can be easily moved and handled by a single person"
  },
  {
    icon: <Settings className="text-primary" size={40} />,
    title: "Slider Bed Design",
    description: "Smooth and effective conveyance with slider bed instead of idlers"
  },
  {
    icon: <Timer className="text-primary" size={40} />,
    title: "Time Saving",
    description: "40% faster loading/unloading compared to manual processes"
  },
  {
    icon: <Lightbulb className="text-primary" size={40} />,
    title: "Dark Operation",
    description: "Equipped with headlamps for easy operation in dark conditions"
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
    title: "Sugar Industries",
    icon: <Package className="text-primary" size={48} />,
    description: "Specialized truck loaders for sugar industry applications with efficient material handling capabilities.",
    features: ["Heavy Load Handling", "Dust Protection", "Bulk Material Support"]
  },
  {
    title: "Warehouses",
    icon: <Warehouse className="text-primary" size={48} />,
    description: "Warehouse truck loading solutions for efficient goods movement and storage operations.",
    features: ["Quick Loading", "Space Optimization", "Inventory Management"]
  },
  {
    title: "Flour Mills",
    icon: <Wheat className="text-primary" size={48} />,
    description: "Truck loaders designed for flour mills with specialized handling for grain and flour products.",
    features: ["Grain Handling", "Dust Control", "Food Safety"]
  },
  {
    title: "Beverage Industries",
    icon: <Utensils className="text-primary" size={48} />,
    description: "Truck loading systems for beverage industries handling bottles, crates, and liquid containers.",
    features: ["Bottle Handling", "Crate Support", "Liquid Safety"]
  },
  {
    title: "Logistics",
    icon: <Truck className="text-primary" size={48} />,
    description: "Logistics truck loaders for efficient transportation and distribution operations.",
    features: ["Fast Loading", "Multi-Material", "Time Efficiency"]
  },
  {
    title: "Bottling Factories",
    icon: <Factory className="text-primary" size={48} />,
    description: "Specialized truck loaders for bottling factories with precise bottle and container handling.",
    features: ["Bottle Protection", "High Speed", "Quality Control"]
  }
];

const additionalIndustriesData = [
  "Distilleries & Breweries",
  "Food Processing Plants",
  "Pharmaceutical Industries",
  "Chemical Industries",
  "Textile Manufacturing",
  "Automotive Parts Distribution"
];

const applicationsData = [
  {
    title: "Boxes & Cartons",
    icon: <Box size={48} />,
    description: "Efficient loading and unloading of boxes and cartons up to 50kg weight capacity"
  },
  {
    title: "Bags & Sacks",
    icon: <Package size={48} />,
    description: "Specialized handling of bags and sacks with side rails to prevent spillage"
  },
  {
    title: "Bottles & Containers",
    icon: <Utensils size={48} />,
    description: "Gentle handling of bottles and containers with smooth slider bed design"
  },
  {
    title: "Truck Loading",
    icon: <Truck size={48} />,
    description: "Efficient truck loading and unloading for vehicles up to 28 feet length"
  },
  {
    title: "Height Adjustment",
    icon: <Settings size={48} />,
    description: "Hydraulic height adjustment from 2000mm to 3200mm discharge height"
  }
];

const bottomSectionData = {
  title: "Smart Machines for Smarter Industries",
  description: "Vivian truck loaders are mainly used for flexible unloading and loading of trucks up to 28 feet length (weight up to 50 kg). These units are widely used in sugar industries, warehouses, flour mills, beverage industries, logistics etc. Beyond 28 feet length we suggest to go for Vivian telescopic belt conveyors. Vivian Conveyors truck loaders can alter height as needed to load and unload goods to and from vehicles."
};

const faqData = [
  {
    question: "What is the maximum truck length that can be handled?",
    answer: "Our truck loaders can efficiently handle trucks up to 28 feet in length with a weight capacity of up to 50kg per item. For trucks beyond 28 feet, we recommend our telescopic belt conveyors."
  },
  {
    question: "How much time can be saved compared to manual loading?",
    answer: "Our truck loaders can reduce loading/unloading time by 40% compared to manual processes, requiring only 2-3 laborers instead of a full manual team."
  },
  {
    question: "Can the height be adjusted during operation?",
    answer: "Yes, our truck loaders feature hydraulic inclination systems that allow height adjustment from 2000mm to 3200mm discharge height, making them suitable for various truck sizes and loading requirements."
  },
  {
    question: "What safety features are included?",
    answer: "Our truck loaders include side rails to prevent material spillage, headlamps for operation in dark conditions, and a front-mounted power switch for easy flow control during loading operations."
  },
  {
    question: "Is it truly portable and easy to move?",
    answer: "Yes, our truck loaders are designed as portable units that can be easily handled and moved by a single person, making them highly flexible for different loading locations."
  }
];

const TruckLoader = () => {
  const [activeTab, setActiveTab] = React.useState(0);

  return (
    <ProductLayout>
      <Helmet>
        <title>Truck Loader & Unloader Conveyor | Vivian Conveyors</title>
        <meta name="description" content="Truck loader conveyor has the capacity for adjusting the height as per requirement for loading and unloading material to and from trucks." />
        <meta name="keywords" content="truck loader conveyor, truck unloader conveyor, truck loading conveyor, truck unloading conveyor, loading conveyor" />
      </Helmet>
      <main className="pt-0 bg-background">
        <ProductHero
          title="Truck Loader"
          subtitle="Conveyor Systems"
          description="Efficient truck loading conveyor solutions for rapid material handling. Our truck loaders provide fast, safe loading operations with adjustable height, robust construction, and reliable performance for logistics, warehouses, and distribution centers requiring quick turnaround times."
          backgroundImage={truckLoaderBg}
        />
        
        <VideoGallery
          videos={[
            "https://vivianconveyors.in/wp-content/uploads/2025/04/Truck-Loading-Conveyor.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/04/Truck-Loader.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/04/Vivian-Conveyors-Truck-Loading-Conveyor.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/04/truck-loader-1.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2026/10/Oil-Tin-Loading-Truck-Loading-1.mp4",
            'https://vivianconveyors.in/wp-content/uploads/2026/10/Vivian-paper-bundle-truck-loading-conveyor-360P-1.mp4',
            
            
          ]}
          title="Product Videos"
          subtitle="Watch our truck loaders and unloaders in action for efficient material handling operations"
          altPrefix="Truck Loader Video"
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
        
        {/* Why Choose Section */}
        <section className="py-10 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProductFeaturesSection
              product="Truck Loader"
              heading="Why Choose Our Truck Loader?"
              description="This conveyor is primarily used to decrease labour and save time. Easy movability, a slider bed design, and no maintenance are some of the benefits of this conveyor."
              features={whyChooseFeatures}
            />
            <NotableTechnicalFeatures
              title="Notable Technical Features"
              features={technicalFeatures}
            />
          </div>
        </section>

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
          subtitle="Explore our comprehensive range of truck loader solutions"
          tabs={["Overview", "Advantages", "Applications"]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        >
          {activeTab === 0 && (
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">What is a Truck Loader?</h3>
              <p className="text-foreground mb-4">
                Truck loaders are specialized mobile conveyor units designed for efficient loading and unloading of trucks and containers. They feature hydraulic height adjustment and can handle various materials including boxes, bags, cartons, and bottles.
              </p>
              <p className="text-foreground text-sm">
                Perfect for warehouses, bottling factories, distilleries, and other locations where quick and efficient material handling is essential.
              </p>
            </div>
          )}
          {activeTab === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Key Advantages</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Smooth Operation</b><br /><span className="text-foreground text-sm">Smooth loading and unloading of trucks and containers</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Labor Efficient</b><br /><span className="text-foreground text-sm">Truck can be loaded with only 2-3 laborers</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Time Saving</b><br /><span className="text-foreground text-sm">40% less time compared to manual process</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Height Adjustable</b><br /><span className="text-foreground text-sm">Front boom adjustable for stacking</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Versatile</b><br /><span className="text-foreground text-sm">Handles boxes, bags, cartons, bottles</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Portable</b><br /><span className="text-foreground text-sm">Single person can handle the unit</span></span></li>
                </ul>
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">Application Range</h3>
              <p className="text-foreground mb-6">
                Vivian truck loaders are mainly used for flexible unloading and loading of trucks up to 28 feet length (weight up to 50 kg). These units are widely used in sugar industries, warehouses, flour mills, beverage industries, logistics etc.
              </p>
              <p className="text-foreground text-sm">
                Beyond 28 feet length we suggest to go for Vivian telescopic belt conveyors. Our truck loaders can alter height as needed to load and unload goods to and from vehicles.
              </p>
            </div>
          )}
        </ShowcaseSection>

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
          productName="Truck Loaders"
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
         <section className="py-16 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  Truck Loaders and Unloaders: Efficient Material Handling Solutions
                </h2>
                <div className="prose prose-lg text-foreground space-y-4">
                  <p>
                    Our truck loader-unloader mobile conveyor units are engineered to revolutionize material handling 
                    operations in warehouses, bottling factories, distilleries, and logistics facilities. These portable 
                    systems significantly reduce labor requirements while increasing operational efficiency.
                  </p>
                  <p>
                    Designed for versatility, our truck loaders handle various materials including boxes, cartons, bags, 
                    and bottles with trucks up to 28 feet in length. The innovative slider bed design eliminates the need 
                    for idlers, ensuring smooth and effective material conveyance with minimal maintenance requirements.
                  </p>
                  <p>
                    The hydraulic inclination system allows for precise height adjustments from 2000mm to 3200mm, 
                    accommodating different truck bed heights and loading requirements. This flexibility, combined with 
                    the portable design, makes our truck loaders ideal for dynamic warehouse environments.
                  </p>
                  <p>
                    Safety and efficiency are paramount in our design. Each unit features side rails to prevent material 
                    spillage, headlamps for operation in low-light conditions, and a front-mounted power switch for easy 
                    flow control. The result is 40% faster loading/unloading compared to manual processes.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground mb-4">Key Benefits & Features</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Mobile Flexibility</h4>
                      <p className="text-foreground text-sm">Portable units easily positioned by single person for optimal operations</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Hydraulic Height Adjustment</h4>
                      <p className="text-foreground text-sm">Precise height control from 2000-3200mm for various truck bed heights</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Reduced Labor Requirements</h4>
                      <p className="text-foreground text-sm">Only 2-3 workers needed for complete truck loading/unloading operations</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">40% Time Savings</h4>
                      <p className="text-foreground text-sm">Significantly faster loading/unloading compared to manual processes</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Safety Features</h4>
                      <p className="text-foreground text-sm">Side rails, headlamps, and power switch for safe operation</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground">Slider Bed Design</h4>
                      <p className="text-foreground text-sm">Smooth conveyance without idlers, reducing maintenance needs</p>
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
          subtitle="Common questions about our truck loader systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready to Optimize Your Material Handling?",
            subtitle: "Get a custom quote for your truck loader requirements today.",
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

export default TruckLoader;
