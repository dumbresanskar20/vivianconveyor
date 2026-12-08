import React from 'react';
import ProductLayout from '../../components/ProductLayout';
import ReusablePricingCards from '../../components/ReusablePricingCards';

const BagStackerPrice = () => {
  // Simple data array with exactly 4 keys: video, image, header, items
  const pricingData = [
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Bag-Stacker-Conveyor-Warehouse.mp4",
        "image": null,
        "header": "Bag Stacker Price Starting From 6,75,000",
        "items": [
            "Material Moved : Bags",
            "Design : Hydraulic Bag Stacker Conveyor",
            "Type : Chevron Belt Conveyor",
            "Frequency : 50HZ",
            "Material used to build : Mild Steel",
            "Capacity : 300 Bags / Hour ++",
            "Max weight of material in Kg : 50 Kg",
            "Material moved : Rice Bags",
            "Phase : 3",
            "Stacking Height : Up to 4 meters",
            "Control System : Hydraulic with manual override",
            "Mobility : Chassis with pneumatic tires",
            "Voltage : 440",
            "Client description : Agricultural Rice Bags",
            "Client Problem : Vertical storage space optimization and labor reduction",
            "Labour Saved: 5",
            "Testimonial : The Hydraulic Bag Stacker revolutionized our warehouse storage, allowing us to stack bags from floor to ceiling with precision and safety",
            "Supply Address : Thanjavur, Tamil Nadu, India - 613001"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Grain-Bag-Stacker-System.mp4",
        "image": null,
        "header": "Bag Stacker Price Starting From 7,25,000",
        "items": [
            "Material Moved : Grain Bags",
            "Design : Heavy Duty Bag Stacker",
            "Type : Cleated Belt Conveyor",
            "Frequency : 50HZ",
            "Material used to build : Mild Steel",
            "Capacity : 400 Bags / Hour ++",
            "Max weight of material in Kg : 60 Kg",
            "Material moved : Wheat Bags",
            "Phase : 3",
            "Stacking Height : Up to 5 meters",
            "Control System : Motorized with remote control",
            "Mobility : Heavy duty wheels with brakes",
            "Voltage : 440",
            "Client description : Wheat Storage Bags",
            "Client Problem : High-capacity grain storage with automated stacking",
            "Labour Saved: 6",
            "Testimonial : Our heavy-duty bag stacker handles large wheat bags effortlessly, maximizing our storage capacity while reducing manual labor significantly",
            "Supply Address : Ludhiana, Punjab, India - 141001"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Sugar-Bag-Stacker-Conveyor.mp4",
        "image": null,
        "header": "Bag Stacker Price Starting From 6,50,000",
        "items": [
            "Material Moved : Sugar Bags",
            "Design : Compact Bag Stacker",
            "Type : Smooth Belt with Side Guides",
            "Frequency : 50HZ",
            "Material used to build : Mild Steel",
            "Capacity : 250 Bags / Hour ++",
            "Max weight of material in Kg : 40 Kg",
            "Material moved : Sugar Bags",
            "Phase : 3",
            "Stacking Height : Up to 3.5 meters",
            "Control System : Manual hydraulic control",
            "Mobility : Compact wheeled base",
            "Voltage : 440",
            "Client description : Refined Sugar Bags",
            "Client Problem : Clean and precise stacking for food-grade materials",
            "Labour Saved: 4",
            "Testimonial : The compact bag stacker is perfect for our sugar processing facility, providing clean and precise stacking while maintaining food safety standards",
            "Supply Address : Pune, Maharashtra, India - 411013"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Fertilizer-Bag-Stacker.mp4",
        "image": null,
        "header": "Bag Stacker Price Starting From 7,50,000",
        "items": [
            "Material Moved : Fertilizer Bags",
            "Design : Chemical Resistant Bag Stacker",
            "Type : Anti-Corrosive Belt Conveyor",
            "Frequency : 50HZ",
            "Material used to build : Stainless Steel",
            "Capacity : 350 Bags / Hour ++",
            "Max weight of material in Kg : 55 Kg",
            "Material moved : Chemical Fertilizer Bags",
            "Phase : 3",
            "Stacking Height : Up to 4.5 meters",
            "Control System : Automated with safety sensors",
            "Mobility : Corrosion-resistant wheels",
            "Voltage : 440",
            "Client description : Chemical Fertilizer Bags",
            "Client Problem : Chemical-resistant stacking with safety compliance",
            "Labour Saved: 5",
            "Testimonial : Our chemical-resistant bag stacker handles fertilizer bags safely and efficiently, meeting all safety standards while maximizing storage density",
            "Supply Address : Vadodara, Gujarat, India - 390001"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Cement-Bag-Stacker-System.mp4",
        "image": null,
        "header": "Bag Stacker Price Starting From 8,00,000",
        "items": [
            "Material Moved : Cement Bags",
            "Design : Industrial Bag Stacker",
            "Type : Heavy Duty Rubber Belt",
            "Frequency : 50HZ",
            "Material used to build : Reinforced Steel",
            "Capacity : 200 Bags / Hour ++",
            "Max weight of material in Kg : 70 Kg",
            "Material moved : Cement Bags",
            "Phase : 3",
            "Stacking Height : Up to 6 meters",
            "Control System : Fully automated with PLC",
            "Mobility : Industrial grade wheels with locks",
            "Voltage : 440",
            "Client description : Portland Cement Bags",
            "Client Problem : Heavy-duty stacking for construction materials",
            "Labour Saved: 7",
            "Testimonial : The industrial bag stacker handles heavy cement bags with ease, providing reliable high-capacity stacking for our construction material warehouse",
            "Supply Address : Chennai, Tamil Nadu, India - 600001"
        ]
    }
  ];

  return (
    <ProductLayout>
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
