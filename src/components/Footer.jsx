import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Youtube, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  const location = useLocation();

  const handleHashClick = (e, hash) => {
    e.preventDefault();
    
    // If we're already on the home page, just scroll
    if (location.pathname === '/') {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      // Navigate to home page with hash
      window.location.href = `/${hash}`;
    }
  };

  return (
    <footer className="bg-gradient-to-b from-secondary/20 to-background border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                <span className="text-[#E93535] font-bold">vivian</span>{' '}
                <span className="text-foreground">conveyors</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed max-w-md">
                Leading manufacturer and exporter of material handling automation solutions. 
                We specialize in conveyor systems for distribution centers, warehouses, factories, 
                ports, and processing plants worldwide.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center text-muted-foreground">
                <Phone className="text-[#E93535] mr-3" size={18} />
                <span><a href="tel:+91 9011663322">+91 9011663322</a> / <a href="tel:+91 9822663322">+91 9822663322</a></span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <Mail className="text-[#E93535] mr-3" size={18} />
                <span><a href="mailto:momama@vivianindia.com">momama@vivianindia.com</a> / <a href="mailto:akshay@vivianindia.com">akshay@vivianindia.com</a></span>
              </div>
              <div className="flex items-start text-muted-foreground">
                <MapPin className="text-[#E93535] mr-3 mt-1" size={18} />
                <span>Vivian House, Plot No. A9, Survey 261, Golden Horizon, Pirangut Road, Bhugaon, PUNE 412115 (Mah) INDIA</span>
              </div>
            </div>

            <div className="flex space-x-4">
              <a 
                href="https://www.youtube.com/channel/UCryBIrQLxs_iROwW4yTXYsg/featured" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button variant="outline" size="icon" className="hover:border-[#E93535] hover:text-[#E93535] flex items-center justify-center">
                  <Youtube size={18} />
                </Button>
              </a>
              <a 
                href="https://www.linkedin.com/in/vivian-conveyors-53814831b/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button variant="outline" size="icon" className="hover:border-[#E93535] hover:text-[#E93535] flex items-center justify-center">
                  <Linkedin size={18} />
                </Button>
              </a>
              <a 
                href="https://www.instagram.com/vivianindiaconveyors/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button variant="outline" size="icon" className="hover:border-[#E93535] hover:text-[#E93535] flex items-center justify-center">
                  <Instagram size={18} />
                </Button>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
            <div className="space-y-3">
              <Link to="/" className="block text-muted-foreground hover:text-[#E93535] transition-colors duration-300">
                Home
              </Link>
              <Link to="/about" className="block text-muted-foreground hover:text-[#E93535] transition-colors duration-300">
                About
              </Link>
              <a 
                href="/#products" 
                onClick={(e) => handleHashClick(e, '#products')}
                className="block text-muted-foreground hover:text-[#E93535] transition-colors duration-300 cursor-pointer"
              >
                Products
              </a>
              <a 
                href="/#industries" 
                onClick={(e) => handleHashClick(e, '#industries')}
                className="block text-muted-foreground hover:text-[#E93535] transition-colors duration-300 cursor-pointer"
              >
                Industries
              </a>
              <Link to="/contact" className="block text-muted-foreground hover:text-[#E93535] transition-colors duration-300">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-6 hidden">
            <h4 className="text-lg font-semibold text-foreground">Our Services</h4>
            <div className="space-y-3">
              {[
                'Conveyor Design',
                'Installation',
                'Maintenance',
                'Technical Support',
                'Custom Solutions'
              ].map((service) => (
                <div key={service} className="text-muted-foreground">
                  {service}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border/40 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-muted-foreground text-sm">
              © 2025 Vivian Conveyors Pvt. Ltd. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy-policy" className="text-muted-foreground hover:text-[#E93535] transition-colors duration-300">
                Privacy Policy
              </Link>
              {/* <a href="#" className="text-muted-foreground hover:text-[#E93535] transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-muted-foreground hover:text-[#E93535] transition-colors duration-300">
                Cookie Policy
              </a> */}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;