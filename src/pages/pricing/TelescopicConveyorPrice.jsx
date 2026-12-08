import React from 'react';
import { Helmet } from 'react-helmet-async';
import ProductLayout from '../../components/ProductLayout';
import ReusablePricingCards from '../../components/ReusablePricingCards';

const TelescopicConveyorPrice = () => {
  // Simple data array with exactly 4 keys: video, image, header, items
  const pricingData = [
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Belt-Conveyor.mp4",
        "image": null,
        "header": "Telescopic Conveyor Price Starting From 10,50,000 (Negotiable)",
        "items": [
            "Material Moved : boxes",
            "Design : Platform Level Telescopic Covnveyor",
            "Frequency : 50Hz",
            "Material : Mild Steel",
            "Capacity : 1200 Boxes / Hour ++",
            "Maximum weight of material (Bags,Box, Crates) in Kg : 15",
            "Material : Soap",
            "Phase : 3 phase",
            "Base (mm) : 4500",
            "Booms : 2",
            "Extension (mm) : 5000",
            "Total Length (mm) : 9500",
            "Voltage : 440 voltage",
            "Client Problem :Labors Saved with saved obtained in loading of trucks",
            "Labor Saved : 4",
            "Client description :",
            "At our soap company, we rely on a dedicated conveyor system to move raw materials and finished soap products within our facility.",
            "This specialized conveyor ensures smooth and efficient transfer, enabling the seamless production of our various soap formulations.",
            "It simplifies our workflow, helps maintain consistency, and aids in packaging, ensuring our soaps reach our customers in top-notch condition."
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/GL-Telescopic-Conveyor-Truck-Loading-Conveyor-Vivian-Conveyors-Pune-1.mp4",
        "image": null,
        "header": "Telescopic Conveyor Price Starting From 11,75,000 (Negotiable)",
        "items": [
            "Material Moved : Bags",
            "Design : Telescopic Truck Loader",
            "Frequency : 50Hz",
            "Material : Mild Steel",
            "Capacity : 1200 Bags / Hour ++",
            "Maximum weight of material (Bags,Box, Crates) in Kg : 50",
            "Material : Animal Feed",
            "Phase : 3 phase",
            "Base (mm) : 6000",
            "Booms : 2 booms",
            "Extension (mm) : 8000",
            "Total Length (mm) : 14000",
            "Voltage : 440 voltage",
            "Client Problem : Labous Saved with speed obtained in loading of trucks",
            "Labour Saved : 6",
            "Client description :",
            "Client description",
            "At our animal feed company, we rely on a smart conveyor system.",
            "This nifty machine moves grains, supplements, and finished feed from one place to another.",
            "It’s like a helpful assistant that keeps things flowing smoothly, making our production faster and more efficient.",
            "It ensures our animal feed gets where it’s needed without any fuss"
        ]
    },
    {
        "video": null,
        "image": "https://vivianconveyors.in/wp-content/uploads/2024/03/telescopic-min-1024x470.jpg",
        "header": "Telescopic Conveyor Price Starting From 12,50,000 (Negotiable)",
        "items": [
            "Material Moved : Bags",
            "Design : Telescopic",
            "Frequency : 50Hz",
            "Material : Mild Steel",
            "Capacity : 1200 Bags / Hour ++",
            "Maximum weight of material (Bags,Box, Crates) in Kg : 50",
            "Material : Fertilizer",
            "Phase : 3 phase",
            "Base (mm) : 6000",
            "Booms : 3 booms",
            "Extension (mm) : 10500",
            "Total Length (mm) : 16500",
            "Voltage : 440 voltage",
            "Client Problem : Labous Saved with spped obtained in loading of trucks",
            "Labour Saved : 4",
            "Client description :",
            "The conveyor system in our fertilizer company efficiently transports raw materials and finished products throughout our facility.",
            "Designed with durable materials and precise engineering, this conveyor ensures the seamless movement of bulk materials, optimizing our production process",
            "Its automated operation minimizes manual handling, enhancing safety while maintaining a steady flow of materials, contributing to our overall productivity and efficiency."
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Conveyor-4.mp4",
        "image": null,
        "header": "Telescopic Conveyor Price Starting From 13,00,000 (Negotiable)",
        "items": [
            "Material Moved : Bags",
            "Design : Ground Level Truck Loader",
            "Frequency : 50Hz",
            "Material : Mild Steel",
            "Capacity : 1200 Bags / Hour ++",
            "Maximum weight of material (Bags,Box, Crates) in Kg : 50",
            "Material : Polymer",
            "Phase : 3 phase",
            "Base (mm) : 6000",
            "Booms : 3+1 from Ground",
            "Extension (mm) : 10500",
            "Total Length (mm) : 19500",
            "Voltage : 440 voltage",
            "Labour Saved : 6",
            "Client description :",
            "In our polymer company, we utilize a sophisticated conveyor system to transport raw materials and finished polymer products throughout our facility.",
            "This specialized conveyor efficiently moves materials, ensuring precise handling and processing.",
            "It plays a key role in our production by seamlessly transferring materials, streamlining our operations, and maintaining quality control, ultimately contributing to the creation of high-grade polymer products"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Conveyor-Icecream-Crates.mp4",
        "image": null,
        "header": "Telescopic Conveyor Price Starting From 13,50,000 (Negotiable)",
        "items": [
            "Material Moved : Crates",
            "Design : Platform Level Telescopic Covnveyor",
            "Frequency : 50Hz",
            "Material : stainless steel",
            "Capacity : 800 crates / hour ++",
            "Maximum weight of material (Bags,Box, Crates) in Kg : 25",
            "Material : Ice cream",
            "Phase : 3 phase",
            "Base (mm) : 5000",
            "Booms : 2",
            "Extension (mm) : 6000",
            "Total Length (mm) : 11000",
            "Voltage : 440 voltage",
            "Labor Saved : 4",
            "Client description :",
            "At our ice cream company, we rely on a specialized conveyor system to handle the movement of ingredients, from dairy bases to flavors and toppings, throughout our production facility.",
            "This conveyor ensures precise and efficient transport, facilitating the creation of our delicious ice cream flavors.",
            "It streamlines our process, maintains product quality, and aids in packaging, ensuring our delightful treats reach our customers in perfect condition."
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-7.mp4",
        "image": null,
        "header": "Telescopic Conveyor Price Starting From 13,00,000 (Negotiable)",
        "items": [
            "Material Moved : fish feed bags",
            "Design : Telescopic",
            "Frequency : 50Hz",
            "Material : mild steel",
            "Capacity :1200 bags per hour",
            "Maximum weight of material (Bags,Box, Crates) in Kg : 50",
            "Material : fish feed",
            "Phase : 3 phase",
            "Base (mm) : 6000",
            "Booms : 2+1 from Ground",
            "Extension (mm) : 8000",
            "Total Length (mm) : 17000",
            "Voltage : 440 voltage",
            "Labor Saved : 4",
            "Client description :",
            "In our fish feed company, we employ a purpose-built conveyor system that efficiently handles the transportation of various ingredients used in fish feed production, such as fish meal, grains, vitamins, and supplements.",
            "This conveyor ensures a smooth flow of materials, facilitating the creation of high-quality fish feed.",
            "It optimizes our manufacturing process, maintains ingredient integrity, and assists in packaging, ensuring our nutritious fish feed reaches aquaculture operations reliably."
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Conveyor-Vivian-conveyors-Pune.mp4",
        "image": null,
        "header": "Telescopic Conveyor Price Starting From 13,50,000 (Negotiable)",
        "items": [
            "Material Moved : boxes",
            "Design : Ground Level Truck Loader",
            "Frequency : 50Hz",
            "Material : mild steel",
            "Capacity :1000 Boxes / Hour ++",
            "Maximum weight of material (Bags,Box, Crates) in Kg :30",
            "Material : Pharma",
            "Phase : 3 phase",
            "Base (mm) : 6000",
            "Booms : 3",
            "Extension (mm) : 10500",
            "Total Length (mm) : 16500",
            "Voltage : 440 voltage",
            "Labor Saved : 6",
            "Client description :",
            "At our pharmaceutical company, we utilize a specialized conveyor system to meticulously transport raw materials, active ingredients, and finished products within our facility.",
            "This conveyor adheres to strict hygiene and safety standards, ensuring the integrity of pharmaceuticals.",
            "It streamlines our manufacturing process, upholds quality control, and aids in precise packaging, ensuring the safe and efficient delivery of vital medications"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Conveyor-Vivian-Conveyors-India.mp4",
        "image": null,
        "header": "Telescopic Conveyor Price Starting From 11,50,000 (Negotiable)",
        "items": [
            "Material Moved : boxes",
            "Design : Platform Level Telescopic Conveyor",
            "Frequency : 50Hz",
            "Material : mild steel",
            "Capacity : 800 boxes / Hour ++",
            "Maximum weight of material (Bags, Box, Crates) in Kg : 25",
            "Material : Electronic Appliances Boxes",
            "Phase : 3 phase",
            "Base (mm) : 5000",
            "Booms : 2",
            "Extension (mm) : 6000",
            "Total Length (mm) : 11000",
            "Voltage : 440 voltage",
            "Labor Saved : 4",
            "Client description :",
            "In our electronic appliances packaging facility, we employ a tailored conveyor system designed for the efficient handling of product boxes.",
            "This conveyor ensures the smooth movement of boxes containing electronic appliances throughout the packaging process.",
            "It optimizes workflow, assists in sorting and labeling, and contributes to timely delivery, ensuring our products reach customers securely and on schedule"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Conveyor-1.mp4",
        "image": null,
        "header": "Telescopic Conveyor Price Starting From 13,00,000 (Negotiable)",
        "items": [
            "Material Moved : Bags",
            "Design : Ground Level Truck Laoder",
            "Frequency : 50Hz",
            "Material : mild steel",
            "Capacity : 1200 bags per hour",
            "Maximum weight of material (Bags, Box, Crates) in Kg : 50",
            "Material : Maida / Flour bags",
            "Phase : 3 phase",
            "Base (mm) : 6000",
            "Booms : 2+1 from Ground",
            "Extension (mm) : 8000",
            "Total Length (mm) : 17000",
            "Voltage : 440 voltage",
            "Labor Saved : 4",
            "Client description :",
            "In our flour processing facility, we rely on a specialized conveyor system tailored for the seamless handling of Maida or flour bags.",
            "This conveyor facilitates the efficient movement of bags from storage to packaging, ensuring a continuous and orderly production process.",
            "It minimizes manual handling, enhances operational efficiency, and contributes to maintaining the quality of our flour products, ready for distribution"
        ]
    },
    {
        "video": "https://vivianconveyors.in/wp-content/uploads/2025/04/Telescopic-Belt-Conveyor-for-Cement-Bags-Handling.mp4",
        "image": null,
        "header": "Telescopic Conveyor Price Starting From 10,50,000 (Negotiable)",
        "items": [
            "Material Moved : Bags",
            "Design : Platform Level Telescopic Conveyor",
            "Frequency : 50Hz",
            "Material : mild steel",
            "Capacity : 1200 bags per hour",
            "Maximum weight of material (Bags, Box, Crates) in Kg : 15",
            "Material : Cement",
            "Phase : 3 phase",
            "Base (mm) : 4500",
            "Booms : 2",
            "Extension (mm) : 5000",
            "Total Length (mm) : 9500",
            "Voltage : 440 voltage",
            "Client Problem : Labors Saved with speed obtained in loading of trucks",
            "Labor Saved : 4",
            "Client description :",
            "At our cement production site, we utilize a rugged conveyor system designed specifically for handling cement bags.",
            "This conveyor efficiently moves bags from loading to distribution points, streamlining our packaging process.",
            "It minimizes manual labor, enhances safety, and ensures a consistent and reliable flow of cement bags, contributing to an efficient supply chain for construction materials"
        ]
    }
];

  return (
    <ProductLayout>
      <Helmet>
        <title>Telescopic Conveyor Price | VIVIAN CONVEYORS INDIA</title>
        <meta name="description" content="Telescopic conveyor price starting from 10,50,000–13,50,000 (Negotiable). Real customer case studies with videos. Platform-level, ground-level, and extended reach configurations." />
        <meta name="keywords" content="telescopic conveyor price, telescopic conveyor cost, buy telescopic conveyor" />
      </Helmet>
      <main className="pt-16 bg-background">
        <ReusablePricingCards 
          data={pricingData}
          title="Telescopic Conveyor Pricing"
          subtitle="Real customer case studies with videos. Choose from platform-level, ground-level, or extended reach configurations."
        />
      </main>
    </ProductLayout>
  );
};

export default TelescopicConveyorPrice;
