import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import VideoPreview from '../components/VideoPreview';
import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink, Play, Award, Newspaper, Users, Star } from "lucide-react";

const SpecialPurposeConveyor = () => {
  const pressLinks = [
    {
      title: "The Indian Express",
      description: "Conveyer belt machine for Ganesh Visarjan gains attention for innovative approach to religious celebrations",
      url: "https://indianexpress.com/article/trending/trending-in-india/conveyer-belt-machine-for-ganesh-visarjan-8136466/",
      publication: "Indian Express"
    },
    {
      title: "Times Now News",
      description: "Viral Video: Maharashtra's Kolhapur introduces conveyor belt for Ganpati Visarjan",
      url: "https://www.timesnownews.com/videos/viral-videos/viral-video-maharashtras-kolhapur-introduces-conveyor-belt-for-ganpati-visarjan-video-94010153",
      publication: "Times Now"
    },
    {
      title: "Free Press Journal",
      description: "Watch: Conveyor belt technology used for Ganpati Visarjan in Kolhapur",
      url: "https://www.freepressjournal.in/viral/watch-conveyor-belt-technology-used-for-ganpati-visarjan-in-kolhapur",
      publication: "Free Press Journal"
    }
  ];

  const features = [
    {
      icon: <Award className="text-primary" size={24} />,
      title: "Custom Engineering",
      description: "Specially designed conveyor systems for unique applications and challenging requirements"
    },
    {
      icon: <Users className="text-primary" size={24} />,
      title: "Cultural Innovation",
      description: "Innovative solutions for religious and cultural events, ensuring safety and efficiency"
    },
    {
      icon: <Star className="text-primary" size={24} />,
      title: "Media Recognition",
      description: "Featured in national media for groundbreaking applications in unconventional scenarios"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-bg2 via-bg2 to-bg2 py-24 pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-8">
            Special Purpose <span className="text-primary">Conveyors</span>
          </h1>
          <p className="text-2xl text-muted-foreground max-w-4xl mx-auto">
            Innovative conveyor solutions for unique applications and unconventional material handling challenges
          </p>
        </div>
      </section>
        {/* Video Gallery Section */}
              <section className="py-4 bg-bg2">
                
                  <div className="flex justify-center">
                    {[
                     "https://vivianconveyors.in/wp-content/uploads/2025/04/Amazing-_-Ganpati-Visarjan-using-Conveyor-belt.mp4"
                    ].map((videoUrl, index) => (
                      <div key={index} className="bg-card rounded-lg overflow-hidden border border-border hover:border-primary transition-colors duration-300 relative w-full max-w-4xl h-96">
                        <VideoPreview
                          video={videoUrl}
                          image="https://cdn-ildepmh.nitrocdn.com/urwRYULOIQxxJuPXPJHqahypnwpnhLsv/assets/images/optimized/rev-38a090e/https://vivianconveyors.in/wp-content/uploads/2024/01/telescopic-conveyor.jpeg"
                          alt={`Special Purpose Conveyor Video ${index + 1}`}
                          className="w-full h-full object-cover"
                          videoStart={3}
                          videoEnd={8}
                        />
                      </div>
                    ))}
                  
                </div>
              </section>
      
      {/* Press Coverage Section */}
      <section className="py-12 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Newspaper className="text-primary mr-3" size={32} />
              <h2 className="text-4xl font-bold text-foreground">Press Coverage</h2>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our innovative conveyor solutions have captured national media attention for their unique applications
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {pressLinks.map((article, index) => (
              <div key={index} className="bg-card p-6 rounded-lg border border-border hover:border-primary transition-all duration-300 group">
                <div className="flex items-center mb-3">
                  <Newspaper className="text-primary mr-2" size={20} />
                  <span className="text-sm font-medium text-primary">{article.publication}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {article.description}
                </p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full group-hover:bg-primary group-hover:text-white transition-colors"
                  onClick={() => window.open(article.url, '_blank')}
                >
                  Read Article <ExternalLink size={14} className="ml-2" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-8 text-center">Special Applications</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-xl font-semibold text-foreground mb-3">Religious & Cultural Events</h3>
              <p className="text-muted-foreground leading-relaxed text-base">
                Custom conveyor systems designed for religious ceremonies and cultural celebrations, ensuring 
                safety, efficiency, and respect for traditional practices.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-xl font-semibold text-foreground mb-3">Unique Material Handling</h3>
              <p className="text-muted-foreground leading-relaxed text-base">
                Specialized solutions for unconventional materials and challenging environments where standard 
                conveyors cannot operate effectively.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-xl font-semibold text-foreground mb-3">Custom Engineering Projects</h3>
              <p className="text-muted-foreground leading-relaxed text-base">
                Bespoke conveyor systems engineered from the ground up to meet specific client requirements 
                and unique operational challenges.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-xl font-semibold text-foreground mb-3">Emergency & Temporary Solutions</h3>
              <p className="text-muted-foreground leading-relaxed text-base">
                Rapid deployment conveyor systems for emergency situations, temporary installations, and 
                time-critical material handling needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">Have a Unique Conveyor Challenge?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our engineering team specializes in creating innovative solutions for the most challenging 
            material handling requirements. Let's discuss your special purpose conveyor needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => window.open('https://vivianconveyors.in/contact', '_blank')} size="lg" className="bg-primary hover:bg-primary/90 px-8 py-3">
              <ArrowRight className="mr-2" size={20} />
              Discuss Your Project
            </Button>
            <Button onClick={() => window.open('https://vivianconveyors.in/#products', '_blank')} variant="outline" size="lg" className="px-8 py-3">
              View All Solutions
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SpecialPurposeConveyor;
