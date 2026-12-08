import React from 'react';
import { Helmet } from 'react-helmet-async';
import ProductLayout from '../../components/ProductLayout';
import ReusablePricingCards from '../../components/ReusablePricingCards';

const TruckLoaderPrice = () => {
  // Simple data array with exactly 4 keys: video, image, header, items
  const pricingData = [
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Truck-Loading-Conveyor-1.mp4",
        "image": null,
        "header": "Truck Loader Price Starting From 2,50,000",
        "items": [
            "Material Moved : Bags",
            "Design : Ground Level Mobile Truck Loader Conveyor",
            "Type : Multi V Rubber Conveyor Belt",
            "Frequency : 50HZ",
            "Material used to build : Mild Steel",
            "Capacity : 1200 Bags / Hour ++",
            "Maxweight of material in Kg : 50 Kg",
            "Material moved : Polymer Granules",
            "Phase : 3",
            "Truck side boom length in Meters : 3.5 Meter",
            "Outside truck boom length in Meters : 2.5 meter",
            "Movement System : Hydraulic for truck side boom up and down movement 1.8 meter to 3.5 meter",
            "Total Length (meter) : 6 meter",
            "Voltage : 440",
            "Client description : Polymer Granule Bags",
            "Client Problem : Time and Labour Saved with speed obtained in loading of trucks",
            "Labour Saved: 6",
            "Testimonial: The Ground Level Mobile Truck Loader Conveyor revolutionized our workflow, providing unparalleled efficiency and flexibility in material handling – a game-changer for our operations!",
            "Supply Address : Bardoli road, Palsana Surat, Gujrat, India - 394315"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Vivian-Conveyors-Truck-Loading-Conveyor-1.mp4",
        "image": null,
        "header": "Truck Loader Price Starting From  2,75,000",
        "items": [
            "Material Moved : Bags",
            "Design : Ground Level Mobile Truck Loader Conveyor",
            "Type : Multi V Rubber Conveyor Belt",
            "Frequency : 50HZ",
            "Material used to build : Mild Steel",
            "Capacity : 1200 Bags / Hour ++",
            "Maxweight of material in Kg : 50 Kg",
            "Material moved : Maize",
            "Phase : 3",
            "Truck side boom length in Meters : 5 Meter",
            "Outside truck boom length in Meters : 3 meter",
            "Movement System : Hydraulic for truck side boom up and down movement 2 meter to 4 meter",
            "Total Length (meter) : 8 meter",
            "Voltage : 440",
            "Client description : Maize Grain Bags",
            "Client Problem : Time and Labour Saved with speed obtained in loading of trucks",
            "Labour Saved: 6",
            "Testimonial : The Ground Level Mobile Truck Loader Conveyor exceeded our expectations, streamlining our logistics with unmatched precision and speed",
            "Supply Address : Rau, Indore, Madhya Pradesh, India - 453331"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Truck-Loader-_-Unloader-Barbed-Wire.mp4",
        "image": null,
        "header": "Truck Loader Price Starting From 3,00,000",
        "items": [
            "Material Moved : Bundles",
            "Design : Ground Level Mobile Truck Loader Conveyor",
            "Type : Slat and Chain Conveyor",
            "Frequency : 50HZ",
            "Material used to build : Mild Steel",
            "Capacity : 800 Bundles / Hour ++",
            "Max weight of material in Kg : 30 Kg",
            "Material moved : Barbed Wire",
            "Phase : 3",
            "Truck side boom length in Meters : 3 Meter",
            "Outside truck boom length in Meters : 3 meter",
            "Movement System : Hydraulic for truck side boom up and down movement 1.8 meter to 3.5 meter",
            "Total Length (meter) : 6 meter",
            "Voltage : 440",
            "Client description : Barbed Wire Bundle",
            "Client Problem : Time and Labour Saved with speed obtained in loading of trucks",
            "Labour Saved: 6",
            "Testimonial : Effortless loading made possible! The Ground Level Mobile Truck Loader Conveyor is a must-have for any operation seeking seamless material handling solutions",
            "Jamshedpur, Jharkhand, India 831008"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Cement-Bag-Truck-Loading.mp4",
        "image": null,
        "header": "Truck Loader Price Starting From 3,00,000",
        "items": [
            "Material Moved : Cement Bag Loading Conveyor",
            "Design : Ground Level Mobile Truck Loader Conveyor",
            "Type : Multi V Rubber Conveyor Belt",
            "Frequency : 50HZ",
            "Material used to build : Mild Steel",
            "Capacity : 1200 Bags / Hour ++",
            "Max weight of material in Kg : 50 Kg",
            "Material moved : Cement bags",
            "Phase : 3",
            "Truck side boom length in Meters : 4 Meter",
            "Outside truck boom length in Meters : 3 meter",
            "Movement System : Hydraulic for truck side boom up and down movement 1.8 meter to 3.8 meter",
            "Total Length (meter) : 7 meter",
            "Voltage : 440",
            "Client description : Cement Bags",
            "Client Problem : Time and Labour Saved with speed obtained in loading of trucks",
            "Labour Saved: 6",
            "Testimonial : Our productivity soared with the Ground Level Mobile Truck Loader Conveyor, a reliable and innovative solution that transformed our loading processes",
            "Rajrajeshwarinagar, Bengaluru, Karnataka, India - 560056"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-8.mp4",
        "image": null,
        "header": "Truck Loader Price Starting From 3,00,000",
        "items": [
            "Material Moved : Liquor Boxes",
            "Design : Ground Level Mobile Truck Loader Conveyor",
            "Type : Rough Top Rubber Conveyor Belt",
            "Frequency : 50HZ",
            "Material used to build : Mild Steel",
            "Capacity : 800 boxes / Hour ++",
            "Max weight of material in Kg : 50Kg",
            "Material moved : Rum Bottle Boxes",
            "Phase : 3",
            "Truck side boom length in Meters : 5 Meter",
            "Outside truck boom length in Meters : 3 meter",
            "Movement System : Hydraulic for truck side boom up and down movement 1.8 meter to 3.5 meter",
            "Total Length (meter) : 8 meter",
            "Voltage : 440",
            "Client description : Alcohol Bottle Boxes",
            "Client Problem : Time and Labour Saved with speed obtained in loading of trucks",
            "Labour Saved: 6",
            "Testimonial : The Ground Level Mobile Truck Loader Conveyor's design flawlessly balances convenience and performance, making it an indispensable tool for our daily operations",
            "SanJose, Margaon Industrial Estate, Goa, India - 403709"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Whiskey-conveyor.mp4",
        "image": null,
        "header": "Truck Loader Price Starting From 3,00,000",
        "items": [
            "Material Moved : Alcohol Bottle Boxes",
            "Design : Ground Level Mobile Truck Loader Conveyor",
            "Type : Rough Top Rubber Conveyor Belt",
            "Frequency : 50HZ",
            "Material used to build : Mild Steel",
            "Capacity : 800 boxes / Hour ++",
            "Max weight of material in Kg : 50Kg",
            "Material moved : Whiskey Bottle Boxes",
            "Phase : 3",
            "Truck side boom length in Meters : 5 Meter",
            "Outside truck boom length in Meters : 3 meter",
            "Movement System : Hydraulic for truck side boom up and down movement 1.8 meter to 3.5 meter",
            "Total Length (meter) : 8 meter",
            "Voltage : 440",
            "Client description : Alcohol Bottle Boxes",
            "Client Problem : Time and Labour Saved with speed obtained in loading of trucks",
            "Labour Saved: 6",
            "Testimonial : Our team is impressed with the Ground Level Mobile Truck Loader Conveyor – a versatile, time-saving device that elevates our material handling capabilities",
            "Industrial Estate, Cuncolim, Cavorem, Goa, India - 403703"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/truck-loader-1-1.mp4",
        "image": null,
        "header": "Truck Loader Price Starting From 3,25,000",
        "items": [
            "Material Moved : Wall Putty Bags",
            "Design : Platform Level Mobile Truck Loader Conveyor",
            "Type : Multi V Rubber Conveyor Belt",
            "Frequency : 50HZ",
            "Material used to build : Mild Steel",
            "Capacity : 1200 bags / Hour ++",
            "Max weight of material in Kg : 50Kg",
            "Material moved : Paint Bags",
            "Phase : 3",
            "Truck side boom length in Meters : 5 Meter",
            "Outside truck boom length in Meters : 3 meter",
            "Movement System : Hydraulic for truck side boom up and down movement 1.5 meter to 2.5 meter",
            "Total Length (meter) : 8 meter",
            "Voltage : 440",
            "Client description : Paint Bags",
            "Client Problem : Time and Labour Saved with speed obtained in loading of trucks",
            "Labour Saved: 6",
            "Testimonial : The Platform Level Mobile Truck Loader Conveyor is a true game-changer, offering a seamless and adaptable solution for our evolving material handling needs",
            "Sipcot, Industrial Complex, Kudikadu, Cuddalore, Tamilnadu, India -607005"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2024/11/WhatsApp-Video-2024-11-11-at-14.15.56.mp4",
        "image": null,
        "header": "Truck Loader Price Starting From 3,00,000",
        "items": [
            "Material Moved : Oil Tin",
            "Design : Ground Level Mobile Truck Loader Conveyor",
            "Type : Rubber Conveyor Belt",
            "Frequency : 50HZ",
            "Material used to build : Mild Steel",
            "Capacity : 800 tins / Hour ++",
            "Max weight of material in Kg : 50Kg",
            "Material moved : Oil Tin",
            "Phase : 3",
            "Truck side boom length in Meters : 5 Meter",
            "Outside truck boom length in Meters : 3 meter",
            "Movement System : Hydraulic for truck side boom up and down movement 1.5 meter to 3.5 meter",
            "Total Length (meter) : 8 meter",
            "Voltage : 440",
            "Client description : Oil Cans",
            "Client Problem : Time and Labour Saved with speed obtained in loading of trucks",
            "Labour Saved: 6",
            "Testimonial : The Ground Level Mobile Truck Loader Conveyor - where innovation meets efficiency, transforming our loading process into a smooth and hassle-free experience",
            "Old Dhule Road, Shivaji Nagar, Jalgaon, Maharashtra, India - 425001"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-9.mp4",
        "image": null,
        "header": "Truck Loader Price Starting From 3,25,000",
        "items": [
            "Material Moved : Doc Oil Cake",
            "Design : Ground Level Mobile Truck Loader Conveyor",
            "Type : Multi V Rubber Conveyor Belt",
            "Frequency : 50HZ",
            "Material used to build : Mild Steel",
            "Capacity : 1200 Bags / Hour ++",
            "Max weight of material in Kg : 50Kg",
            "Material moved : DOC Bag",
            "Phase : 3",
            "Truck side boom length in Meters : 5 Meter",
            "Outside truck boom length in Meters : 3 meter",
            "Movement System : Hydraulic for truck side boom up and down movement 2 meter to 34 meter",
            "Total Length (meter) : 8 meter",
            "Voltage : 440",
            "Client description : De Oiled Cake Bag",
            "Client Problem : Time and Labour Saved with speed obtained in loading of trucks",
            "Labour Saved: 6",
            "Testimonial : Efficient, user-friendly, and indispensable – the Ground Level Mobile Truck Loader Conveyor has become the cornerstone of our logistics success story.",
            "Baroni, Rajasthan, India - 304021"
        ]
    }
]

  return (
    <ProductLayout>
      <Helmet>
        <title>Truck Loader Price | Vivian Conveyors</title>
        <meta name="description" content="Truck loader price starting from 2,50,000–3,25,000 (Negotiable). Real customer case studies with videos for bags, boxes, oil tins, barbed wire, cement and more." />
        <meta name="keywords" content="Truck Loader Price, Truck Loader cost, Buy Truck Loader" />
      </Helmet>
      <main className="pt-16 bg-background">
        <ReusablePricingCards 
          data={pricingData}
          title="Truck Loader Pricing"
          subtitle="Real customer case studies with videos. Choose from ground-level, platform-level, or mobile configurations for various materials."
        />
      </main>
    </ProductLayout>
  );
};

export default TruckLoaderPrice;
