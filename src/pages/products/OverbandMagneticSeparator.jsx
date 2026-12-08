import React, { useState } from 'react';
import overbandMagneticBg from "@/assets/Overband Magnetic Separator.png";
import ProductLayout from '../../components/ProductLayout';
import { ArrowLeft, Download, Check, Truck, Shield, Settings, Zap, Phone, Mail, MapPin, Factory, Package, HardHat, Wheat, Building2, Clock, Users, Award, ChevronDown, ChevronUp, Send, Wrench, Dumbbell, Target, Clipboard, Cog, Plane, Recycle, Warehouse, Anchor, Utensils, Box, Boxes, Magnet, Trash2, ShieldCheck, RotateCcw } from 'lucide-react';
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
import VideoPreview from '../../components/VideoPreview';

const features = [
  'Powerful magnetic field for efficient ferrous material removal',
  'Overband design for easy installation above conveyor belts',
  'Self-cleaning operation for continuous material processing',
  'Electromagnetic and permanent magnet configurations available',
  'Protects downstream equipment from metal contamination',
  'Improves product quality by removing unwanted ferrous materials',
];

const technicalFeatures = [
  {
    label: "Magnetic Type",
    value: "Electromagnetic or Permanent"
  },
  {
    label: "Installation",
    value: "Overband positioning above conveyor"
  },
  {
    label: "Operation",
    value: "Self-cleaning with automatic discharge"
  },
  {
    label: "Applications",
    value: "Mining, recycling, food processing"
  },
];

const specifications = [
  {
    label: "Belt Width",
    value: "500-2000 mm"
  },
  {
    label: "Magnetic Strength",
    value: "1000-8000 Gauss"
  },
  {
    label: "Suspension Height",
    value: "150-400 mm"
  },
  {
    label: "Power",
    value: "1-15 kW (Electromagnetic)"
  },
  {
    label: "Material Capacity",
    value: "50-1000 TPH"
  },
  {
    label: "Construction",
    value: "Stainless steel/Carbon steel"
  },
];

const whyChooseFeatures = [
  {
    icon: <Magnet className="text-primary" size={40} />,
    title: "Powerful Magnetic Field",
    description: "High-strength magnets for efficient ferrous material capture"
  },
  {
    icon: <ShieldCheck className="text-primary" size={40} />,
    title: "Equipment Protection",
    description: "Prevents damage to crushers, mills, and processing equipment"
  },
  {
    icon: <RotateCcw className="text-primary" size={40} />,
    title: "Self-Cleaning Design",
    description: "Continuous operation with automatic ferrous material discharge"
  },
  {
    icon: <Target className="text-primary" size={40} />,
    title: "Quality Assurance",
    description: "Ensures product purity by removing metal contaminants"
  }
];

const advantages = [
  'Protects expensive downstream equipment from damage',
  'Improves final product quality and purity',
  'Continuous operation with minimal maintenance',
  'Self-cleaning design reduces manual intervention',
  'Adjustable magnetic strength for different applications',
  'Suitable for various material flow rates and belt widths',
];

const applications = [
  'Mining and quarrying operations for crusher protection',
  'Recycling facilities for metal separation from waste',
  'Food processing for contamination prevention',
  'Cement and construction material purification',
  'Aggregate processing and screening operations',
  'Waste management and material recovery facilities',
];

const types = [
  'Electromagnetic Overband Separators',
  'Permanent Overband Separators',
  'Self-Cleaning Magnetic Separators',
  'Heavy-Duty Industrial Separators',
];

const industries = [
  'Mining & Quarrying',
  'Recycling & Waste Management',
  'Food Processing',
  'Cement & Construction',
  'Manufacturing',
  'Aggregate Processing',
];

const processSteps = [
  {
    title: "Assessment",
    subtitle: "Material & Application Analysis",
    icon: <Clipboard className="text-primary" size={48} />,
    description: "Comprehensive evaluation of material characteristics, contamination levels, and processing requirements for optimal separator selection.",
    activities: [
      "Material Analysis",
      "Contamination Assessment",
      "Flow Rate Evaluation",
      "Installation Requirements"
    ]
  },
  {
    title: "Design",
    subtitle: "Magnetic System Configuration",
    icon: <Cog className="text-primary" size={48} />,
    description: "Custom design considering magnetic strength requirements, belt width, suspension height, and cleaning mechanisms.",
    activities: [
      "Magnetic Strength Calculation",
      "Suspension Design",
      "Self-Cleaning Configuration",
      "Control System Integration"
    ]
  },
  {
    title: "Manufacturing",
    subtitle: "Precision Fabrication",
    icon: <Factory className="text-primary" size={48} />,
    description: "High-quality manufacturing of magnetic assemblies, support structures, and cleaning mechanisms with rigorous testing.",
    activities: [
      "Magnetic Assembly",
      "Structural Fabrication",
      "Quality Testing",
      "Performance Validation"
    ]
  },
  {
    title: "Installation",
    subtitle: "System Integration",
    icon: <Settings className="text-primary" size={48} />,
    description: "Professional installation with proper alignment, commissioning, and operator training for optimal performance.",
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
    title: "Mining & Quarrying",
    icon: <HardHat className="text-primary" size={48} />,
    description: "Protection of crushers, grinders, and mills from metal debris in ore and aggregate processing operations.",
    features: ["Crusher Protection", "Mill Safety", "Ore Purification"]
  },
  {
    title: "Recycling & Waste",
    icon: <Recycle className="text-primary" size={48} />,
    description: "Separation of ferrous metals from shredded materials and waste streams in recycling facilities.",
    features: ["Metal Recovery", "Waste Separation", "Material Purification"]
  },
  {
    title: "Food Processing",
    icon: <Utensils className="text-primary" size={48} />,
    description: "Ensuring food products are free from metal contamination with food-grade magnetic separators.",
    features: ["Food Safety", "Contamination Prevention", "Quality Assurance"]
  },
  {
    title: "Cement & Construction",
    icon: <Building2 className="text-primary" size={48} />,
    description: "Removal of metal contaminants from aggregates, cement raw materials, and construction materials.",
    features: ["Aggregate Purification", "Raw Material Cleaning", "Quality Control"]
  },
  {
    title: "Manufacturing",
    icon: <Factory className="text-primary" size={48} />,
    description: "Protection of manufacturing equipment and improvement of product quality in various industrial processes.",
    features: ["Equipment Protection", "Product Quality", "Process Safety"]
  },
  {
    title: "Aggregate Processing",
    icon: <Package className="text-primary" size={48} />,
    description: "Purification of sand, gravel, and crushed stone for construction and concrete applications.",
    features: ["Sand Purification", "Gravel Cleaning", "Stone Processing"]
  }
];

const additionalIndustriesData = [
  "Coal Processing & Power Generation",
  "Glass & Ceramic Manufacturing",
  "Pharmaceutical Processing",
  "Chemical & Fertilizer Production",
  "Plastic & Rubber Processing",
  "Foundry & Metal Processing"
];

const applicationsData = [
  {
    title: "Mining Operations",
    icon: <HardHat size={48} />,
    description: "Protecting crushers and mills from metal debris in ore processing"
  },
  {
    title: "Recycling Plants",
    icon: <Recycle size={48} />,
    description: "Separating ferrous metals from shredded waste materials"
  },
  {
    title: "Food Safety",
    icon: <Utensils size={48} />,
    description: "Preventing metal contamination in food processing operations"
  },
  {
    title: "Construction Materials",
    icon: <Building2 size={48} />,
    description: "Purifying aggregates and cement raw materials"
  },
  {
    title: "Manufacturing",
    icon: <Factory size={48} />,
    description: "Equipment protection and product quality improvement"
  },
  {
    title: "Waste Management",
    icon: <Trash2 size={48} />,
    description: "Metal recovery and material purification in waste facilities"
  }
];

const bottomSectionData = {
  title: "Advanced Magnetic Separation Technology",
  description: "Overband Magnetic Separators represent a critical component in modern material processing operations, providing essential protection for expensive equipment while ensuring product quality and purity. These sophisticated systems use powerful magnetic fields to automatically remove ferrous contaminants from material streams, preventing costly equipment damage and maintaining product integrity. With self-cleaning capabilities and continuous operation, our magnetic separators deliver reliable performance across diverse industries, from mining and recycling to food processing and manufacturing."
};

const faqData = [
  {
    question: "What is the difference between electromagnetic and permanent overband separators?",
    answer: "Electromagnetic separators use electrically powered magnets with adjustable strength, suitable for heavy-duty applications with high contamination levels. Permanent separators use rare earth magnets, require no power, and are ideal for lighter applications with consistent contamination levels."
  },
  {
    question: "How do you determine the right magnetic strength for an application?",
    answer: "Magnetic strength depends on material characteristics, contamination type and size, belt speed, and suspension height. Our engineers analyze these factors to calculate the optimal magnetic field strength, typically ranging from 1000-8000 Gauss."
  },
  {
    question: "What maintenance is required for overband magnetic separators?",
    answer: "Maintenance includes regular cleaning of magnetic surfaces, inspection of belt and pulleys, checking electrical connections (for electromagnetic types), and verifying proper alignment. Self-cleaning models require minimal maintenance compared to manual cleaning systems."
  },
  {
    question: "Can overband separators handle different types of ferrous materials?",
    answer: "Yes, they can capture various ferrous materials including nails, bolts, metal shavings, wire, and scrap metal pieces. The capture efficiency depends on the size, shape, and magnetic permeability of the ferrous material."
  },
  {
    question: "What is the optimal suspension height for installation?",
    answer: "Optimal suspension height typically ranges from 150-400mm above the material, depending on magnetic strength, material depth, and contamination size. Lower heights provide stronger magnetic fields but may cause material bridging."
  },
  {
    question: "Are food-grade magnetic separators available?",
    answer: "Yes, we offer food-grade magnetic separators with stainless steel construction, sanitary design features, and easy-clean surfaces that comply with food safety regulations and HACCP requirements."
  }
];

const OverbandMagneticSeparator = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <ProductLayout>
      <main className="pt-0 bg-background">
        
        {/* Hero Section */}
        <ProductHero
          title="Overband Magnetic"
          subtitle="Separator Systems"
          description="Advanced magnetic separation solutions for material purification. Our overband magnetic separators provide efficient removal of ferrous contaminants from conveyed materials with powerful magnetic fields, automated operation, and reliable performance for various industrial applications."
          features={features}
          
          backgroundImage={overbandMagneticBg}
        />
        {/* Video Gallery Section */}
         <section className="py-16 bg-muted">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                      <h2 className="text-4xl font-bold text-foreground mb-6">Product Videos</h2>
                      <p className="text-xl text-foreground max-w-3xl mx-auto">
                        Watch our overband magnetic separators in action across various industrial applications
                      </p>
                    </div>
                    <div className="flex justify-center">
                      <div className="bg-card rounded-lg overflow-hidden border border-border hover:border-primary transition-colors duration-300 relative h-64 w-full max-w-2xl">
                        <VideoPreview
                          video="https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-6.mp4"
                          image="/api/placeholder/800/450"
                          alt="Overband Magnetic Separator Video"
                          className="w-full h-full object-cover"
                          videoStart={3}
                          videoEnd={8}
                        />
                      </div>
                    </div>
                  </div>
                </section>
        {/* SEO Optimized Key Features Section */}
        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-6">Key Features of Overband Magnetic Separators</h2>
              <p className="text-foreground text-lg max-w-4xl mx-auto">
                Our overband magnetic separators feature advanced technology for efficient ferrous material removal
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-background p-6 rounded-lg">
                <Magnet className="text-primary mb-4" size={48} />
                <h3 className="text-xl font-semibold text-foreground mb-3">Magnetic Field</h3>
                <p className="text-foreground">The separator consists of a powerful magnetic pulley or a series of magnets arranged over or under the conveyor belt. These magnets are designed to attract ferrous objects such as nails, bolts, metal shavings, or scrap metal.</p>
              </div>
              <div className="bg-background p-6 rounded-lg">
                <Target className="text-primary mb-4" size={48} />
                <h3 className="text-xl font-semibold text-foreground mb-3">Overband Design</h3>
                <p className="text-foreground">The term "overband" refers to the positioning of the magnetic separator above the conveyor. As the conveyor belt moves the material, the magnetic separator captures ferrous particles, which are then removed from the flow.</p>
              </div>
              <div className="bg-background p-6 rounded-lg">
                <RotateCcw className="text-primary mb-4" size={48} />
                <h3 className="text-xl font-semibold text-foreground mb-3">Automatic Cleaning</h3>
                <p className="text-foreground">Some overband magnetic separators are self-cleaning. The magnetic pulley or magnets attract and hold ferrous materials, and as the conveyor belt moves, the captured metal is dragged away to a collection area.</p>
              </div>
              <div className="bg-background p-6 rounded-lg">
                <Factory className="text-primary mb-4" size={48} />
                <h3 className="text-xl font-semibold text-foreground mb-3">Applications</h3>
                <p className="text-foreground">These systems are commonly used in industries such as mining, recycling, waste management, and manufacturing where materials need to be purified of metal contaminants before further processing.</p>
              </div>
              <div className="bg-background p-6 rounded-lg">
                <Settings className="text-primary mb-4" size={48} />
                <h3 className="text-xl font-semibold text-foreground mb-3">Sizes and Configurations</h3>
                <p className="text-foreground">Overband magnetic separators come in various sizes and configurations to suit different types of materials and flow rates. They can be tailored for light or heavy-duty applications.</p>
              </div>
              <div className="bg-background p-6 rounded-lg">
                <Shield className="text-primary mb-4" size={48} />
                <h3 className="text-xl font-semibold text-foreground mb-3">Equipment Protection</h3>
                <p className="text-foreground">Helps prevent damage to expensive machinery (such as crushers, grinders, and mills) caused by the presence of ferrous debris while improving product quality.</p>
              </div>
            </div>
          </div>
        </section>

        <CTASection 
          ctaSection={{
            title: "Need Magnetic Separation Solutions?",
            subtitle: "Get expert consultation for your ferrous material removal requirements.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />

        {/* Product Features Section */}
        <ProductFeaturesSection
          product="Overband Magnetic Separators"
          heading="Why Choose Our Overband Magnetic Separators"
          description="Engineered for maximum efficiency with powerful magnetic fields and self-cleaning operation"
          features={whyChooseFeatures}
        />

        {/* Types of Overband Magnetic Separators */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-6">Types of Overband Magnetic Separators</h2>
              <p className="text-foreground text-lg">Choose from electromagnetic or permanent magnet configurations</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-card p-8 rounded-lg">
                <Zap className="text-primary mb-4" size={48} />
                <h3 className="text-2xl font-semibold text-foreground mb-4">Electromagnetic Overband Separator</h3>
                <p className="text-foreground mb-4">
                  Uses an electromagnet to generate the magnetic field. These separators are powerful and can handle large volumes of material. They are also adjustable in strength, which makes them suitable for different applications.
                </p>
                <ul className="text-foreground space-y-2">
                  <li>• Adjustable magnetic strength</li>
                  <li>• High power handling capacity</li>
                  <li>• Suitable for heavy-duty applications</li>
                  <li>• Variable field intensity control</li>
                </ul>
              </div>
              <div className="bg-card p-8 rounded-lg">
                <Magnet className="text-primary mb-4" size={48} />
                <h3 className="text-2xl font-semibold text-foreground mb-4">Permanent Overband Separator</h3>
                <p className="text-foreground mb-4">
                  Utilizes permanent magnets (often made from materials like rare earth magnets) to generate the magnetic field. These are generally used in less demanding applications compared to electromagnetic versions and are maintenance-free once installed.
                </p>
                <ul className="text-foreground space-y-2">
                  <li>• No power consumption required</li>
                  <li>• Maintenance-free operation</li>
                  <li>• Rare earth magnet technology</li>
                  <li>• Cost-effective for light applications</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <CTASection 
          ctaSection={{
            title: "Ready to Protect Your Equipment?",
            subtitle: "Choose the right magnetic separator type for your application.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />

        
        

        {/* Benefits Section */}
        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-6">Benefits of Overband Magnetic Separators</h2>
              <p className="text-foreground text-lg">Comprehensive advantages for your material handling operations</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-background p-6 rounded-lg text-center">
                <ShieldCheck className="text-primary mx-auto mb-4" size={48} />
                <h3 className="text-xl font-semibold text-foreground mb-3">Protection for Equipment</h3>
                <p className="text-foreground">Helps prevent damage to expensive machinery (such as crushers, grinders, and mills) caused by the presence of ferrous debris.</p>
              </div>
              <div className="bg-background p-6 rounded-lg text-center">
                <Target className="text-primary mx-auto mb-4" size={48} />
                <h3 className="text-xl font-semibold text-foreground mb-3">Improved Product Quality</h3>
                <p className="text-foreground">Enhances the quality of the final product by removing any unwanted ferrous materials that may contaminate it.</p>
              </div>
              <div className="bg-background p-6 rounded-lg text-center">
                <RotateCcw className="text-primary mx-auto mb-4" size={48} />
                <h3 className="text-xl font-semibold text-foreground mb-3">Continuous Operation</h3>
                <p className="text-foreground">With self-cleaning models, these separators can run continuously without downtime for manual cleaning.</p>
              </div>
            </div>
          </div>
        </section>

        

        <CTASection 
          ctaSection={{
            title: "Interested in Our Magnetic Separators?",
            subtitle: "Contact us for detailed specifications and custom solutions.",
            primaryButton: "Request Quote",
            secondaryButton: "Schedule Consultation"
          }}
        />

        {/* Common Applications Section */}
        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-6">Common Applications</h2>
              <p className="text-foreground text-lg">Industries and applications where our magnetic separators excel</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-background p-6 rounded-lg text-center">
                <Recycle className="text-primary mx-auto mb-4" size={40} />
                <h3 className="text-lg font-semibold text-foreground mb-2">Recycling</h3>
                <p className="text-foreground text-sm">Removing ferrous metals from shredded materials or waste streams</p>
              </div>
              <div className="bg-background p-6 rounded-lg text-center">
                <HardHat className="text-primary mx-auto mb-4" size={40} />
                <h3 className="text-lg font-semibold text-foreground mb-2">Mining and Quarrying</h3>
                <p className="text-foreground text-sm">Protecting crushers and grinders from metal debris in bulk materials</p>
              </div>
              <div className="bg-background p-6 rounded-lg text-center">
                <Utensils className="text-primary mx-auto mb-4" size={40} />
                <h3 className="text-lg font-semibold text-foreground mb-2">Food Industry</h3>
                <p className="text-foreground text-sm">Ensuring food products are free from metal contamination</p>
              </div>
              <div className="bg-background p-6 rounded-lg text-center">
                <Building2 className="text-primary mx-auto mb-4" size={40} />
                <h3 className="text-lg font-semibold text-foreground mb-2">Cement and Construction</h3>
                <p className="text-foreground text-sm">Extracting metal from aggregates or other raw materials</p>
              </div>
            </div>
          </div>
        </section>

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
          title="Magnetic Separation Solutions"
          subtitle="Comprehensive ferrous material removal systems"
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={["How It Works", "Separator Types", "Key Benefits"]}
        >
          {activeTab === 0 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Advanced Magnetic Separation Process</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-primary">Separation Process</h4>
                  <p className="text-foreground mb-4">
                    Overband magnetic separators are positioned above conveyor belts to create a powerful magnetic field 
                    that attracts and removes ferrous materials from the material stream as it passes underneath.
                  </p>
                  <ul className="space-y-2 text-foreground">
                    <li>• Material flows under magnetic field</li>
                    <li>• Ferrous particles attracted upward</li>
                    <li>• Captured metal discharged automatically</li>
                    <li>• Clean material continues downstream</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-4 text-primary">Self-Cleaning Operation</h4>
                  <p className="text-foreground mb-4">
                    Self-cleaning models use a continuous belt system that carries captured ferrous materials 
                    away from the magnetic field to a discharge point, ensuring uninterrupted operation.
                  </p>
                  <ul className="space-y-2 text-foreground">
                    <li>• Continuous belt cleaning system</li>
                    <li>• Automatic ferrous discharge</li>
                    <li>• No manual intervention required</li>
                    <li>• Consistent separation efficiency</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
          {activeTab === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Available Separator Types</h3>
              <div className="flex gap-6 justify-center flex-wrap">
                <Card className="w-64 bg-primary p-6 rounded-xl text-center">
                  <div className="mb-4 h-28 bg-card rounded-lg" />
                  <div className="font-bold text-foreground mb-1">Electromagnetic</div>
                  <div className="text-foreground text-sm">Adjustable strength, high power</div>
                </Card>
                <Card className="w-64 bg-primary p-6 rounded-xl text-center">
                  <div className="mb-4 h-28 bg-card rounded-lg" />
                  <div className="font-bold text-foreground mb-1">Permanent Magnet</div>
                  <div className="text-foreground text-sm">No power required, maintenance-free</div>
                </Card>
                <Card className="w-64 bg-primary p-6 rounded-xl text-center">
                  <div className="mb-4 h-28 bg-card rounded-lg" />
                  <div className="font-bold text-foreground mb-1">Self-Cleaning</div>
                  <div className="text-foreground text-sm">Automatic discharge system</div>
                </Card>
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <div>
              <h3 className="text-xl font-semibold mb-8 text-center">Key Benefits</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Equipment Protection</b><br /><span className="text-foreground text-sm">Prevents damage to crushers and mills</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Product Quality</b><br /><span className="text-foreground text-sm">Removes metal contaminants</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Continuous Operation</b><br /><span className="text-foreground text-sm">Self-cleaning design</span></span></li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Adjustable Strength</b><br /><span className="text-foreground text-sm">Customizable magnetic field</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Low Maintenance</b><br /><span className="text-foreground text-sm">Minimal service requirements</span></span></li>
                  <li className="flex items-start gap-2"><span className="text-primary mt-1">✔</span><span><b>Versatile Applications</b><br /><span className="text-foreground text-sm">Suitable for various industries</span></span></li>
                </ul>
              </div>
            </div>
          )}
        </ShowcaseSection>

        {/* How We Work Process Section */}
        <ProcessSection
          title="How We Work"
          subtitle="Our systematic approach ensures optimal magnetic separation solutions for your material processing needs."
          steps={processSteps}
          background="dark"
        />

        {/* Industries We Serve Section */}
        <IndustriesSection
          title="Industries We Serve"
          subtitle="Specialized magnetic separation solutions across diverse industries requiring ferrous material removal and equipment protection."
          industries={industriesData}
          additionalIndustries={additionalIndustriesData}
          background="darker"
        />

        {/* Applications Section */}
        <ApplicationsSection
          title="Applications of"
          productName="Overband Magnetic Separators"
          subtitle="Comprehensive ferrous removal solutions for diverse industrial needs"
          applications={applicationsData}
          bottomSection={bottomSectionData}
          background="dark"
        />

        {/* FAQ Section */}
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Common questions about our overband magnetic separator systems."
          faqs={faqData}
          ctaSection={{
            title: "Ready to Protect Your Equipment?",
            subtitle: "Get a custom quote for your magnetic separation requirements today.",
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

export default OverbandMagneticSeparator;
