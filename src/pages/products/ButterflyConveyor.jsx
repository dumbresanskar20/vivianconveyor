import React from 'react';
import ProductLayout from '../../components/ProductLayout';
import ProductHero from '../../components/ProductHero';
import VideoGallerySection from '../../components/VideoGallerySection';
import ProductFeaturesSection from '../../components/ProductFeaturesSection';
import ShowcaseSection from '../../components/ShowcaseSection';
import CTASection from '../../components/CtaSection';
import FAQSection from '../../components/FAQSection';
import { Helmet } from 'react-helmet-async';

const ButterflyConveyor = () => {
  const [activeTab, setActiveTab] = React.useState(0);

  const features = [
    {
      title: "Versatile Sorting",
      description: "Allows for efficient sorting and redirection of materials in multiple directions, optimizing the flow of items within a facility.",
      icon: "🔄"
    },
    {
      title: "Increased Efficiency",
      description: "Enables streamlined handling and distribution of diverse items, reducing bottlenecks and optimizing overall workflow.",
      icon: "⚡"
    },
    {
      title: "Flexibility",
      description: "Offers flexibility in handling various shapes, sizes, and types of items, making it suitable for different industries and applications.",
      icon: "🔧"
    },
    {
      title: "Space Optimization",
      description: "Helps in space-saving layouts by efficiently managing material flow without requiring extensive conveyor setups.",
      icon: "📦"
    },
    {
      title: "Reduced Handling Time",
      description: "Facilitates quicker sorting and distribution of items, minimizing processing times and enhancing productivity.",
      icon: "⏱️"
    },
    {
      title: "Enhanced Accuracy",
      description: "Allows for accurate and controlled movement of items, reducing errors in sorting and distribution processes.",
      icon: "🎯"
    }
  ];

  const showcaseData = [
    {
      title: "Technical Specifications",
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg font-semibold mb-3 text-primary">Design Features</h4>
              <ul className="space-y-2 text-foreground/80">
                <li>• Two conveyor belts arranged in butterfly shape</li>
                <li>• Multi-directional material movement capability</li>
                <li>• Smooth and controlled item flow</li>
                <li>• Automated sorting integration</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-3 text-primary">Construction Materials</h4>
              <ul className="space-y-2 text-foreground/80">
                <li>• Heavy-duty steel frame construction</li>
                <li>• High-quality conveyor belts</li>
                <li>• Precision-engineered components</li>
                <li>• Corrosion-resistant finishes</li>
              </ul>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-3 text-primary">Performance Parameters</h4>
            <ul className="space-y-2 text-foreground/80">
              <li>• Variable speed control for different applications</li>
              <li>• High throughput capacity</li>
              <li>• Low maintenance requirements</li>
              <li>• Energy-efficient operation</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Applications & Industries",
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg font-semibold mb-3 text-primary">Primary Applications</h4>
              <ul className="space-y-2 text-foreground/80">
                <li>• Material sorting and distribution</li>
                <li>• Warehouse automation systems</li>
                <li>• Distribution center operations</li>
                <li>• Manufacturing facility logistics</li>
                <li>• Item redirection and merging</li>
                <li>• Complex sorting tasks</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-3 text-primary">Suitable Industries</h4>
              <ul className="space-y-2 text-foreground/80">
                <li>• Logistics and warehousing</li>
                <li>• E-commerce fulfillment centers</li>
                <li>• Manufacturing plants</li>
                <li>• Food processing facilities</li>
                <li>• Pharmaceutical packaging</li>
                <li>• Automotive parts distribution</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Key Advantages",
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-1 gap-4">
            <div className="bg-card/50 p-4 rounded-lg">
              <h4 className="text-lg font-semibold mb-2 text-primary">1. Versatile Sorting</h4>
              <p className="text-foreground/80">It allows for efficient sorting and redirection of materials in multiple directions, optimizing the flow of items within a facility.</p>
            </div>
            <div className="bg-card/50 p-4 rounded-lg">
              <h4 className="text-lg font-semibold mb-2 text-primary">2. Increased Efficiency</h4>
              <p className="text-foreground/80">Enables streamlined handling and distribution of diverse items, reducing bottlenecks and optimizing overall workflow.</p>
            </div>
            <div className="bg-card/50 p-4 rounded-lg">
              <h4 className="text-lg font-semibold mb-2 text-primary">3. Flexibility</h4>
              <p className="text-foreground/80">Offers flexibility in handling various shapes, sizes, and types of items, making it suitable for different industries and applications.</p>
            </div>
            <div className="bg-card/50 p-4 rounded-lg">
              <h4 className="text-lg font-semibold mb-2 text-primary">4. Space Optimization</h4>
              <p className="text-foreground/80">Helps in space-saving layouts by efficiently managing material flow without requiring extensive conveyor setups.</p>
            </div>
            <div className="bg-card/50 p-4 rounded-lg">
              <h4 className="text-lg font-semibold mb-2 text-primary">5. Reduced Handling Time</h4>
              <p className="text-foreground/80">Facilitates quicker sorting and distribution of items, minimizing processing times and enhancing productivity.</p>
            </div>
            <div className="bg-card/50 p-4 rounded-lg">
              <h4 className="text-lg font-semibold mb-2 text-primary">6. Improved Automation</h4>
              <p className="text-foreground/80">Enables automation of sorting processes, reducing the reliance on manual labor and increasing operational efficiency.</p>
            </div>
            <div className="bg-card/50 p-4 rounded-lg">
              <h4 className="text-lg font-semibold mb-2 text-primary">7. Enhanced Accuracy</h4>
              <p className="text-foreground/80">Allows for accurate and controlled movement of items, reducing errors in sorting and distribution processes.</p>
            </div>
          </div>
        </div>
      )
    }
  ];

  const faqs = [
    {
      question: "What makes a butterfly conveyor different from regular conveyors?",
      answer: "A butterfly conveyor features two conveyor belts arranged in a butterfly shape, allowing materials to move in multiple directions. This unique configuration enables versatile sorting, merging, and distribution of items, unlike traditional single-direction conveyors."
    },
    {
      question: "What types of materials can be handled by butterfly conveyors?",
      answer: "Butterfly conveyors can handle various shapes, sizes, and types of items including packages, boxes, components, and manufactured goods. They're designed to accommodate diverse materials across different industries."
    },
    {
      question: "How does a butterfly conveyor improve warehouse efficiency?",
      answer: "By enabling multi-directional sorting and reducing bottlenecks, butterfly conveyors streamline material flow, reduce processing times, and optimize overall workflow. They also minimize manual handling and improve automation capabilities."
    },
    {
      question: "Can butterfly conveyors be integrated with existing systems?",
      answer: "Yes, butterfly conveyors are designed to integrate seamlessly with existing warehouse management systems, automated sorting equipment, and other conveyor systems to create comprehensive material handling solutions."
    },
    {
      question: "What maintenance is required for butterfly conveyors?",
      answer: "Butterfly conveyors require regular inspection of belts, motors, and control systems. Routine maintenance includes cleaning, lubrication of moving parts, and checking alignment to ensure optimal performance and longevity."
    },
    {
      question: "Are butterfly conveyors suitable for food processing applications?",
      answer: "Yes, butterfly conveyors can be manufactured with food-grade materials and hygienic design features to meet food processing industry standards, ensuring safe and compliant material handling."
    }
  ];

  return (
    <ProductLayout>
       <Helmet>
              <title>Butterfly Conveyor - VIVIAN CONVEYORS INDIA</title>
              <meta name="description" content="A Butterfly conveyor is a specialized type of conveyor system designed with two conveyor belts arranged in a butterfly shape" />
              <meta name="keywords" content="Butterfly Conveyor" />
            </Helmet>
      <main className="pt-0 bg-background">
        <ProductHero
          title="Butterfly Conveyor"
          subtitle=""
          description="A specialized type of conveyor system designed with two conveyor belts arranged in a butterfly shape. This configuration allows for materials to move in multiple directions, facilitating versatile sorting, merging, or distribution of items. Commonly used in logistics and material handling applications where items need to be redirected or sorted efficiently."
        />
        
        {/* Video Gallery Section */}
        <VideoGallerySection
          videos={[
            "https://vivianconveyors.in/wp-content/uploads/2025/11/Butterfly-Conveyor001.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/11/Butterfly-Conveyor-001-1.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/11/Butterfly-Conveyor.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2025/11/Butterfly-Conveyor--Multi-Utility.mp4",
            "https://vivianconveyors.in/wp-content/uploads/2026/10/Butterfly-conveyor-1.mp4",
            "/videos/butterfly-conveyor-video-1.mp4",
            "/videos/butterfly-conveyor-video-2.mp4"
          ]}
          title="Product Videos"
          subtitle="Watch our butterfly conveyors in action for efficient material sorting and distribution"
          altPrefix="Butterfly Conveyor Video"
        />

        <CTASection 
          ctaSection={{
            title: "Ready to Optimize Your Sorting Operations?",
            description: "Get custom-designed butterfly conveyors for your material handling and sorting applications.",
            primaryButton: {
              text: "Get Custom Quote",
              href: "/contact"
            },
            secondaryButton: {
              text: "View All Products",
              href: "/products"
            }
          }}
        />

        <ProductFeaturesSection 
          features={features}
          title="Why Choose Our Butterfly Conveyors?"
          subtitle="Advanced sorting solutions for modern material handling challenges"
        />

        <ShowcaseSection
          title="Technical Details & Applications"
          subtitle="Comprehensive information about our butterfly conveyor systems"
          tabs={showcaseData.map(item => item.title)}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        >
          {showcaseData[activeTab]?.content}
        </ShowcaseSection>

        {/* What is Butterfly Conveyor Section */}
        <section className="py-16 bg-card/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">What is a Butterfly Conveyor?</h2>
              <p className="text-xl text-foreground/70 max-w-4xl mx-auto">
                Understanding the unique design and capabilities of butterfly conveyor systems
              </p>
            </div>
            
            <div className="prose prose-lg max-w-none text-foreground/80">
              <p className="mb-6">
                A Butterfly conveyor is a specialized type of conveyor system designed with two conveyor belts arranged in a butterfly shape. This configuration allows for materials to move in multiple directions, facilitating versatile sorting, merging, or distribution of items. It's commonly used in logistics and material handling applications where items need to be redirected or sorted efficiently.
              </p>
              
              <p className="mb-6">
                The design enables smooth and controlled movement of goods, optimizing the flow of materials within warehouses, distribution centers, and manufacturing facilities. Butterfly conveyors are valued for their ability to handle complex sorting tasks and streamline the handling of diverse items across different points in a production or distribution process.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🔄</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Multi-Directional Flow</h3>
                  <p className="text-foreground/70">
                    Unique butterfly design allows materials to move in multiple directions for versatile sorting and distribution.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Enhanced Efficiency</h3>
                  <p className="text-foreground/70">
                    Streamlines material handling processes, reducing bottlenecks and optimizing overall workflow efficiency.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Precise Control</h3>
                  <p className="text-foreground/70">
                    Provides accurate and controlled movement of items, ensuring precise sorting and distribution operations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FAQSection faqs={faqs} />
      </main>
    </ProductLayout>
  );
};

export default ButterflyConveyor;
