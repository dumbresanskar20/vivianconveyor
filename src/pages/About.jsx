import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Award, Globe, Cog } from "lucide-react";

const About = () => {
  const navigate = useNavigate();

  const handleProductsClick = () => {
    navigate('/');
    setTimeout(() => {
      const element = document.querySelector('#products');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleContactClick = () => {
    navigate('/contact');
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Leader in manufacturing of conveyors - Vivian Conveyors India</title>
        <meta name="description" content="We use latest technology in delivering finest possible conveyors. Consistently improving product and services. Dominant player in wagon loading conveyors." />
        <meta name="keywords" content="Vivian Conveyors" />
      </Helmet>
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-bg2 via-bg2 to-bg2 py-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            About <span className="text-red-500 font-bold">vivian</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Over 30 years of excellence in conveyor manufacturing and material handling solutions
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Company Story */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <div className="prose prose-lg text-muted-foreground space-y-4">
                <p>
                  The name <span className="font-bold text-[#E93535]">vivian</span> is derived from the initials of our founder, 
                  Mr. Vaibhav Vinayak Naik. Under the dynamic leadership of Mr. Akshay Vaibhav Naik, our Director, {' '}
                  <span className="text-red-500 font-bold">vivian</span>{' '}
              <span className="text-gray-900 dark:text-gray-800">conveyors</span> Pvt. Ltd. is driven by a clear vision - to become a market leader in the design 
                  and manufacturing of advanced conveyor systems.
                </p>
                <p>
                  For over 30 years, <span className="font-bold text-[#E93535]">vivian</span> has been a trusted name in the conveyor manufacturing industry, having 
                  successfully supplied more than 10,000 conveyor units across various sectors. Today, we are 
                  recognised as one of the dominant players and prominent exporters of conveyor solutions, both 
                  in India and globally.
                </p>
              </div>
            </div>
            <div className="bg-card p-8 rounded-2xl">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#E93535] mb-2">30+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#E93535] mb-2">10,000+</div>
                  <div className="text-sm text-muted-foreground">Units Supplied</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#E93535] mb-2">15+</div>
                  <div className="text-sm text-muted-foreground">Countries Served</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#E93535] mb-2">100%</div>
                  <div className="text-sm text-muted-foreground">Customer Satisfaction</div>
                </div>
              </div>
            </div>
          </div>

          {/* Our Offerings */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Our Offerings</h2>
            <p className="text-lg text-muted-foreground text-center mb-12 max-w-4xl mx-auto">
              <span className="font-bold text-[#E93535]">vivian</span> specialises in delivering tailored conveyor systems to meet a broad spectrum of customer requirements. 
              Our product range includes:
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                'Standard Conveyors',
                'Truck Loading Conveyor',
                'Mobile Conveyors',
                'Telescopic Conveyors',
                'Bag Stacker Conveyor',
                'Multi-Utility Conveyor',
                'MUC Conveyor',
                'Butterfly Conveyor',
                'Bucket Elevators',
                'Screw Conveyor',
                'Vertical Conveyor',
                'SPMs (Special Purpose Machines)',
                'Accessories and Automation Integrations'
              ].map((product, index) => (
                <div key={index} className="bg-card p-6 rounded-lg border border-border hover:border-[#E93535] transition-colors">
                  <div className="flex items-center">
                    <Cog className="text-[#E93535] mr-3" size={20} />
                    <span className="font-medium text-foreground">{product}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 bg-muted p-6 rounded-lg">
              <p className="text-muted-foreground text-center">
                We also offer solutions for bulk material handling, serving industries that process a wide range of materials, 
                including seeds, grains, aggregates, and minerals.
              </p>
            </div>
          </div>

          {/* Innovation & Excellence */}
          <div className="mb-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="bg-card p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <Award className="text-[#E93535] mr-4" size={32} />
                  <h3 className="text-2xl font-bold text-foreground">Innovation & Excellence</h3>
                </div>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    At <span className="font-bold text-[#E93535]">vivian</span>, we foster a culture of continuous improvement and technical innovation. Our team of 
                    skilled professionals is dedicated to utilising the latest technology to deliver superior, 
                    reliable, and efficient conveyor systems that meet the evolving demands of the market.
                  </p>
                  <p>
                    With robust in-house resources and technical capabilities, Team <span className="font-bold text-[#E93535]">vivian</span> ensures each project 
                    is executed with precision, from concept to commissioning.
                  </p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Users className="text-[#E93535] mr-4 mt-1" size={24} />
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Expert Team</h4>
                    <p className="text-muted-foreground">
                      Skilled professionals dedicated to delivering superior conveyor solutions
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Globe className="text-[#E93535] mr-4 mt-1" size={24} />
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Global Reach</h4>
                    <p className="text-muted-foreground">
                      Prominent exporters serving customers across multiple countries
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Cog className="text-[#E93535] mr-4 mt-1" size={24} />
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Latest Technology</h4>
                    <p className="text-muted-foreground">
                      Utilizing cutting-edge technology for reliable and efficient systems
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-[#E93535]/10 to-[#E93535]/5 p-12 rounded-2xl">
            <h3 className="text-3xl font-bold text-foreground mb-4">Explore Our Solutions</h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              To see our diverse range of conveyor systems in action, explore our products and media sections.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-[#E93535] hover:bg-[#E93535]/90 px-8 py-3"
                onClick={handleProductsClick}
              >
                <ArrowRight className="mr-2" size={20} />
                View Products
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="px-8 py-3"
                onClick={handleContactClick}
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop scrollOnMount={true} />
    </div>
  );
};

export default About;
