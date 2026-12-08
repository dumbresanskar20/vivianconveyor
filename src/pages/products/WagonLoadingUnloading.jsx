import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import wagonLoadingBg from "@/assets/Wagon-Loading.png";
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes, Lightbulb, Move, Timer, Layers, DollarSign, TrendingUp, Maximize, Grip, ArrowUpDown, RotateCcw, Zap as Lightning, Shuffle, TrendingUp as InclineIcon, TrendingDown as DeclineIcon, Mountain, ArrowDown, ArrowUp, Building, Repeat, Droplets, Pickaxe, ArrowRight, Train, Gauge, Eye, Cog as GearIcon } from 'lucide-react';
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
import VideoPreview from '../../components/VideoPreview';
import CTASection from '../../components/CtaSection';

// Data for Wagon Loading/Unloading
const features = [
  'Mobile wagon unloading system for bulk materials up to 100 tons/hour',
  'Specially designed belt type conveyor for gentle material handling',
  'Wheel chassis for easy mobility and positioning',
  'Double hydraulic system for height adjustment',
  '3 Phase VFD drive for speed control',
  'Enclosed transparent structure prevents dusting and spillage'
];

const technicalFeatures = [
  {
    label: "Capacity",
    value: "Up to 100 tons per hour"
  },
  {
    label: "Mobility",
    value: "Wheel chassis with solid rubber wheels"
  },
  {
    label: "Height Control",
    value: "Double hydraulic system"
  },
  {
    label: "Speed Control",
    value: "VFD for belt speed adjustment"
  }
];

const specifications = [
  {
    label: "Model Name",
    value: "Vivian Wagon Loading/Unloading Conveyor"
  },
  {
    label: "Belt Width",
    value: "650mm (suitable for bags up to 100kg)"
  },
  {
    label: "Mobility",
    value: "Chassis with solid rubber wheels"
  },
  {
    label: "Hydraulic System",
    value: "Both side cylinders for boom control"
  },
  {
    label: "Front Boom Length",
    value: "3500mm"
  },
  {
    label: "Rear Boom Length",
    value: "2500mm"
  },
  {
    label: "Front Boom Height",
    value: "1800mm to 3000mm adjustable"
  },
  {
    label: "Rear Boom Height",
    value: "300mm to 2000mm adjustable"
  },
  {
    label: "Power",
    value: "3HP, 3 Phase with reduction gear"
  },
  {
    label: "Operating Supply",
    value: "3 Phase, 440V with control panel"
  },
  {
    label: "Construction",
    value: "MS with epoxy coating"
  }
];

const whyChooseFeatures = [
  {
    icon: <Train className="text-primary" size={40} />,
    title: "High Capacity",
    description: "Handle up to 100 tons per hour of bulk materials like grain, maize, and loose materials"
  },
  {
    icon: <Gauge className="text-primary" size={40} />,
    title: "Precision Loading",
    description: "Accurate loading with speed and precision, preventing over or underloading of wagons"
  },
  {
    icon: <Shield className="text-primary" size={40} />,
    title: "Dust-Free Operation",
    description: "Enclosed transparent structure prevents dusting, spillage, and environmental challenges"
  },
  {
    icon: <Move className="text-primary" size={40} />,
    title: "Mobile Design",
    description: "Wheel chassis with solid rubber wheels for easy mobility and positioning"
  }
];

const processSteps = [
  {
    title: "Planning",
    subtitle: "System Design & Analysis",
    icon: <Clipboard className="text-primary" size={48} />,
    description: "We provide comprehensive planning services including feasibility studies, capacity expansion studies, and solution advice for wagon loading systems.",
    activities: [
      "Feasibility Studies",
      "Capacity Analysis",
      "Solution Advice",
      "System Planning"
    ]
  },
  {
    title: "Engineering",
    subtitle: "Custom Manufacturing",
    icon: <Cog className="text-primary" size={48} />,
    description: "Our engineering team designs and fabricates wagon loading systems tailored to client needs, with manual or automated controls.",
    activities: [
      "Custom Design",
      "System Fabrication",
      "Control Integration",
      "Quality Testing"
    ]
  },
  {
    title: "Implementation",
    subtitle: "Installation & Support",
    icon: <Wrench className="text-primary" size={48} />,
    description: "Complete installation with training, customer care, logistics support, and ongoing maintenance services.",
    activities: [
      "Professional Installation",
      "Staff Training",
      "Parts Logistics",
      "Ongoing Support"
    ]
  }
];

const industriesData = [
  {
    title: "Railways",
    icon: <Train className="text-primary" size={48} />,
    description: "Railway wagon loading systems for efficient bulk material transport with minimal dust and maximum accuracy.",
    features: ["Wagon Loading", "Bulk Transport", "Automated Systems"]
  },
  {
    title: "Mining",
    icon: <Pickaxe className="text-primary" size={48} />,
    description: "Mining operations for loading coal, iron ore, limestone, and other minerals into rail wagons.",
    features: ["Coal Loading", "Ore Transport", "Heavy Duty"]
  },
  {
    title: "Agriculture",
    icon: <Wheat className="text-primary" size={48} />,
    description: "Agricultural bulk material handling for grain, maize, and other loose agricultural products.",
    features: ["Grain Handling", "Bulk Loading", "Gentle Transport"]
  },
  {
    title: "Ports & Terminals",
    icon: <Anchor className="text-primary" size={48} />,
    description: "Port facilities for efficient loading of bulk materials as final discharge point for export.",
    features: ["Port Operations", "Export Loading", "High Throughput"]
  },
  {
    title: "Cement Industry",
    icon: <Building2 className="text-primary" size={48} />,
    description: "Cement industry wagon loading for efficient transport of cement and related materials.",
    features: ["Cement Loading", "Dust Control", "Automated Systems"]
  },
  {
    title: "Chemical Processing",
    icon: <Factory className="text-primary" size={48} />,
    description: "Chemical industry applications for loading phosphates and other chemical bulk materials.",
    features: ["Chemical Handling", "Safety Systems", "Precision Loading"]
  }
];

const additionalIndustriesData = [
  "Steel & Metal Processing",
  "Power Generation",
  "Fertilizer Manufacturing",
  "Food Processing",
  "Construction Materials",
  "Logistics & Distribution"
];

const applicationsData = [
  {
    title: "Wagon Unloading",
    icon: <ArrowDown size={48} />,
    description: "Mobile unloading systems for bulk materials from wagons to hoppers without additional pits"
  },
  {
    title: "Wagon Loading",
    icon: <ArrowUp size={48} />,
    description: "Efficient loading of rail wagons with accurate weight control and minimal dust"
  },
  {
    title: "Bulk Material Handling",
    icon: <Package size={48} />,
    description: "Handle loose grain, maize, coal, ore, limestone, and other bulk materials up to 100 tons/hour"
  },
  {
    title: "Automated Systems",
    icon: <GearIcon size={48} />,
    description: "Fully automated or semi-automated systems with dispatch control and high accuracy"
  },
  {
    title: "Mobile Operations",
    icon: <Move size={48} />,
    description: "Portable systems with wheel chassis for flexible positioning and easy mobility"
  }
];

const bottomSectionData = {
  title: "Advanced Wagon Loading Technology",
  description: "Our wagon loading systems ensure maximum utilization of each wagon's capacity by loading rail cars efficiently, accurately, and safely. With high accuracy and flexibility, you can achieve the loading speeds you desire while maintaining dust-free, environmentally friendly operations. From individual machines to complete automated systems, we provide solutions tailored to your bulk material transportation needs."
};

const faqData = [
  {
    question: "What capacity can the wagon loading/unloading system handle?",
    answer: "Our mobile wagon unloading system is designed to convey bulk loose grain up to 100 tons per hour, making it suitable for high-volume operations in railways, mining, and agriculture."
  },
  {
    question: "How does the system prevent dust and spillage?",
    answer: "The system features an enclosed transparent structure that helps protect against dusting and spillage, ensuring dust-free and environmentally friendly operations."
  },
  {
    question: "What makes the system mobile and flexible?",
    answer: "The equipment is placed on a wheel chassis with solid rubber wheels for easy mobility and positioning. It also features a double hydraulic system to elevate and reduce discharge height as per requirements."
  },
  {
    question: "Can the loading speed be controlled?",
    answer: "Yes, the system includes a 3 Phase electric directly coupled drive unit with VFD (Variable Frequency Drive) that helps adjust the speed of the conveyor belt to increase or decrease as needed."
  },
  {
    question: "What services do you provide beyond equipment supply?",
    answer: "We provide comprehensive services including feasibility studies, capacity expansion studies, solution advice, installation, training, customer care, parts logistics, and ongoing maintenance support."
  }
];

const WagonLoadingUnloading = () => {
  const [activeTab, setActiveTab] = React.useState(0);

  return (
    <ProductLayout>
      <Helmet>
        <title>Wagon Loading / Unloading | Vivian Conveyors</title>
        <meta name="description" content="Wagon loading and unloading systems are specialized facilities used to efficiently load materials onto and unload materials from railway wagons." />
        <meta name="keywords" content="Wagon Loading & Unloading - Vivian Conveyors" />
      </Helmet>
      <main className="pt-0 bg-background">
        <ProductHero
          title="Wagon Loading Unloading Systems"
          subtitle=""
          description="Efficient railway wagon loading and unloading solutions. Our wagon loading systems provide rapid, safe material handling for rail transport with high-capacity operations, automated controls, and robust construction for continuous industrial railway applications."
          backgroundImage={wagonLoadingBg}
        />
        {/* Video Gallery Section */}
                <section className="py-16 bg-muted">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                      <h2 className="text-4xl font-bold text-foreground mb-6">Product Videos</h2>
                      <p className="text-xl text-foreground max-w-3xl mx-auto">
                        Watch our telescopic conveyors in action across various industrial applications
                      </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {[
                        "https://vivianconveyors.in/wp-content/uploads/2025/04/Railway-Wagon-Loading-Conveyor.mp4",
                        "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-1.mp4",
                        "https://vivianconveyors.in/wp-content/uploads/2025/04/Railway-Wagon-Loading-Conveyor.mp4",
                        "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-2.mp4",
                        "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-2.mp4",
                        "https://vivianconveyors.in/wp-content/uploads/2025/04/Loose-Grain-Handling-Wagon-Unloading-.mp4",
                        "https://vivianconveyors.in/wp-content/uploads/2025/04/Loose-Grain-Handling.mp4",
                        "https://vivianconveyors.in/wp-content/uploads/2025/04/Rail-Wagon-Unloading-truck.mp4"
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
              product="Wagon Loading/Unloading"
              heading="Why Choose Our Wagon Loading/Unloading System?"
              description="Efficient, reliable, and built for heavy-duty operations. Our wagon loading systems deliver superior performance for bulk material handling at rail terminals."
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
            title: "Need Efficient Rail Terminal Solutions?",
            subtitle: "Get a custom wagon loading/unloading system for your operations.",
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
          subtitle="Explore our comprehensive wagon loading and unloading solutions"
          tabs={["Overview", "Features", "Services"]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        >
          {activeTab === 0 && (
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">Wagon Loading/Unloading Systems</h3>
              <p className="text-foreground mb-4">
                Our mobile wagon loading and unloading systems are designed for efficient bulk material handling. The mobile wagon unloading system handles loose bulk materials from bags without needing additional pits, while our wagon loading systems ensure accurate, dust-free loading of rail wagons.
              </p>
              <p className="text-foreground text-sm">
                With capacity up to 100 tons per hour and specially designed belt conveyors for gentle material handling, these systems are essential for modern railway operations.
              </p>
            </div>
          )}
          {activeTab === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Key Features</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>High Capacity</b><br /><span className="text-foreground text-sm">Up to 100 tons per hour handling</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Mobile Design</b><br /><span className="text-foreground text-sm">Wheel chassis with solid rubber wheels</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Hydraulic Control</b><br /><span className="text-foreground text-sm">Double hydraulic system for height adjustment</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Speed Control</b><br /><span className="text-foreground text-sm">VFD for belt speed adjustment</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Dust Protection</b><br /><span className="text-foreground text-sm">Enclosed transparent structure</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Gentle Handling</b><br /><span className="text-foreground text-sm">Specially designed belt conveyor</span></span></li>
                </ul>
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Our Services</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Planning Services</b><br /><span className="text-foreground text-sm">Feasibility and capacity studies</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Custom Design</b><br /><span className="text-foreground text-sm">Tailored to client needs</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Installation</b><br /><span className="text-foreground text-sm">Professional on-site installation</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Training</b><br /><span className="text-foreground text-sm">Operator qualification and training</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Support</b><br /><span className="text-foreground text-sm">Customer care and parts logistics</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Maintenance</b><br /><span className="text-foreground text-sm">Ongoing maintenance support</span></span></li>
                </ul>
              </div>
            </div>
          )}
        </ShowcaseSection>

        {/* How We Work Process Section */}
        <ProcessSection
          title="How We Work"
          subtitle="Our comprehensive approach ensures optimal wagon loading solutions from planning to implementation with ongoing support."
          steps={processSteps}
          background="darker"
        />

        {/* Industries We Serve Section */}
        <IndustriesSection
          title="Industries We Serve"
          subtitle="Providing efficient wagon loading and unloading solutions across industries requiring bulk material transportation via railways."
          industries={industriesData}
          additionalIndustries={additionalIndustriesData}
          background="dark"
        />

        {/* Applications Section */}
        <ApplicationsSection
          title="Applications of"
          productName="Wagon Loading Systems"
          subtitle="Comprehensive solutions for railway bulk material handling"
          applications={applicationsData}
          bottomSection={bottomSectionData}
          background="darker"
        />



        {/* SEO Content Section */}
        <section className="py-16 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              
              {/* Left Column - Main Content */}
              <div className="space-y-8">
                <div className="bg-background p-8 rounded-lg">
                  <h2 className="text-3xl font-bold text-foreground mb-6">
                    WAGON LOADING & UNLOADING
                  </h2>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-foreground mb-4">
                      The mobile wagon unloading system is designed for bulk material i.e loose grain, maize etc handling.
                    </p>
                    <p className="text-foreground mb-4">
                      <strong>Demurrage Rules – Free Time & Charges:</strong> <a href="https://konkanrailway.com/department/viewdept/demurrage_rules_free_time_charges" className="text-primary hover:text-primary" target="_blank" rel="noopener noreferrer">https://konkanrailway.com/department/viewdept/demurrage_rules_free_time_charges</a>
                    </p>
                    <p className="text-foreground mb-4">
                      The mobile wagon unloading system is designed for bulk material i.e loose grain, maize etc handling. Loose bulk material from bags is unloaded to the hopper without any need for an additional pit. The enclosed belt conveyor carries the bulk loose grain to tipper truck or hopper where the loose grain is unloaded.
                    </p>
                    <p className="text-foreground mb-4">
                      The mobile wagon unloading conveyor is designed to convey bulk loose grain up to 100 tons per hour.
                    </p>
                    <ul className="text-foreground space-y-2 mb-6">
                      <li>• With the help of specially designed belt type conveyor the bulk material is handled in a very gentle way.</li>
                      <li>• Equipment is placed on a wheel with chassis for easy mobility.</li>
                      <li>• Equipped with a double hydraulic system to elevate & reduce the discharge height as per the requirement.</li>
                      <li>• 3 Phase electric directly coupled drive unit with VFD helps to adjust the speed of the conveyor belt i.e increase / decrease</li>
                      <li>• Enclosed transparent structure helps protect dusting & spillage.</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-background p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-foreground mb-6">
                    WAGON LOADING SYSTEMS FOR RAILWAYS
                  </h3>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-foreground mb-4">
                      We offer a range of solutions with wagon loading systems to load rail wagons. With the shortage of manpower, wagon loaders have become a necessity of the modern world. Vivian wagon loading technology allows coarse bulk materials to be loaded efficiently and with minimal dust into rail wagons and open goods vehicles.
                    </p>
                    <p className="text-foreground mb-4">
                      Belt conveyors are used to transport goods and materials. By incorporating the latest technologies in planning, design and production, we are able to ensure that our machines efficiently and reliably deliver on your loading requirements. In addition to individual machines, we can also provide complete systems.
                    </p>
                    <p className="text-foreground mb-6">
                      We provide efficient loading of wagons for different bulk materials, such as coal, iron ore, limestone, phosphates, grain, cement, and more, as the final discharge point at the mine or port.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column - Services & Features */}
              <div className="space-y-8">
                <div className="bg-background p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-foreground mb-6">
                    Our Services
                  </h3>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-foreground mb-4">
                      Our company designs, fabricates, and supplies a wide range of wagon loading systems that are specifically tailored to the needs of our clients. The systems we offer can either be fully automated or semi-automated.
                    </p>
                    <p className="text-foreground mb-4">
                      In non-automated systems, the material is loaded by feeder belts or flap valves. Bulk material bottlenecks often occur at train loading stations, where throughput and wagon capacity utilization directly affect margins.
                    </p>
                    <p className="text-foreground mb-6">
                      A Wagon Loading Station ensures maximum utilization of each wagon's capacity by loading rail cars efficiently, accurately, and safely. You can choose between manual or automated controls. With high accuracy and flexibility, you will be able to achieve loading speeds you desire.
                    </p>
                  </div>
                </div>

                <div className="bg-background p-8 rounded-lg">
                  <h4 className="text-xl font-bold text-foreground mb-4">
                    Key Features Include:
                  </h4>
                  <ul className="text-foreground space-y-2 mb-6">
                    <li>• All wagon loading systems are capable of accurate loading</li>
                    <li>• Individual wagons are not overloaded because of our flexible wagon loading systems</li>
                    <li>• Operation that is dust-free and environmentally friendly</li>
                    <li>• Flexibility and compatible</li>
                    <li>• Control of dispatch automatically</li>
                    <li>• Throughput rates that are high</li>
                    <li>• Parts are made easily available</li>
                    <li>• Maintenance is easy</li>
                  </ul>
                </div>

                <div className="bg-background p-8 rounded-lg">
                  <h4 className="text-xl font-bold text-foreground mb-4">
                    Advantages
                  </h4>
                  <ul className="text-foreground space-y-2">
                    <li>• <strong>Increasing your bottom line</strong> with wagon loading stations</li>
                    <li>• <strong>Speed up and improve accuracy</strong> - faster loading time per wagon</li>
                    <li>• <strong>Reduced cycle times</strong> - load more wagons per shift</li>
                    <li>• <strong>High operational reliability</strong> - consistent operation in harsh environments</li>
                    <li>• <strong>Automated train loading system</strong> - unmanned, profitable operations</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Services We Offer */}
            <div className="mt-12 bg-background p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Services We Offer
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-4">Loading Solutions</h4>
                  <ul className="text-foreground space-y-2">
                    <li>• Loading rail wagons accurately</li>
                    <li>• Speed, accuracy, and consistency focus</li>
                    <li>• Prevents under/overloading</li>
                    <li>• Competent engineering support</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-4">Support Services</h4>
                  <ul className="text-foreground space-y-2">
                    <li>• Wagon loading planning services</li>
                    <li>• Solution advice and feasibility studies</li>
                    <li>• Capacity expansion studies</li>
                    <li>• Customer care, logistics, training, installation</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Technical Specifications Table */}
            <div className="mt-12 bg-background p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Detailed Specifications
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <tbody>
                    <tr className="border-b border-border">
                      <td className="py-3 px-4 font-semibold text-foreground">Model Name</td>
                      <td className="py-3 px-4 text-foreground">VIVIAN WAGON LOADING / UNLOADING CONVEYOR</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 px-4 font-semibold text-foreground">Belt Width</td>
                      <td className="py-3 px-4 text-foreground">650 mm (Suitable for bags up to 100kgs)</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 px-4 font-semibold text-foreground">Mobility</td>
                      <td className="py-3 px-4 text-foreground">Mounted on chassis with solid rubber wheels for portability</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 px-4 font-semibold text-foreground">Hydraulic System</td>
                      <td className="py-3 px-4 text-foreground">Both Side Hydraulic Cylinder - Boom Up & Down</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 px-4 font-semibold text-foreground">Front Side Boom Length</td>
                      <td className="py-3 px-4 text-foreground">3500 mm</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 px-4 font-semibold text-foreground">Rear Boom Length</td>
                      <td className="py-3 px-4 text-foreground">2500 mm</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 px-4 font-semibold text-foreground">Front Boom Adjustable Height</td>
                      <td className="py-3 px-4 text-foreground">1800 mm to 3000 mm</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 px-4 font-semibold text-foreground">Rear Boom Adjustable Height</td>
                      <td className="py-3 px-4 text-foreground">300 mm to 2000 mm</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 px-4 font-semibold text-foreground">Power</td>
                      <td className="py-3 px-4 text-foreground">3 HP, 3 Phase with suitable reduction gear Box</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 px-4 font-semibold text-foreground">Operating Supply</td>
                      <td className="py-3 px-4 text-foreground">3 Phase, 440 Volt Electrical Control Panel</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 px-4 font-semibold text-foreground">Material of Construction (MOC)</td>
                      <td className="py-3 px-4 text-foreground">MS – Epoxy Coated</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-foreground">Ex Works, Pune Price</td>
                      <td className="py-3 px-4 text-primary font-semibold">Starting from - ₹ 4,99,000 /- (Transport Extra)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Image Gallery */}
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-foreground mb-6 text-center">
                Product Images
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
    "https://vivianconveyors.in/wp-content/uploads/2023/10/PHOTO-2023-10-20-22-14-31-1024x577.jpg",
    "https://vivianconveyors.in/wp-content/uploads/2023/10/PHOTO-2023-10-20-22-11-18-1024x551.jpg",
    "https://vivianconveyors.in/wp-content/uploads/2023/10/PHOTO-2023-10-20-22-08-38.jpg",
    "https://vivianconveyors.in/wp-content/uploads/2023/01/wagon-loading.png"
].map((image, index) => (
                  <div key={index} className="bg-card rounded-lg overflow-hidden shadow-lg">
                    <img
                      src={image}
                      alt={image}
                      className="w-full h-48 object-cover"
                      loading="lazy"
                    />
                    {/* <div className="p-4">
                      <p className="text-sm text-foreground">{image}</p>
                    </div> */}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Common questions about our wagon loading and unloading systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready to Optimize Your Railway Operations?",
            subtitle: "Get a custom quote for your wagon loading/unloading requirements today.",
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

export default WagonLoadingUnloading;
