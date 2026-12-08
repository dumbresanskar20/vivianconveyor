import React, { useState } from 'react';
import bucketElevatorBg from "@/assets/Bucket Elevator.png";
import ProductLayout from '../../components/ProductLayout';
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes, ArrowUp, Layers, Gauge } from 'lucide-react';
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
import VideoPreview from '../../components/VideoPreview';
const features = [
  'Vertical material transport with high efficiency',
  'Belt-type design for gentle material handling',
  'Continuous loop operation for consistent flow',
  'Space-efficient vertical conveying solution',
  'Suitable for fragile and delicate materials',
  'Low maintenance with fewer moving parts',
];

const technicalFeatures = [
  {
    label: "Belt Type",
    value: "Rubber or PVC continuous loop"
  },
  {
    label: "Bucket Design",
    value: "Optimized for material scooping"
  },
  {
    label: "Drive System",
    value: "Pulleys and sprockets"
  },
  {
    label: "Operation",
    value: "Continuous vertical transport"
  },
];

const specifications = [
  {
    label: "Height",
    value: "5-50 meters"
  },
  {
    label: "Capacity",
    value: "10-1000 TPH"
  },
  {
    label: "Belt Width",
    value: "300-1200 mm"
  },
  {
    label: "Bucket Volume",
    value: "0.5-20 liters"
  },
  {
    label: "Speed",
    value: "0.5-2.5 m/s"
  },
  {
    label: "Material",
    value: "Carbon steel/Stainless steel"
  },
];

const whyChooseFeatures = [
  {
    icon: <ArrowUp className="text-primary" size={40} />,
    title: "Vertical Efficiency",
    description: "Optimal space utilization for vertical material transport with continuous loop operation"
  },
  {
    icon: <Layers className="text-primary" size={40} />,
    title: "Gentle Handling",
    description: "Belt-type design ensures minimal material damage, perfect for fragile and delicate materials"
  },
  {
    icon: <Gauge className="text-primary" size={40} />,
    title: "Smooth Operation",
    description: "Continuous belt motion provides controlled transport with consistent flow rates"
  },
  {
    icon: <Target className="text-primary" size={40} />,
    title: "Low Maintenance",
    description: "Fewer moving parts compared to chain-type elevators reduce maintenance requirements"
  }
];

const advantages = [
  'Space-efficient vertical conveying solution',
  'Gentle handling suitable for fragile materials',
  'Lower maintenance compared to chain-type elevators',
  'Smooth and controlled material transport',
  'Versatile for various material types and sizes',
  'Continuous operation with consistent flow rates',
];

const applications = [
  'Grain and seed handling in agriculture',
  'Fertilizer and chemical transport',
  'Cement and construction materials',
  'Food processing and packaging',
  'Mining and mineral processing',
  'Aggregate and bulk material handling',
];

const types = [
  'Belt-Type Bag Diverters',
  'Chain-Type Bag Diverters',
  'Centrifugal Discharge Elevators',
  'Continuous Discharge Elevators',
];

const industries = [
  'Agriculture & Food Processing',
  'Mining & Minerals',
  'Cement & Construction',
  'Chemical & Fertilizer',
  'Grain Storage & Processing',
  'Manufacturing & Industrial',
];

const processSteps = [
  {
    title: "Assessment",
    subtitle: "Material & Height Analysis",
    icon: <Clipboard className="text-primary" size={48} />,
    description: "Comprehensive evaluation of material properties, required lift height, and capacity requirements for optimal Bag Diverter design.",
    activities: [
      "Material Analysis",
      "Height Requirements",
      "Capacity Planning",
      "Site Assessment"
    ]
  },
  {
    title: "Design",
    subtitle: "Custom Engineering",
    icon: <Cog className="text-primary" size={48} />,
    description: "Detailed engineering design considering material characteristics, discharge requirements, and operational parameters.",
    activities: [
      "Bucket Selection",
      "Belt Specification",
      "Drive System Design",
      "Safety Integration"
    ]
  },
  {
    title: "Manufacturing",
    subtitle: "Precision Construction",
    icon: <Factory className="text-primary" size={48} />,
    description: "High-quality manufacturing using premium materials and precision engineering for reliable operation.",
    activities: [
      "Component Fabrication",
      "Belt Assembly",
      "Quality Testing",
      "Performance Validation"
    ]
  },
  {
    title: "Installation",
    subtitle: "Professional Setup",
    icon: <Settings className="text-primary" size={48} />,
    description: "Expert installation with comprehensive commissioning and operator training for optimal performance.",
    activities: [
      "Professional Installation",
      "System Commissioning",
      "Performance Testing",
      "Operator Training"
    ]
  }
];

const industriesData = [
  {
    title: "Agriculture & Food",
    icon: <Wheat className="text-primary" size={48} />,
    description: "Grain handling, seed processing, and food ingredient transport with hygienic design standards.",
    features: ["Grain Handling", "Seed Processing", "Food Safety"]
  },
  {
    title: "Mining & Minerals",
    icon: <HardHat className="text-primary" size={48} />,
    description: "Vertical transport of ores, minerals, and aggregates in mining and processing operations.",
    features: ["Ore Transport", "Mineral Processing", "Aggregate Handling"]
  },
  {
    title: "Cement Industry",
    icon: <Building2 className="text-primary" size={48} />,
    description: "Cement, limestone, and raw material handling in cement manufacturing plants.",
    features: ["Cement Transport", "Raw Materials", "Clinker Handling"]
  },
  {
    title: "Chemical Processing",
    icon: <Package className="text-primary" size={48} />,
    description: "Safe handling of chemicals, fertilizers, and pharmaceutical materials with contamination control.",
    features: ["Chemical Transport", "Fertilizer Handling", "Contamination Control"]
  },
  {
    title: "Manufacturing",
    icon: <Factory className="text-primary" size={48} />,
    description: "Industrial material handling for manufacturing processes and assembly operations.",
    features: ["Raw Materials", "Component Transport", "Process Integration"]
  },
  {
    title: "Grain Storage",
    icon: <Warehouse className="text-primary" size={48} />,
    description: "Grain elevator systems for storage facilities, silos, and distribution centers.",
    features: ["Silo Loading", "Storage Systems", "Distribution"]
  }
];

const additionalIndustriesData = [
  "Flour Mills & Grain Processing",
  "Feed Manufacturing",
  "Sugar & Sweetener Production",
  "Plastic & Polymer Processing",
  "Pharmaceutical Manufacturing",
  "Power Generation & Coal Handling"
];

const applicationsData = [
  {
    title: "Grain Handling",
    icon: <Wheat size={48} />,
    description: "Efficient vertical transport of grains, seeds, and agricultural products"
  },
  {
    title: "Industrial Materials",
    icon: <Factory size={48} />,
    description: "Cement, aggregates, and construction material handling"
  },
  {
    title: "Chemical Transport",
    icon: <Package size={48} />,
    description: "Safe handling of chemicals, fertilizers, and pharmaceutical materials"
  },
  {
    title: "Food Processing",
    icon: <Utensils size={48} />,
    description: "Hygienic transport of food ingredients and processed materials"
  },
  {
    title: "Mining Operations",
    icon: <HardHat size={48} />,
    description: "Ore, mineral, and aggregate transport in mining facilities"
  },
  {
    title: "Storage Systems",
    icon: <Warehouse size={48} />,
    description: "Silo loading and storage facility material handling"
  }
];

const bottomSectionData = {
  title: "Efficient Vertical Material Handling Solutions",
  description: "Bag Diverters represent the pinnacle of vertical conveying technology, offering unmatched efficiency in moving bulk materials from ground level to elevated discharge points. With their gentle handling characteristics and space-efficient design, these systems are essential for industries requiring reliable vertical transport of materials ranging from delicate grains to heavy aggregates. The continuous operation and low maintenance requirements make Bag Diverters the preferred choice for modern material handling applications."
};

const faqData = [
  {
    question: "What types of materials can Bag Diverters handle?",
    answer: "Bag Diverters can handle a wide variety of bulk materials including grains, seeds, fertilizers, cement, aggregates, chemicals, food ingredients, and minerals. The bucket design and belt material can be customized based on specific material properties."
  },
  {
    question: "What are the advantages of belt-type over chain-type Bag Diverters?",
    answer: "Belt-type Bag Diverters offer gentler material handling, lower maintenance requirements, smoother operation, and are better suited for fragile materials. They have fewer moving parts and operate more quietly compared to chain-type elevators."
  },
  {
    question: "How do you determine the right Bag Diverter capacity?",
    answer: "Capacity is determined based on material density, required throughput, bucket size, belt speed, and discharge efficiency. Our engineers analyze your specific requirements to design the optimal system for your application."
  },
  {
    question: "What maintenance is required for Bag Diverters?",
    answer: "Regular maintenance includes belt tension checks, bucket inspection for wear, pulley alignment verification, and lubrication of drive components. Belt-type elevators generally require less maintenance than chain-type systems."
  },
  {
    question: "Can Bag Diverters handle different discharge requirements?",
    answer: "Yes, Bag Diverters can be designed with centrifugal discharge for free-flowing materials or continuous discharge for controlled material flow. The discharge method is selected based on material characteristics and application requirements."
  },
  {
    question: "What safety features are included in Bag Diverters?",
    answer: "Safety features include belt slip detection, speed monitoring, emergency stops, access guards, explosion-proof designs for hazardous materials, and alignment switches to ensure safe operation."
  }
];

const BagDiverter = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <ProductLayout>
      <main className="pt-0 bg-background">
        
        {/* Hero Section */}
        <ProductHero
          title="Bag Diverter"
          subtitle=""
          description="Vertical conveying solutions for bulk materials. Our Bag Diverters provide efficient vertical transportation of granular and powdered materials with high capacity, minimal space requirements, and reliable continuous operation for various industrial applications."
          backgroundImage={bucketElevatorBg}
        />
        
        <VideoGallery
        //   videos={["https://vivianconveyors.in/wp-content/uploads/2026/10/Bag-Diverter-1.mp4"]}
          title="Product Videos"
          subtitle="Watch our Bag Diverters in action for vertical material handling applications"
          altPrefix="Bag Diverter Video"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-5 ml-5">
                      {[
                        "https://vivianconveyors.in/wp-content/uploads/2026/10/bag-diverter-with-truck-loading-1.mp4",
                        "https://vivianconveyors.in/wp-content/uploads/2026/10/Bag-Diverter-1.mp4"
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

        {/* Product Features Section */}
        <ProductFeaturesSection
          product="Bag Diverters"
          heading="Why Choose Our Bag Diverters"
          description="Engineered for vertical efficiency with unmatched reliability and gentle material handling"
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
          title="Bag Diverter Solutions"
          subtitle="Comprehensive vertical material handling systems"
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={["Overview", "Types", "Benefits"]}
        >
          {activeTab === 0 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Complete Vertical Transport Solutions</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-primary">How Bag Diverters Work</h4>
                  <p className="text-foreground mb-4">
                    Bag Diverters use a continuous belt or chain with attached buckets to vertically transport bulk materials. 
                    The system operates in four main stages: material loading, bucket transport, material discharge, and bucket return.
                  </p>
                  <ul className="space-y-2 text-foreground">
                    <li>• Material loading at the bottom section</li>
                    <li>• Vertical transport via continuous belt</li>
                    <li>• Controlled discharge at the top</li>
                    <li>• Empty bucket return cycle</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-primary">Key Components</h4>
                  <p className="text-foreground mb-4">
                    Our Bag Diverters feature robust construction with high-quality components designed for reliable operation 
                    and minimal maintenance requirements.
                  </p>
                  <ul className="space-y-2 text-foreground">
                    <li>• Continuous rubber or PVC belt</li>
                    <li>• Precision-designed buckets</li>
                    <li>• Drive pulleys and sprockets</li>
                    <li>• Head and boot sections</li>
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
                  <div className="font-bold text-foreground mb-1">Belt-Type</div>
                  <div className="text-foreground text-sm">Gentle handling with rubber/PVC belt</div>
                </Card>
                <Card className="w-64 bg-primary p-6 rounded-xl text-center">
                  <div className="mb-4 h-28 bg-card rounded-lg" />
                  <div className="font-bold text-foreground mb-1">Chain-Type</div>
                  <div className="text-foreground text-sm">Heavy-duty applications</div>
                </Card>
                <Card className="w-64 bg-primary p-6 rounded-xl text-center">
                  <div className="mb-4 h-28 bg-card rounded-lg" />
                  <div className="font-bold text-foreground mb-1">Centrifugal Discharge</div>
                  <div className="text-foreground text-sm">Free-flowing materials</div>
                </Card>
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Key Benefits</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Space Efficient</b><br /><span className="text-foreground text-sm">Vertical transport saves floor space</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Gentle Handling</b><br /><span className="text-foreground text-sm">Minimal material damage during transport</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Low Maintenance</b><br /><span className="text-foreground text-sm">Fewer moving parts reduce maintenance</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Smooth Operation</b><br /><span className="text-foreground text-sm">Continuous belt motion for controlled flow</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Versatile Materials</b><br /><span className="text-foreground text-sm">Handles various bulk materials</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>High Efficiency</b><br /><span className="text-foreground text-sm">Consistent capacity and throughput</span></span></li>
                </ul>
              </div>
            </div>
          )}
        </ShowcaseSection>

        {/* How We Work Process Section */}
        <ProcessSection
          title="How We Work"
          subtitle="Our systematic approach ensures optimal Bag Diverter solutions for your vertical material handling needs."
          steps={processSteps}
          background="dark"
        />

        {/* Industries We Serve Section */}
        <IndustriesSection
          title="Industries We Serve"
          subtitle="Specialized vertical material handling solutions across diverse industries requiring efficient bulk material transport."
          industries={industriesData}
          additionalIndustries={additionalIndustriesData}
          background="darker"
        />

        {/* Applications Section */}
        <ApplicationsSection
          title="Applications of"
          productName="Bag Diverters"
          subtitle="Versatile vertical transport solutions for diverse material handling needs"
          applications={applicationsData}
          bottomSection={bottomSectionData}
          background="dark"
        />

        {/* SEO Content Section */}
        <section className="py-16 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              
              {/* Left Column - Main Content */}
              <div className="space-y-8">
                <div className="bg-background p-8 rounded-lg">
                  <h2 className="text-3xl font-bold text-foreground mb-6">
                    Bag Diverter SYSTEMS
                  </h2>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-foreground mb-4">
                      A Bag Diverter is a mechanical device used to convey bulk materials vertically. It consists of a series of buckets attached to a belt or chain that rotates around a pulley or sprocket at the top and bottom of the elevator. The buckets are designed to scoop up and carry materials from the bottom to the top, where they are discharged.
                    </p>
                    
                    <h4 className="text-xl font-bold text-foreground mb-4">How Bag Diverters Work:</h4>
                    <ul className="text-foreground space-y-2 mb-6">
                      <li>• <strong>Material Loading:</strong> The buckets are loaded with the material at the bottom of the elevator. This can be achieved through a variety of methods, such as a conveyor belt, screw conveyor, or other means.</li>
                      <li>• <strong>Bucket Transport:</strong> As the buckets move along the conveyor belt or chain, they carry the material upwards. The shape and design of the buckets are crucial for efficient material transport.</li>
                      <li>• <strong>Material Discharge:</strong> When the buckets reach the top of the elevator, they tip over, allowing the material to be discharged. This can occur by dumping the material into a chute, conveyor, or another receptacle for further processing or storage.</li>
                      <li>• <strong>Bucket Return:</strong> The empty buckets then travel down the return side of the elevator to be ready for the next loading cycle.</li>
                    </ul>
                    
                    <p className="text-foreground mb-6">
                      Bag Diverters are commonly used in various industries for handling bulk materials such as grains, fertilizers, aggregates, chemicals, and more. They are particularly useful when materials need to be moved vertically and can offer advantages in terms of space efficiency and automation.
                    </p>
                  </div>
                </div>

                <div className="bg-background p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-foreground mb-6">
                    BELT-TYPE Bag DiverterS
                  </h3>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-foreground mb-4">
                      Here are some key features and components of a belt-type Bag Diverter:
                    </p>
                    <ul className="text-foreground space-y-2 mb-6">
                      <li>• <strong>Belt:</strong> The belt is a flexible, continuous loop made of rubber or PVC. Buckets are attached to the belt at regular intervals, forming a moving conveyor.</li>
                      <li>• <strong>Buckets:</strong> Buckets are attached to the belt and are designed to scoop up and carry materials as the belt moves. The shape and size of the buckets depend on the type of material being conveyed.</li>
                      <li>• <strong>Pulleys or Sprockets:</strong> The belt is driven by pulleys or sprockets at the top and bottom of the elevator. The drive mechanism imparts motion to the belt, causing it to move in a continuous loop.</li>
                      <li>• <strong>Loading and Discharge Sections:</strong> Similar to other Bag Diverters, a belt-type Bag Diverter consists of loading and discharge sections. The loading section is where the buckets pick up the material, and the discharge section is where the material is released.</li>
                      <li>• <strong>Head and Boot Sections:</strong> The head section is located at the top of the elevator and contains the drive mechanism. The boot section is at the bottom and is responsible for guiding the belt and supporting the material load.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right Column - Benefits & Applications */}
              <div className="space-y-8">
                <div className="bg-background p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-foreground mb-6">
                    Benefits of Belt-Type Bag Diverters
                  </h3>
                  <ul className="text-foreground space-y-3">
                    <li>• <strong>Gentle Handling:</strong> Belt-type Bag Diverters are known for their gentle handling of materials, making them suitable for fragile or delicate materials.</li>
                    <li>• <strong>Less Maintenance:</strong> They often require less maintenance compared to chain-type Bag Diverters because there are fewer moving parts.</li>
                    <li>• <strong>Smooth Operation:</strong> The continuous belt motion results in a smoother and more controlled material transport.</li>
                    <li>• <strong>Versatility:</strong> Belt-type Bag Diverters can handle a wide range of materials, including those with irregular shapes or sizes.</li>
                  </ul>
                </div>

                <div className="bg-background p-8 rounded-lg">
                  <h4 className="text-xl font-bold text-foreground mb-4">
                    Applications
                  </h4>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-foreground mb-4">
                      Belt-type Bag Diverters find applications in various industries, including agriculture, mining, cement, food processing, and more. They are used to vertically convey bulk materials such as:
                    </p>
                    <ul className="text-foreground space-y-2 mb-6">
                      <li>• Grains and seeds</li>
                      <li>• Fertilizers and chemicals</li>
                      <li>• Minerals and aggregates</li>
                      <li>• Granular and powdered substances</li>
                      <li>• Food ingredients and processed materials</li>
                      <li>• Construction materials</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-background p-8 rounded-lg">
                  <h4 className="text-xl font-bold text-foreground mb-4">
                    Safety & Maintenance
                  </h4>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-foreground mb-4">
                      It's important to design and operate belt-type Bag Diverters in accordance with safety standards and industry guidelines to ensure efficient and safe material handling. Regular maintenance is essential to prevent wear and ensure the longevity of the elevator.
                    </p>
                    <p className="text-foreground">
                      Our Bag Diverters are engineered with safety as a priority, incorporating features like belt slip detection, speed monitoring, emergency stops, and proper guarding to ensure safe operation in all industrial environments.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Common questions about our Bag Diverter systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready to Elevate Your Material Handling?",
            subtitle: "Get a custom quote for your Bag Diverter requirements today.",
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

export default BagDiverter;
