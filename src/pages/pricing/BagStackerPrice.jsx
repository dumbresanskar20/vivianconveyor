import React from 'react';
import { Helmet } from 'react-helmet-async';
import ProductLayout from '../../components/ProductLayout';
import ReusablePricingCards from '../../components/ReusablePricingCards';

const BagStackerPrice = () => {
  // Simple data array with exactly 4 keys: video, image, header, items
const pricingData = [
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-17.mp4",
        "image": null,
        "header": "Bag Stacker Price Starting From 4,15,000 (Negotiable)",
        "items": [
            "Material Moved : Cattle Feed bags",
            "Design : Bag stacker",
            "Heigth Adjustment : Hydraulic",
            "Stacking Height : 15 Feet",
            "Type Belt : Chevron Rubber belt",
            "Belt Width : 650 mm",
            "Frequency : 50Hz",
            "Material used to build : Mild Steel",
            "Capacity : 1000 Bags / Hour",
            "Max weight of material in Kg : Each bag 50 Kg",
            "Material moved : Animal Feed bags",
            "Phase : 3",
            "Boom Length : 8 Mtr",
            "Movement System : Mobile mounted on wheels",
            "Voltage : 440",
            "Labour Saved : 4",
            "Supply Address : VidyaSagar Industrial Area, Kharagpur, West Bengal, India 721301"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Hydraulic-Belt-Stacker-Vivian-Conveyors-1.mp4",
        "image": null,
        "header": "Bag Stacker Price Starting From 4,45,000 (Negotiable)",
        "items": [
            "Material Moved : Soybean Bags",
            "Design : Bag stacker",
            "Heigth Adjustment : Hydraulic",
            "Stacking Height : 20 Feet",
            "Type Belt : Chevron Rubber belt",
            "Belt Width : 650 mm",
            "Frequency : 50Hz",
            "Material used to build : Mild Steel",
            "Capacity :1000 Bags / Hour",
            "Max weight of material in Kg : Each bag 50 Kg",
            "Material moved : Soya Bags",
            "Phase : 3",
            "Boom Length :10 Mtr",
            "Movement System : Mobile mounted on wheels",
            "Voltage : 440",
            "Labour Saved : 4",
            "Supply Address : Lawrence Road, Delhi, India 110035"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-13.mp4",
        "image": null,
        "header": "Bag Stacker Price Starting From 4,85,000 (Negotiable)",
        "items": [
            "Material Moved : Apple Boxes",
            "Design : Bag stacker",
            "Heigth Adjustment : Hydraulic",
            "Stacking Height : 22 Feet",
            "Type Belt : PVC Cleated belt",
            "Belt Width : 650 mm",
            "Frequency : 50Hz",
            "Material used to build : Mild Steel",
            "Capacity : 1000 Boxes / Hour",
            "Max weight of material in Kg : Each bag 50 Kg",
            "Material moved : Apple Boxes",
            "Phase : 3",
            "Boom Length :11 Mtr",
            "Movement System : Mobile mounted on wheels",
            "Voltage : 440",
            "Labour Saved : 4",
            "Supply Address : Industrial Estate, Katra, Jammu & Kashmir, India 182301"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-14.mp4",
        "image": null,
        "header": "Bag Stacker Price Starting From 4,55,000 (Negotiable)",
        "items": [
            "Material Moved : Rice Bran Bags",
            "Design : Bag stacker",
            "Heigth Adjustment : Hydraulic",
            "Stacking Height : 20 Feet",
            "Type Belt : Chevron Rubber belt",
            "Belt Width : 650 mm",
            "Frequency : 50Hz",
            "Material used to build : Mild Steel",
            "Capacity : 1000 Bags / Hour",
            "Max weight of material in Kg : Each bag 50 Kg",
            "Material moved : De Oiled Rice Bran",
            "Phase : 3",
            "Boom Length :10 Mtr",
            "Movement System : Mobile mounted on wheels",
            "Voltage : 440",
            "Labour Saved : 4",
            "Supply Address : Industrial Area, Deorai, Uttar Pradesh, India 274001"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-15.mp4",
        "image": null,
        "header": "Bag Stacker Price Starting From 5,65,000 (Negotiable)",
        "items": [
            "Material Moved : Wheat Bag Stacker",
            "Design : Bag stacker",
            "Heigth Adjustment : Hydraulic",
            "Stacking Height : 30 Feet",
            "Type Belt : Chevron Rubber belt",
            "Belt Width : 650 mm",
            "Frequency : 50Hz",
            "Material used to build : Mild Steel",
            "Capacity : 1000 Bags / Hour",
            "Max weight of material in Kg : Each bag 50 Kg",
            "Material moved : Wheat Bag",
            "Phase : 3",
            "Boom Length : 15 Mtr",
            "Movement System : Mobile mounted on wheels",
            "Voltage : 440",
            "Labour Saved : 4",
            "Supply Address :Industrial Area, Tumkur, Karnataka, India 572106"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/WhatsApp-Video-2021-02-10-at-12.53.50-1.mp4",
        "image": null,
        "header": "Bag Stacker Price Starting From 4,50,000 (Negotiable)",
        "items": [
            "Material Moved : Ecommerce Goods",
            "Design : Bag stacker",
            "Heigth Adjustment : Hydraulic",
            "Stacking Height : 15 Feet",
            "Type Belt : PVC Cleated belt",
            "Belt Width : 600 mm",
            "Frequency : 50Hz",
            "Material used to build : Mild Steel",
            "Capacity : 1000 Boxes / Hour",
            "Max weight of material in Kg : Each bag 50 Kg",
            "Material moved : Corrugated Boxes",
            "Phase : 3",
            "Boom Length : 15 Mtr",
            "Movement System : Mobile mounted on wheels",
            "Voltage : 440",
            "Labour Saved : 4",
            "Supply Address :Yeswanthpur, Bengaluru, Karnataka, India 560022"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-16.mp4",
        "image": null,
        "header": "Bag Stacker Price Starting From 4,25,000 (Negotiable)",
        "items": [
            "Material Moved : Sugar Bags",
            "Design : Bag stacker",
            "Heigth Adjustment : Hydraulic",
            "Stacking Height : 18 Feet",
            "Type Belt : Chevron Rubber belt",
            "Belt Width : 650 mm",
            "Frequency : 50Hz",
            "Material used to build : Mild Steel",
            "Capacity : 1000 Bags / Hour",
            "Max weight of material in Kg : Each bag 50 Kg",
            "Material moved : Sugar bags",
            "Phase : 3",
            "Boom Length : 8 Mtr",
            "Movement System : Mobile mounted on wheels",
            "Voltage : 440",
            "Labour Saved : 4",
            "Supply Address : Phaltan, Kapashi, Maharashtra, India 415537"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-17.mp4",
        "image": null,
        "header": "Bag Stacker Price Starting From 4,15,000 (Negotiable)",
        "items": [
            "Material Moved : Cattle Feed bags",
            "Design : Bag stacker",
            "Heigth Adjustment : Hydraulic",
            "Stacking Height : 15 Feet",
            "Type Belt : Chevron Rubber belt",
            "Belt Width : 650 mm",
            "Frequency : 50Hz",
            "Material used to build : Mild Steel",
            "Capacity : 1000 Bags / Hour",
            "Max weight of material in Kg : Each bag 50 Kg",
            "Material moved : Animal Feed bags",
            "Phase : 3",
            "Boom Length : 8 Mtr",
            "Movement System : Mobile mounted on wheels",
            "Voltage : 440",
            "Labour Saved : 4",
            "Supply Address : VidyaSagar Industrial Area, Kharagpur, West Bengal, India 721301"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-18.mp4",
        "image": null,
        "header": "Bag Stacker Price Starting From 4,15,000 (Negotiable)",
        "items": [
            "Material Moved : Gypsum Plaster Bags",
            "Design : Bag stacker",
            "Heigth Adjustment : Hydraulic",
            "Stacking Height : 15 Feet",
            "Type Belt : Chevron Rubber belt",
            "Belt Width : 650 mm",
            "Frequency : 50Hz",
            "Material used to build : Mild Steel",
            "Capacity : 1000 Bags / Hour",
            "Max weight of material in Kg : Each bag 50 Kg",
            "Material moved : Plaster bags",
            "Phase : 3",
            "Boom Length : 8 Mtr",
            "Movement System : Mobile mounted on wheels",
            "Voltage : 440",
            "Labour Saved : 4",
            "Supply Address : Rico Industrail Area, Neemrana, Rajasthan, India, 301705"
        ]
    }
]


  return (
    <ProductLayout>
      <Helmet>
        <title>Bag Stacker Price - VIVIAN CONVEYORS INDIA</title>
        <meta name="description" content="Price Starting From 4,45,000 (Negotiable). Design: Bag stacker. Material Moved: Maize/Flour Bags. Height Adjustment: Hydraulic. Stacking Height: 20 Feet." />
        <meta name="keywords" content="Bag stacker price, Bag Stacker Conveyor price" />
      </Helmet>
      <main className="pt-16 bg-background">
        <ReusablePricingCards 
          data={pricingData}
          title="Bag Stacker Pricing"
          subtitle="Real customer case studies with videos. Choose from hydraulic, heavy-duty, or chemical-resistant bag stacker configurations for vertical storage optimization."
        />
      </main>
    </ProductLayout>
  );
};

export default BagStackerPrice;
