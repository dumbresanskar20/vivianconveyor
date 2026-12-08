import React from 'react';
import { Link } from 'react-router-dom';
import BlogCTA from '../../components/BlogCTA';
import VideoPlayer from '../../components/VideoPlayer';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const CementConveyor = () => {
  return (
    <div className="min-h-screen bg-bg2 text-foreground">
      <Navbar />
      
      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm mb-8">
          <Link to="/" className="text-red-500 hover:text-red-400">
            Home
          </Link>
          <span className="text-gray-400">/</span>
          <Link to="/blog" className="text-red-500 hover:text-red-400">
            Blog
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-foreground">Cement Conveyor</span>
        </nav>

        {/* Hero Section */}
        <div className="mb-8">
          <div className="mb-4">
            <span className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full">
              Construction Materials
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            Cement Conveyor Systems
          </h1>
          <div className="flex items-center space-x-4 text-sm text-foreground mb-6">
            <span>January 9, 2023</span>
            <span>•</span>
            <span>10 min read</span>
          </div>
        </div>

        {/* Featured Videos */}
        <div className="mb-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="aspect-video bg-bg3 rounded-lg overflow-hidden">
              <VideoPlayer 
            src="https://youtu.be/3siW6Yjz9Mw"
            title="Cement Conveyor System 1"
            autoplay={true}
            muted={true}
            controls={true}
            className="w-full rounded-lg"
            isYouTube={true}
          />
            </div>
            <div className="aspect-video bg-bg3 rounded-lg overflow-hidden">
              <VideoPlayer 
            src="https://youtu.be/L4keSb9dlXw"
            title="Cement Conveyor System 2"
            autoplay={true}
            muted={true}
            controls={true}
            className="w-full rounded-lg"
            isYouTube={true}
          />
            </div>
          </div>
        </div>

        {/* Introduction */}
        <div className="mb-8">
          <p className="text-lg leading-relaxed text-foreground">
            Industrial Revolution brought in a lot of changes in the manufacturing setup. Since then, conveyor belts have become an integral part of industrial production. This is because they can quickly transport materials throughout factories and warehouses. In recent years, cement conveyors have become quite popular in the manufacturing industry. They increase efficiency, and speed, and also help in cost savings.
          </p>
        </div>

        {/* Key Questions */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Key Considerations
          </h2>
          <p className="text-foreground leading-relaxed">
            Can cement conveyors help improve your production process? Should you consider investing in one for your business? This article will answer all these questions. We will also look at their advantages and disadvantages. At last, we will also provide some tips for choosing a cement conveyor that meets your needs.
          </p>
        </div>

        {/* Conveyor Belts in Cement Industry */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            What Conveyor Belts Are Often Used in the Cement Industry?
          </h2>
          <div className="space-y-6">
            <p className="text-foreground leading-relaxed">
              Conveyor belts are now used in a variety of industries and applications. This includes the cement industry as well. Conveyor belts help to transport raw materials. Limestone, clay, and other minerals, from the quarry to the kiln are the most common ones.
            </p>
            
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Material Transportation</h3>
              <p className="text-foreground leading-relaxed">
                Conveyor belts can also help in transporting finished products. In the cement industry, they help by moving these products from the kiln to the storage area.
              </p>
            </div>
          </div>
        </div>

        {/* Belt Conveyor in Cement Plant */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Belt Conveyor in Cement Plant
          </h2>
          <div className="space-y-6">
            <p className="text-foreground leading-relaxed">
              Belt conveyors have become very common in cement plants. They ease the process of transporting materials from one area of the plant to another. Further transporting them from the plant to external storage facilities is also possible.
            </p>
            
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Customization Options</h3>
              <p className="text-foreground leading-relaxed">
                Belt conveyors are available in a variety of sizes. They are also customizable which makes them meet the specific needs of a cement plant.
              </p>
            </div>
          </div>
        </div>

        {/* Cement Bag Loading Conveyor */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Cement Bag Loading Conveyor
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">System Overview</h3>
              <p className="text-foreground leading-relaxed mb-4">
                Bag-loading conveyors can load cement bags onto trucks or other transport vehicles. It comprises a conveyor belt that runs between two rollers. In this process, the workers place bags on the belt. The belt then carries the bags to the loading area. Here another worker lifts them and places them onto the transport vehicle.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Applications</h3>
              <p className="text-foreground leading-relaxed mb-4">
                Bag-loading conveyors are often used in a variety of settings. Construction sites, factories, and warehouses are a few examples. They are often used to load heavy or bulky items. The first example is the cement bags, which would be difficult to load by hand.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Material Versatility</h3>
              <p className="text-foreground leading-relaxed">
                Bag-loading conveyors can also load bags containing sand or gravel.
              </p>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Benefits of Cement Conveyors
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Operational Benefits</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Increased efficiency and speed</li>
                <li>• Reduced manual labor requirements</li>
                <li>• Continuous material flow</li>
                <li>• Improved workplace safety</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Economic Benefits</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Significant cost savings</li>
                <li>• Reduced transportation costs</li>
                <li>• Lower maintenance requirements</li>
                <li>• Higher productivity levels</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Applications */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Cement Conveyor Applications
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Raw Material Handling</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Limestone transport</li>
                <li>• Clay handling</li>
                <li>• Iron ore movement</li>
                <li>• Gypsum transport</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Production Process</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Kiln feeding</li>
                <li>• Clinker transport</li>
                <li>• Grinding operations</li>
                <li>• Blending processes</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Finished Product</h3>
              <ul className="space-y-2 text-foreground">
                <li>• Cement bag loading</li>
                <li>• Bulk cement handling</li>
                <li>• Storage operations</li>
                <li>• Shipping and dispatch</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Selection Tips */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Tips for Choosing Cement Conveyors
          </h2>
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold text-primary mb-3">Technical Considerations</h3>
                <ul className="space-y-2 text-foreground">
                  <li>• Material capacity requirements</li>
                  <li>• Belt width and speed specifications</li>
                  <li>• Environmental conditions</li>
                  <li>• Dust control requirements</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-primary mb-3">Operational Factors</h3>
                <ul className="space-y-2 text-foreground">
                  <li>• Plant layout and space constraints</li>
                  <li>• Maintenance accessibility</li>
                  <li>• Power requirements</li>
                  <li>• Safety compliance standards</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Conclusion */}
        <div className="mb-8 bg-bg3 rounded-lg p-6">
          <h2 className="text-3xl font-bold mb-6">Conclusion</h2>
          <p className="text-lg leading-relaxed text-foreground">
            Cement conveyors have revolutionized the cement industry by providing efficient, cost-effective solutions for material handling throughout the production process. From raw material transport to finished product loading, these systems enhance productivity while reducing operational costs and improving workplace safety in cement manufacturing facilities.
          </p>
        </div>
      </main>

      {/* CTA Section */}
      <BlogCTA />
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default CementConveyor;
