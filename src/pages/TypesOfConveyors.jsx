import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from "@/components/ui/button";
import { ArrowRight, Settings, Truck, Package, Anchor, Cog, Factory, Zap, ChevronRight } from "lucide-react";

const TypesOfConveyors = () => {
  const conveyorTypes = [
    {
      title: "Telescopic Conveyor",
      description: "Telescopic conveyors are extensible conveyors with a base and removable boom designed to make accessing the interior of trucks simpler, quicker, and less costly. Because of our assortment of extension lengths and belt/roller widths, we can load and unload bulk products of various sizes from trailers, containers, and vehicles.",
      icon: <Settings className="text-[#E93535]" size={24} />,
      link: "/telescopic-conveyor"
    },
    {
      title: "Mobile Conveyor",
      description: "A mobile conveyor system is beneficial when there are no loading docks available. It is used in warehouses and other businesses to transport merchandise over long distances and in various orientations with little physical exertion. They often replace forklifts and other material-handling equipment, such as trolleys.",
      icon: <Truck className="text-[#E93535]" size={24} />,
      link: "/mobile-conveyor"
    },
    {
      title: "Barge Conveyor",
      description: "It is a form of barge-loading equipment that uses a conveyor belt to transfer bulk commodities. A single or several belt conveyors may be used to build a barge-loading conveyor system. The barge loading conveyor is essential in the bulk material handling business.",
      icon: <Anchor className="text-[#E93535]" size={24} />,
      link: "/barge-conveyor"
    },
    {
      title: "Conveyor Chute",
      description: "The chute conveyor is one of the least costly methods of material conveying. This is the simplest basic gravity-operated conveyor. A spiral chute may carry items between levels while taking up as little space as possible, while a chute conveyor can supply buildup in shipping regions.",
      icon: <Package className="text-[#E93535]" size={24} />,
      link: "/gravity-chute-conveyor"
    },
    {
      title: "Multi Utility Conveyor",
      description: "A Multi Utility Conveyor is a unique piece of equipment that can function as both a truck loader and a stacker. The height of both booms on this machine may be modified to meet the needs of the client. This conveyor is also known as a butterfly unit.",
      icon: <Cog className="text-[#E93535]" size={24} />,
      link: "/multi-utility-conveyor"
    },
    {
      title: "Tractor Conveyor",
      description: "Tractor conveyors have a conveyor mounted on a tractor. It helps in the mobility of conveyor and to provide power to the conveyor. Sometimes tractor-mounted conveyor also come for a different purpose. In it they run from a hopper in front of the tractor to an exit behind the tractor.",
      icon: <Factory className="text-[#E93535]" size={24} />,
      link: "/tractor-conveyor"
    },
    {
      title: "Bag Stacker Conveyor",
      description: "Bags stacker Conveyors may stack bags at different heights, from the floor to the ceiling. The bags will be unloaded from the trucks and placed on the conveyor, which will transfer them to the top of the stacking position. These conveyors are most often used in warehouse stockpiling.",
      icon: <Package className="text-[#E93535]" size={24} />,
      link: "/bag-stacker"
    },
    {
      title: "Truck Loader & Unloader Conveyor",
      description: "Truck loader conveyors may be adjusted in height to accommodate loading and unloading cargo to and from vehicles. Conveyors with hydraulic inclination are offered in our product lines. They also have an extended telescoping design to make loading and unloading simpler.",
      icon: <Truck className="text-[#E93535]" size={24} />,
      link: "/truck-loader"
    },
    {
      title: "Wagon Loading and Unloading Conveyor",
      description: "The movable wagon unloading system is intended for bulk material handling, such as handling loose grain, maize, etc. No extra pit is required to dump loose bulk material from bags into the hopper. The enclosed belt conveyor transports the majority of the loose grain to a tipper truck or hopper.",
      icon: <Factory className="text-[#E93535]" size={24} />,
      link: "/wagon-loading-unloading"
    },
    {
      title: "Chain Conveyors",
      description: "In chain conveyors, an endless chain is used to send power and push material down a trough or via connections to the chain. The chain crosses sprockets at either end of the trough. A chain conveyor may transport up to 90 meters (300 feet) of material.",
      icon: <Settings className="text-[#E93535]" size={24} />,
      link: "/chain-conveyor"
    }
  ];

  const specializedConveyors = [
    {
      title: "Chain Driven Live Roller Conveyor (CDLR)",
      description: "A CDLR is a roll-to-roll chain-driven live roller conveyor. A CDLR is a motorized conveyor with a big load capacity and a low cost that may be used to carry pallet loads, drums, and other containers. Because of its welded construction, chain-driven roller conveyors are sturdy and enough to survive the most severe conditions."
    },
    {
      title: "24V MDR Conveyors with Motorized Roller Conveyors",
      description: "Modern powered roller conveyor systems use motorized rollers mounted inside the conveyor frames. They are compact, quiet, and safe since they run on 24-volt DC energy. These conveyors are critical for moving packages in warehouses and distribution centers."
    },
    {
      title: "Conveyor Slats",
      description: "Slat conveyors are unending chains of separated slats linked together to carry goods. It may damage a belt owing to sharp edges or heavy weights. Electric motors drive them using reduction gears and sprockets."
    },
    {
      title: "Monorails and Motorized Overhead Conveyors",
      description: "A rail system that guides the chain using an I-beam or an enclosed track. A take-up unit draws the chain as it leaves the drive unit. A sprocket or caterpillar drive propels the chain. Parts are attached from the chain using load bars or other specific attachments."
    },
    {
      title: "Power and Free Conveyors",
      description: "The power and free conveyor is the workhorse of the conveyor product family. They are often used to transfer components from one phase of a manufacturing process to another. With Power and Free conveyors, product buffering along the conveyor path is also conceivable."
    },
    {
      title: "Over Under Conveyors",
      description: "An over-under conveyor is a working, asynchronous pallet conveyor for one-of-a-kind fixtures. It allows individual pallet placement for the exact pick and place of items without clutches or shutting down motors, as other systems do."
    },
    {
      title: "Gravity Roller Conveyors",
      description: "A gravity roller conveyor moves a product along rollers by using the weight of the load. Gravity conveyors are one of the simplest and least expensive materials handling systems. They work by allowing the object to roll along the top surface."
    },
    {
      title: "Power Conveyors",
      description: "A power conveyor is any conveyor that requires an external power source to function. Most power conveyors include slave sections that are likewise powered by the drive sections and drive sections that power the belt."
    },
    {
      title: "Cable Conveyor",
      description: "A 'Cable Conveyor' is a conveyor belt system that employs two infinite steel wires to operate and sustain the belt and its cargo. In contrast, in typical conveyor systems, the belt is supported by idler rollers over its entire length and operated by a set of driving rollers."
    },
    {
      title: "Bucket Conveyor",
      description: "Bucket conveyors move everything, including perishable commodities and thick bulk like coal. Products are carried and released without loss or damage. These conveyors are durable, sanitary stainless steel and designed for easy washdowns."
    },
    {
      title: "Screw Conveyor",
      description: "Screw conveyors, also known as auger conveyors, are pieces of industrial gear used to transport vast amounts of granular solids (such as powder, grains, or granules), semi-solids, liquids, and even non-flowing materials. A screw conveyor's [#E93535] component is a rotating screw shaft positioned inside a trough."
    },
    {
      title: "Haulage Conveyor",
      description: "A haulage conveyor is a distinct kind of chain conveyor. It tows, drags, or pushes masses of material using chains. Some users use cables instead of chains. Conveyors for transporting items move and need minimal maintenance."
    },
    {
      title: "Hydraulic Conveyors",
      description: "Hydraulic conveyors use water to transport products. Materials may be transported via pipelines or canals with flowing streams of water. The mining and construction industries use hydraulic conveyors to fill the land, deliver sand and water to mines, and dispose of ash and slag."
    },
    {
      title: "Pneumatic Conveyors",
      description: "Pneumatic conveyors use gas to transport products. Powdered and granular materials may be transported using pneumatic conveyors. A pneumatic conveyor is ideal for transporting non-sticky, dry goods while maintaining cleanliness and avoiding contamination."
    },
    {
      title: "Retractable Conveyor",
      description: "Retractable conveyors, retracting conveyors, or retractable tails are conveyor frames that may retract or extend. They are usually supported by slides or rails. This operation may be repeated every few seconds or seldom and with low precision."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-bg2 via-bg2 to-bg2 py-24 pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-8">
            Types of <span className="text-[#E93535]">Conveyors</span>
          </h1>
          <p className="text-2xl text-muted-foreground max-w-4xl mx-auto">
            Comprehensive guide to different conveyor systems for industrial and commercial material handling applications
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-8">
            <h2 className="text-4xl font-bold text-foreground mb-6">Introduction</h2>
            <div className="prose prose-xl text-muted-foreground space-y-6">
              <p className="text-lg leading-relaxed">
                Conveyors are strong mechanical devices that convey things from point A to point B. A conveyor is a must 
                if your firm travels products from one location to another.
              </p>
              <p className="text-lg leading-relaxed">
                Conveyors are stationary equipment that allows for the smooth transportation of goods. Conveyors are used 
                in both industrial and commercial contexts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Conveyor Types */}
      <section className="py-12 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-8 text-center">Main Conveyor Types</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {conveyorTypes.map((conveyor, index) => (
              <div key={index} className="bg-card p-6 rounded-lg shadow-sm border border-border hover:border-[#E93535] transition-all duration-300 group">
                <div className="flex items-center mb-4">
                  {conveyor.icon}
                  <h3 className="text-xl font-semibold text-foreground ml-3">{conveyor.title}</h3>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed text-base">
                  {conveyor.description}
                </p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full group-hover:bg-[#E93535] group-hover:text-white transition-colors"
                  onClick={() => window.location.href = conveyor.link}
                >
                  Learn More <ChevronRight size={16} className="ml-2" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Conveyors */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-8 text-center">Specialized Conveyor Systems</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {specializedConveyors.map((conveyor, index) => (
              <div key={index} className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-foreground mb-3">{conveyor.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-base">{conveyor.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-gradient-to-r from-[#E93535]/10 to-[#E93535]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">Need Help Choosing the Right Conveyor?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our experts can help you select the perfect conveyor system for your specific material handling requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => window.open('https://vivianconveyors.in/contact', '_blank')} size="lg" className="bg-[#E93535] hover:bg-[#E93535]/90 px-8 py-3">
              <ArrowRight className="mr-2" size={20} />
              Get Expert Consultation
            </Button>
            <Button onClick={() => window.open('https://vivianconveyors.in/#products', '_blank')} variant="outline" size="lg" className="px-8 py-3">
              View All Products
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TypesOfConveyors;
