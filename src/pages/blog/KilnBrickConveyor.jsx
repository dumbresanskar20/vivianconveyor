import React from 'react';
import { Link } from 'react-router-dom';
import BlogCTA from '../../components/BlogCTA';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import VideoPlayer from '../../components/VideoPlayer';

const KilnBrickConveyor = () => {
  return (
    <div className="min-h-screen bg-bg2 text-foreground">
      <Navbar />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-32">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <div className="flex items-center space-x-2 text-sm text-foreground">
            <Link to="/" className="hover:text-red-500 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-red-500 transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="text-red-500">Kiln Brick Conveyor</span>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Kiln Brick Conveyor</h1>
          <div className="flex items-center space-x-4 text-muted-foreground mb-6">
            <span>September 2, 2025</span>
            <span>•</span>
            <span>15 min read</span>
            <span>•</span>
            <span className="bg-white px-2 py-1 rounded text-xs">Manufacturing Equipment</span>
            <span className="bg-white px-2 py-1 rounded text-xs">📹 Video</span>
          </div>
        </div>

        {/* Video Section */}
        <div className="mb-8">
          <div className="bg-bg3 p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-primary mb-4">Kiln Brick Conveyor in Action</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <VideoPlayer 
                src="https://vivianconveyors.in/wp-content/uploads/2025/09/WhatsApp-Video-2025-09-01-at-11.05.09-1.mp4"
                title="Kiln Brick Conveyor Video 1"
                autoplay={true}
                muted={true}
                controls={true}
              />
              <VideoPlayer 
                src="https://vivianconveyors.in/wp-content/uploads/2025/09/WhatsApp-Video-2025-09-01-at-11.05.09.mp4"
                title="Kiln Brick Conveyor Video 2"
                autoplay={true}
                muted={true}
                controls={true}
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          <p className="text-lg text-foreground mb-6">
            A kiln brick conveyor is a material-handling system that transports green (unfired) or fired bricks into, through, and/or out of a tunnel or rotary kiln. It ensures controlled movement, spacing, orientation, and sometimes cooling of bricks while maintaining production rate and minimising damage.
          </p>

          <div className="bg-bg3 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-primary mb-4">Primary Functions</h2>
            <ul className="list-disc list-inside text-foreground space-y-2">
              <li>Feed bricks into the kiln uniformly and at controlled spacing</li>
              <li>Move bricks through different kiln zones (preheating, firing, cooling) at a set speed</li>
              <li>Maintain brick alignment and prevent tipping, chipping, or abrasion</li>
              <li>Remove fired bricks and transfer them to cooling, sorting, or packing stages</li>
            </ul>
          </div>

          <div className="bg-bg3 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-primary mb-4">Common Conveyor Types Used with Kilns</h2>
            <div className="space-y-4 text-foreground">
              <div>
                <h3 className="font-bold text-foreground mb-2">Belt Conveyor</h3>
                <p>Simple and robust; driven rollers move bricks. Often used for handling heavy loads and operating in high temperatures (with heat-resistant rollers).</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">Belt Conveyor with Special Heat-Resistant Belts</h3>
                <p>Used primarily for cooler zones or for moving bricks away from the kiln after cooling.</p>
              </div>
            </div>
          </div>

          <div className="bg-bg3 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-primary mb-4">Key Components</h2>
            <div className="space-y-4 text-foreground">
              <div>
                <h3 className="font-bold text-foreground mb-2">Drive Unit</h3>
                <p>Motor and gearbox sized for load, speed control, and duty cycle.</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">Frame and Supports</h3>
                <p>Rigid welded steel frame resistant to thermal expansion and vibration.</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">Conveying Surface</h3>
                <p>Belt & slider plates chosen for load, temperature, and abrasion resistance.</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">Controls</h3>
                <p>PLC or motor controllers for speed regulation, start/stop sequencing, sensors for presence, jam detection, and emergency stops.</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">Transfer/Loader/Unloader Interfaces</h3>
                <p>Mechanisms that move bricks between conveyors and kiln cars or loading stations (pushers, lifters, transfer plates).</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">Safety Devices</h3>
                <p>Guards, interlocks, light curtains, and e-stops.</p>
              </div>
            </div>
          </div>

          <div className="bg-bg3 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-primary mb-4">Materials & Design Considerations</h2>
            <div className="space-y-4 text-foreground">
              <div>
                <h3 className="font-bold text-foreground mb-2">High-Temperature Exposure</h3>
                <p>Use heat-resistant metals (such as stainless steel, heat-treated steel, or cast alloys) and ceramic components where direct flame or radiant heat is present.</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">Wear Resistance</h3>
                <p>Hardened surfaces, replaceable wear strips, and abrasion-resistant rollers or chains.</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">Thermal Expansion</h3>
                <p>Allowance in mounting and guides to avoid binding under temperature changes.</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">Brick Size and Weight</h3>
                <p>Conveyor pitch, roller spacing, and drive torque must match product dimensions and mass.</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">Production Rate</h3>
                <p>Conveyor speed, indexing frequency, and accumulation capacity set to meet throughput targets.</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">Dust and Debris Management</h3>
                <p>Sealed bearings, skirting, and dust extraction to avoid maintenance issues.</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">Corrosion and Atmosphere</h3>
                <p>Design for kiln atmosphere (oxidising/reducing) and potentially corrosive gases.</p>
              </div>
            </div>
          </div>

          <div className="bg-bg3 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-primary mb-4">Operational Modes & Control</h2>
            <div className="space-y-4 text-foreground">
              <div>
                <h3 className="font-bold text-foreground mb-2">Continuous</h3>
                <p>For tunnel kilns where bricks move steadily through zones.</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">Intermittent/Indexed</h3>
                <p>For shuttle or car kilns where precise alignment and dwell times are required.</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">Bidirectional</h3>
                <p>If bricks must be moved both into and out of the kiln in certain layouts.</p>
              </div>
            </div>
          </div>

          <div className="bg-bg3 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-primary mb-4">Maintenance & Troubleshooting</h2>
            <ul className="list-disc list-inside text-foreground space-y-2">
              <li>Routine lubrication and inspection of bearings, chains, and gearboxes</li>
              <li>Check and replace wear strips, rollers, and belts before failure</li>
              <li>Monitor drive motor temperature, vibration, and current draw for overload signs</li>
              <li>Inspect guiding rails and alignment to prevent brick jamming or tipping</li>
              <li>Maintain dust extraction and clean heat shields to prevent overheating</li>
            </ul>
          </div>

          <div className="bg-bg3 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-primary mb-4">Safety & Regulatory</h2>
            <ul className="list-disc list-inside text-foreground space-y-2">
              <li>Lockout/tagout procedures for maintenance</li>
              <li>Guards over moving parts and pinch points</li>
              <li>Emergency stop systems accessible along the conveyor</li>
              <li>Compliance with local machine safety and electrical codes</li>
            </ul>
          </div>

          <div className="bg-bg3 p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-primary mb-4">Typical Specifications (Example)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-foreground">
              <div>
                <p><strong>Capacity:</strong> 5,000–60,000 bricks/day (varies widely)</p>
                <p><strong>Conveyor speed:</strong> 0.05–1.0 m/s (typical; adjusted to dwell times)</p>
                <p><strong>Max brick weight:</strong> up to 20–50 kg each for heavy refractory bricks</p>
              </div>
              <div>
                <p><strong>Drive power:</strong> sized per load; from fractional kW up to tens of kW</p>
                <p><strong>Ambient/exposure temp rating:</strong> components selected for zones up to 1,200 °C (with ceramic/metal parts as required)</p>
              </div>
            </div>
          </div>
        </div>
        </div>
        <BlogCTA />
      </main>

      
      <Footer />
    </div>
  );
};

export default KilnBrickConveyor;
