import React from 'react';
import ProductLayout from '../../components/ProductLayout';
import SimplePricingGrid from '../../components/SimplePricingGrid';

const ExampleSimplePricing = () => {
  // Just paste your data array with 3 keys: header, items, video
  const pricingData = [
    {
      "header": "Platform Level Telescopic Conveyor - ₹8,50,000",
      "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Belt-Conveyor.mp4",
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
        "Client Problem: Labors Saved with saved obtained in loading of trucks",
        "Labor Saved: 4"
      ]
    },
    {
      "header": "Ground Level Truck Loader - ₹12,50,000",
      "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/GL-Telescopic-Conveyor-Truck-Loading-Conveyor-Vivian-Conveyors-Pune-1.mp4",
      "items": [
        "Material Moved: Bags",
        "Design: Telescopic Truck Loader",
        "Frequency: 50Hz",
        "Material: Mild Steel",
        "Capacity: 1200 Bags / Hour ++",
        "Maximum weight of material (Bags,Box, Crates) in Kg: 50",
        "Material: Animal Feed",
        "Phase: 3 phase",
        "Base (mm): 6000",
        "Booms: 2 booms",
        "Extension (mm): 8000",
        "Total Length (mm): 14000",
        "Voltage: 440 voltage",
        "Client Problem: Labous Saved with speed obtained in loading of trucks",
        "Labour Saved: 6"
      ]
    },
    {
      "header": "Maximum Extension System - ₹15,50,000",
      "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Conveyor-4.mp4",
      "items": [
        "Material Moved: Bags",
        "Design: Ground Level Truck Loader",
        "Frequency: 50Hz",
        "Material: Mild Steel",
        "Capacity: 1200 Bags / Hour ++",
        "Maximum weight of material (Bags,Box, Crates) in Kg: 50",
        "Material: Polymer",
        "Phase: 3 phase",
        "Base (mm): 6000",
        "Booms: 3+1 from Ground",
        "Extension (mm): 10500",
        "Total Length (mm): 19500",
        "Voltage: 440 voltage",
        "Labour Saved: 6"
      ]
    }
  ];

  return (
    <ProductLayout>
      <main className="pt-16 bg-background">
        <SimplePricingGrid 
          pricingData={pricingData}
          title="Simple Pricing Example"
          subtitle="Just paste your data array and you're done!"
        />
      </main>
    </ProductLayout>
  );
};

export default ExampleSimplePricing;
