import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Shield, Lock, Eye, FileText } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-bg2 via-bg2 to-bg2 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-primary/20 p-4 rounded-full">
              <Shield className="w-12 h-12 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Privacy <span className="text-primary">Policy</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your privacy is important to us. Learn how we collect, use, and protect your personal information.
          </p>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Introduction */}
          <div className="bg-card rounded-xl p-8 mb-8">
            <div className="flex items-start mb-6">
              <div className="bg-primary/20 p-3 rounded-lg mr-4">
                <Eye className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Our Commitment to Privacy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Vivian Conveyors is sensitive to privacy issues on the Internet and in general has no objection to the User accessing its website without providing any personal information. However, there are circumstances like those listed below, when Vivian Conveyors may request you to provide your personal information.
                </p>
              </div>
            </div>
          </div>

          {/* Collection of Personal Information */}
          <div className="bg-card rounded-xl p-8 mb-8">
            <div className="flex items-start mb-6">
              <div className="bg-primary/20 p-3 rounded-lg mr-4">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Collection of Personal Information for Propagating Business</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    In some circumstances, Vivian Conveyors may request for some personal information from you, like your name, e-mail address, company name, or telephone number. You are at liberty to respond or not to respond to these inquiries and any and all information provided is strictly voluntary.
                  </p>
                  <p>
                    Vivian Conveyors uses this information to get valuable feedback from your experience on our Web site. In addition, Vivian Conveyors may also use your personal information for its other business purposes or in order to help serve you better, be it by informing you of new services, products, alliances etc. that could help you in your business.
                  </p>
                  <p>
                    You shall not claim that any information which is voluntary posted by you on this web-site is confidential and/or proprietary.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Your Rights and Choices */}
          <div className="bg-card rounded-xl p-8 mb-8">
            <div className="flex items-start mb-6">
              <div className="bg-primary/20 p-3 rounded-lg mr-4">
                <Lock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Your Rights and Choices</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    In general, you can visit our site without disclosing any personal information. However, there are areas of this site that require this information to complete certain functions, and may not be available to those choosing not to reveal the information requested.
                  </p>
                  <p>
                    You recognize and understand that there is no compulsion on you to provide us with your personal information and any and all personal information provided by you to us is with your full consent, own volition and desire to provide such personal information.
                  </p>
                  <p>
                    You also understand that we are under no obligation to verify the source from which the personal information about you is provided to us, and they are deemed to be provided by you.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Policy Updates */}
          <div className="bg-primary/10 border border-primary/20 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Policy Updates</h2>
            <p className="text-muted-foreground leading-relaxed">
              Vivian Conveyors reserves the right to change, modify, or update this statement at any time without notice. We encourage you to review this privacy policy periodically to stay informed about how we are protecting your information.
            </p>
          </div>

          {/* Contact Information */}
          <div className="text-center mt-12 pt-8 border-t border-border">
            <h3 className="text-xl font-bold text-foreground mb-4">Questions About Our Privacy Policy?</h3>
            <p className="text-muted-foreground mb-6">
              If you have any questions or concerns about our privacy policy, please don't hesitate to contact us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:momama@vivianindia.com" 
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                Email Us
              </a>
              <a 
                href="/contact" 
                className="inline-flex items-center justify-center px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors"
              >
                Contact Page
              </a>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
