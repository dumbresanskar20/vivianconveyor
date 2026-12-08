import React from 'react';
import { Helmet } from 'react-helmet-async';
import ProductLayout from '../../components/ProductLayout';
import ReusablePricingCards from '../../components/ReusablePricingCards';

const MobileConveyorPrice = () => {
  // Simple data array with exactly 4 keys: video, image, header, items
  const pricingData = [
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-10.mp4",
        "image": null,
        "header": "Mobile Conveyor Price Starting From 1,85,000",
        "items": [
            "Material Moved : Bag",
            "Design : Flat Mobile",
            "Type Belt : Rubber Belt",
            "Belt Width : 500 mm",
            "Frequency : 50 Hz",
            "Material used to build : Mild Steel",
            "Capacity : 1000 Bag / hour",
            "Maxweight of material in Kg : 60 / meter",
            "Material moved : Detergent Bags",
            "Phase : 3",
            "Boom Length : 4",
            "Movement System  : Centre wheels",
            "Voltage : 440",
            "Labour Saved : 4",
            "Supply Address : Amravati Road, Guntur, Andhra Pradesh, India 522016"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-11.mp4",
        "image": null,
        "header": "Mobile Conveyor Price Starting From 2,25,000",
        "items": [
            "Material Moved : Chilli Bags",
            "Design : Flat Mobile",
            "Type Belt : Rubber Belt",
            "Belt Width : 750 mm",
            "Frequency : 50 Hz",
            "Material used to build : Mild Steel",
            "Capacity : 1000 Bag / hour",
            "Maxweight of material in Kg : 60 / meter",
            "Material moved : Spice bags",
            "Phase : 3",
            "Boom Length : 7",
            "Movement System  : Castor wheels",
            "Voltage : 440",
            "Labour Saved : 10",
            "Supply Address : 19, MIDC Jalgaon, Maharashtra, India 425003"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-12.mp4",
        "image": null,
        "header": "Mobile Conveyor Price Starting From 2,00,000",
        "items": [
            "Material Moved : Dal Bags",
            "Design : Flat Mobile",
            "Type Belt : Rubber Belt",
            "Belt Width : 650 mm",
            "Frequency : 50 Hz",
            "Material used to build : Mild Steel",
            "Capacity : 1000 Bag / hour",
            "Maxweight of material in Kg : 60 / meter",
            "Material moved : Besan Bags",
            "Phase : 3",
            "Boom Length : 6",
            "Movement System  : Center wheels",
            "Voltage : 440",
            "Labour Saved : 4",
            "Supply Address : Plot 14, GIDC, Chhatral, Gujrat, India- 382729"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Mobile-Conveyor-1.mp4",
        "image": null,
        "header": "Mobile Conveyor Price Starting From 2,00,000",
        "items": [
            "Material Moved : Gelatin bags",
            "Design : Flat Mobile",
            "Type Belt : Rubber Belt",
            "Belt Width : 650 mm",
            "Frequency : 50 Hz",
            "Material used to build : Mild Steel",
            "Capacity : 1000 Bag / hour",
            "Maxweight of material in Kg : 60 / meter",
            "Material moved : Gelatin Edible Bag",
            "Phase : 3",
            "Boom Length : 6",
            "Movement System  : Center wheels",
            "Voltage : 440",
            "Labour Saved : 6",
            "Supply Address : Industrial estate, GIDC, Vapi, Gujrat, India 396191"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Mobile-Conveyor-2-1.mp4",
        "image": null,
        "header": "Mobile Conveyor Price Starting From 2,25,000",
        "items": [
            "Material Moved : Maida Bags",
            "Design : Flat Mobile",
            "Type Belt : Rubber Belt",
            "Belt Width : 650 mm",
            "Frequency : 50 Hz",
            "Material used to build : Mild Steel",
            "Capacity : 1000 Bag / hour",
            "Maxweight of material in Kg : 60 / meter",
            "Material moved : Dough Flour Bag",
            "Phase : 3",
            "Boom Length : 8",
            "Movement System  : Castor Wheels",
            "Voltage : 440",
            "Labour Saved : 6",
            "Supply Address : Malar, ITKI, Ranchi, Jharkhand, India 835303"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Mobile-Conveyor-3-1.mp4",
        "image": null,
        "header": "Mobile Conveyor Price Starting From 1,95,000",
        "items": [
            "Material Moved : Wheat Flour Bags",
            "Design : Flat Mobile",
            "Type Belt : Rubber Belt",
            "Belt Width : 650 mm",
            "Frequency : 50 Hz",
            "Material used to build : Mild Steel",
            "Capacity : 600 Bag / hour",
            "Maxweight of material in Kg : 60 / meter",
            "Material moved : Flour Bag",
            "Phase : 3",
            "Boom Length : 4",
            "Movement System  : Centre wheels",
            "Voltage : 440",
            "Labour Saved : 4",
            "Supply Address : Lawrence Road, Industrial Area, Delhi India 110035"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Mobile-Conveyor.mp4",
        "image": null,
        "header": "Mobile Conveyor Price Starting From 2,10,000",
        "items": [
            "Material Moved : Poultry Feed Bags",
            "Design : Flat Mobile",
            "Type Belt : Rubber Belt",
            "Belt Width : 650 mm",
            "Frequency : 50 Hz",
            "Material used to build : Mild Steel",
            "Capacity : 900 Bag / hour",
            "Maxweight of material in Kg : 60 / meter",
            "Material moved : Animal feed bags",
            "Phase : 3",
            "Boom Length : 6",
            "Movement System  : Centre wheels",
            "Voltage : 440",
            "Labour Saved : 4",
            "Supply Address : Kottayam, Kerala, India 686653"
        ]
    }
]

  return (
    <ProductLayout>
      <Helmet>
        <title>Mobile Conveyor Price - VIVIAN CONVEYORS INDIA</title>
        <meta name="description" content="Mobile Conveyor Price starting from 1,85,000–2,25,000 (Negotiable). Real customer case studies with videos across detergent, spices, dal, gelatin, flour and poultry feed applications." />
        <meta name="keywords" content="Mobile Conveyor Price, mobile conveyor cost, buy mobile conveyor" />
      </Helmet>
      <main className="pt-16 bg-background">
        <ReusablePricingCards 
          data={pricingData}
          title="Mobile Conveyor Pricing"
          subtitle="Real customer case studies with videos. Choose from wheel-mounted, portable, or heavy-duty mobile configurations for maximum flexibility."
        />
      </main>
    </ProductLayout>
  );
};

export default MobileConveyorPrice;
