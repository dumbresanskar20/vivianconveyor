import React from 'react';
import ProductLayout from '../../components/ProductLayout';
import ReusablePricingCards from '../../components/ReusablePricingCards';

const SimpleExample = () => {
  // Just paste your data array with exactly 4 keys: video, image, header, items
  const pricingData = [
    {
      "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Belt-Conveyor.mp4",
      "image": null, // Either video OR image, not both
      "header": "Platform Level Telescopic Conveyor - ₹8,50,000",
      "items": [
        "Material Moved: boxes",
        "Design: Platform Level Telescopic Conveyor",
        "Frequency: 50Hz",
        "Material: Mild Steel",
        "Capacity: 1200 Boxes / Hour ++",
        "Maximum weight of material (Bags,Box, Crates) in Kg: 15",
        "Material: Soap",
        "Phase: 3 phase",
        "Base (mm): 4500",
        "Booms: 2",
        "Extension (mm): 5000",
        "Total Length (mm): 9500",
        "Voltage: 440 voltage",
        "Labor Saved: 4"
      ]
    },
    {
      "video": null, // No video for this one
      "image": "https://example.com/conveyor-image.jpg", // Use image instead
      "header": "Ground Level Truck Loader - ₹12,50,000",
      "items": [
        "Material Moved: Bags",
        "Design: Telescopic Truck Loader",
        "Capacity: 1200 Bags / Hour ++",
        "Maximum weight: 50 Kg",
        "Material: Animal Feed",
        "Base (mm): 6000",
        "Extension (mm): 8000",
        "Total Length (mm): 14000",
        "Labour Saved: 6"
      ]
    },
    {
      "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Conveyor-4.mp4",
      "image": null,
      "header": "Maximum Extension System - ₹15,50,000",
      "items": [
        "Material Moved: Bags",
        "Design: Ground Level Truck Loader",
        "Capacity: 1200 Bags / Hour ++",
        "Maximum weight: 50 Kg",
        "Material: Polymer",
        "Base (mm): 6000",
        "Booms: 3+1 from Ground",
        "Extension (mm): 10500",
        "Total Length (mm): 19500",
        "Labour Saved: 6"
      ]
    }
  ];

  return (
    <ProductLayout>
      <main className="pt-16 bg-background">
        <ReusablePricingCards 
          data={pricingData}
          title="Super Simple Pricing"
          subtitle="Just paste your data and you're done!"
        />
      </main>
    </ProductLayout>
  );
};

export default SimpleExample;
