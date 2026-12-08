import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StickyContactForm from './components/StickyContactForm';

// Import pages
import Index from './pages/Index.jsx';
import Contact from './pages/Contact.jsx';
import About from './pages/About.jsx';
import TypesOfConveyors from './pages/TypesOfConveyors.jsx';
import SpecialPurposeConveyor from './pages/SpecialPurposeConveyor.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';
import NotFound from './pages/NotFound.tsx';
import VideoGallery from './pages/VideoGallery.jsx';

// Import product pages
import {
  TelescopicConveyor,
  MobileConveyor,
  TruckLoader,
  BagStackerConveyor,
  BagDiverter,
  TroughStacker,
  MultiUtilityConveyor,
  InclineDeclineConveyor,
  VerticalConveyor,
  ScrewConveyor,
  WagonLoadingUnloading,
  TractorConveyor,
  BargeConveyor,
  BucketElevator,
  SpiralGravityChute,
  CrushingScreeningPlant,
  OverbandMagneticSeparator,
  OverheadConveyors,
  GravityChuteConveyor,
  ChainConveyor,
  ButterflyConveyor,
} from '@/pages/products';

// Import pricing pages
import {
  Pricing,
  TelescopicConveyorPrice,
  TruckLoaderPrice,
  MobileConveyorPrice,
  BagStackerPrice,
  MultiUtilityConveyorPrice
} from '@/pages/pricing';

// Import blog pages
import BlogIndex from '@/pages/blog/BlogIndex';
import ConveyorGuide from './pages/blog/ConveyorGuide';
import { conveyorGuides } from './data/conveyorGuides';
import { BestConveyorManufacturersPune, MobileConveyors, TruckLoaderConveyor, TelescopicConveyorBlog, PaperBundleRollTruckLoadingConveyor, GasCylinderLoadingConveyors, GypsumPlasterBagStackerConveyors, SugarBagsStackerConveyors, CorrugatedBoxConveyorBagStacker, WheatBagStackersConveyor, AppleBoxesBagStackerConveyors, RiceBranBagsStackerConveyors, SoybeanBagsStackerConveyors, GelatineEdibleBagMobileConveyors, DalBesanBagsMobileConveyors, SpicesBagMobileConveyors, DetergentBagsMobileConveyors, MaidaBagsTelescopicConveyor, ElectronicAppliancesBoxesTelescopicConveyor, PharmaProductsTelescopicConveyors, FishFeedTelescopicConveyors, IceCreamTelescopicConveyor, SoapTelescopicConveyors, AnimalFeedBagsTelescopicConveyor, FertilizerBagTelescopicConveyor, DocOilCakeTruckLoaderConveyors, OilTinTruckLoaderConveyors, PaintBagsTruckLoaderConveyors, RumBottleBoxesCarryingConveyors, FabricRollsLoadingConveyor, OverbandMagneticSeparatorBlog, FRPChuteBlog, MultiUtilityConveyorBlog, ChuteConveyorBlog, CementBagLoadingConveyor, BarbedWireBundleCarryingConveyors, PolymerBagCarryingConveyors, MaizeFlourBagsTruckLoaderConveyor, WhiskeyBottleBoxTruckLoadingConveyors, BriquetteConveyor, ColdStorageConveyor, WarehouseBagStackingDeStackingConveyor, WarehouseGroundToMezzanineConveyor, WagonRailcarLoadingUnloadingConveyor, TelescopicConveyorSystems, BulkMaterialHandlingConveyorMining, IndiaSemiMechanization, HydraulicConveyor, CoalConveyor, CementConveyor, BottleConveyorSystemRequirements, GrainConveyor, CalculationOfWagonLoadingUnloading, WagonLoading, BagConveyor, KilnBrickConveyor, TruckLoadingConveyorsEfficiencyBlog, LPGGasCylinderLoadingConveyorBlog, AIBagCountingSystemBlog, FlexibleScrewConveyorBlog } from './pages/blog';
import { HelmetProvider } from 'react-helmet-async';

function App() {
  return (
    <HelmetProvider>
    <Router>
      <div className="App">
        <Routes>
          {/* Main pages */}
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/types-of-conveyors" element={<TypesOfConveyors />} />
          <Route path="/special-purpose-conveyor" element={<SpecialPurposeConveyor />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          
          {/* Product routes */}
          <Route path="/telescopic-conveyor" element={<TelescopicConveyor />} />
          <Route path="/mobile-conveyor" element={<MobileConveyor />} />
          <Route path="/truck-loader" element={<TruckLoader />} />
          <Route path="/bag-stacker" element={<BagStackerConveyor />} />
          <Route path="/trough-conveyor" element={<TroughStacker />} />
          <Route path="/multi-utility-conveyor" element={<MultiUtilityConveyor />} />
          <Route path="/incline-decline-conveyor" element={<InclineDeclineConveyor />} />
          <Route path="/vertical-conveyor" element={<VerticalConveyor />} />
          <Route path="/screw-conveyor" element={<ScrewConveyor />} />
          <Route path="/wagon-loading-unloading" element={<WagonLoadingUnloading />} />
          <Route path="/tractor-conveyor" element={<TractorConveyor />} />
          <Route path="/barge-conveyor" element={<BargeConveyor />} />
          <Route path="/bucket-elevator" element={<BucketElevator />} />
          <Route path="/bag-diverter" element={<BagDiverter/>} />
          <Route path="/spiral-gravity-chute" element={<SpiralGravityChute />} />
          <Route path="/crushing-screening-plant" element={<CrushingScreeningPlant />} />
          <Route path="/overband-magnetic-separator" element={<OverbandMagneticSeparator />} />
          <Route path="/overhead-conveyors" element={<OverheadConveyors />} />
          <Route path="/gravity-chute-conveyor" element={<GravityChuteConveyor />} />
          <Route path="/chain-conveyor" element={<ChainConveyor />} />
          <Route path="/butterfly-conveyor" element={<ButterflyConveyor />} />
          
          {/* Pricing routes */}
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/telescopic-conveyor-price" element={<TelescopicConveyorPrice />} />
          <Route path="/truck-loader-price" element={<TruckLoaderPrice />} />
          <Route path="/mobile-conveyor-price" element={<MobileConveyorPrice />} />
          <Route path="/bag-stacker-price" element={<BagStackerPrice />} />
          <Route path="/multi-utility-conveyor-price" element={<MultiUtilityConveyorPrice />} />
          
          {/* Blog routes */}
          <Route path="/blog" element={<BlogIndex />} />
          {conveyorGuides.map(guide => (
            <Route key={guide.slug} path={guide.slug} element={<ConveyorGuide guide={guide} />} />
          ))}
          <Route path="2025/05/02/best-conveyor-manufacturers-in-pune" element={<BestConveyorManufacturersPune />} />
          <Route path="/2025/04/09/truck-loader-conveyor" element={<TruckLoaderConveyor />} />
          <Route path="/2025/04/09/mobile-conveyors" element={<MobileConveyors />} />
          <Route path="/2025/04/09/telescopic-conveyor-2" element={<TelescopicConveyorBlog />} />
          <Route path="/2025/02/11/paper-bundle-roll-truck-loading-conveyor" element={<PaperBundleRollTruckLoadingConveyor />} />
          <Route path="/2025/02/11/gas-cylinder-loading-conveyors" element={<GasCylinderLoadingConveyors />} />
          <Route path="/2024/02/19/apple-boxes-bag-stacker-conveyors" element={<AppleBoxesBagStackerConveyors />} />
          <Route path="/2024/02/19/rice-bran-bags-stacker-conveyors" element={<RiceBranBagsStackerConveyors />} />
          <Route path="/2024/02/19/soybean-bags-stacker-conveyors" element={<SoybeanBagsStackerConveyors />} />
          <Route path="/2024/02/19/gelatine-edible-bag-mobile-conveyors" element={<GelatineEdibleBagMobileConveyors />} />
          <Route path="/2024/02/19/dal-besan-bags-mobile-conveyors" element={<DalBesanBagsMobileConveyors />} />
          <Route path="/2024/02/19/spices-bag-mobile-conveyors" element={<SpicesBagMobileConveyors />} />
          <Route path="/2024/02/19/detergent-bags-mobile-conveyors" element={<DetergentBagsMobileConveyors />} />
          <Route path="/2024/02/19/maida-bags-telescopic-conveyor" element={<MaidaBagsTelescopicConveyor />} />
          <Route path="/2024/02/19/electronic-appliances-boxes-telescopic-conveyor" element={<ElectronicAppliancesBoxesTelescopicConveyor />} />
          <Route path="/2024/02/19/pharma-products-telescopic-conveyors" element={<PharmaProductsTelescopicConveyors />} />
          <Route path="/2024/02/19/fish-feed-telescopic-conveyors" element={<FishFeedTelescopicConveyors />} />
          <Route path="/2024/02/19/ice-cream-telescopic-conveyor" element={<IceCreamTelescopicConveyor />} />
          <Route path="/2024/02/19/soap-telescopic-conveyors" element={<SoapTelescopicConveyors />} />
          <Route path="/2024/02/19/animal-feed-bags-telescopic-conveyor" element={<AnimalFeedBagsTelescopicConveyor />} />
          <Route path="/2024/02/19/fertilizer-bag-telescopic-conveyor" element={<FertilizerBagTelescopicConveyor />} />
          <Route path="/2024/02/19/doc-oil-cake-truck-loader-conveyors" element={<DocOilCakeTruckLoaderConveyors />} />
          <Route path="/2024/02/19/oil-tin-truck-loader-conveyors" element={<OilTinTruckLoaderConveyors />} />
          <Route path="/2024/02/19/paint-putti-putty-bags-truck-loader-conveyors" element={<PaintBagsTruckLoaderConveyors />} />
          <Route path="/2024/02/16/rum-bottle-boxes-carrying-conveyors" element={<RumBottleBoxesCarryingConveyors />} />
          <Route path="/2024/02/16/fabric-rolls-loading-conveyor" element={<FabricRollsLoadingConveyor />} />
          <Route path="/2024/02/19/wheat-bag-stackers-conveyor" element={<WheatBagStackersConveyor />} />
          <Route path="/2024/02/19/corrugated-box-conveyor-bag-stacker" element={<CorrugatedBoxConveyorBagStacker />} />
          <Route path="/2024/02/19/sugar-bags-stacker-conveyors" element={<SugarBagsStackerConveyors />} />
          <Route path="/2024/02/19/gypsum-plaster-bag-stacker-conveyors" element={<GypsumPlasterBagStackerConveyors />} />
          <Route path="/2025/01/16/overband-magnetic-separator" element={<OverbandMagneticSeparatorBlog />} />
          <Route path="/2024/12/26/frp-chute" element={<FRPChuteBlog />} />
          <Route path="/2024/03/04/multiutility-conveyor" element={<MultiUtilityConveyorBlog />} />
          <Route path="/2024/03/04/chute-conveyor" element={<ChuteConveyorBlog />} />
          <Route path="/2024/02/16/cement-bag-loading-conveyor" element={<CementBagLoadingConveyor />} />
          <Route path="/2024/02/16/barbed-wire-bundle-carrying-conveyors" element={<BarbedWireBundleCarryingConveyors />} />
          <Route path="/2024/02/16/polymer-bag-carrying-conveyors" element={<PolymerBagCarryingConveyors />} />
          <Route path="/2024/02/16/maize-flour-bags-truck-loader-conveyor" element={<MaizeFlourBagsTruckLoaderConveyor />} />
          <Route path="/2024/02/16/whiskey-bottle-box-truck-loading-conveyors" element={<WhiskeyBottleBoxTruckLoadingConveyors />} />
          <Route path="/2023/09/04/briquette-conveyor" element={<BriquetteConveyor />} />
          <Route path="/2023/07/05/cold-storage-conveyor" element={<ColdStorageConveyor />} />
          <Route path="/2023/07/05/warehouse-bag-stacking-de-stacking-conveyor" element={<WarehouseBagStackingDeStackingConveyor />} />
          <Route path="/2023/07/05/warehouse-ground-to-mezzanine-conveyor" element={<WarehouseGroundToMezzanineConveyor />} />
          <Route path="/2023/07/05/wagon-railcar-loading-or-unloading-conveyor" element={<WagonRailcarLoadingUnloadingConveyor />} />
          <Route path="/2023/07/05/telescopic-conveyor" element={<TelescopicConveyorSystems />} />
          <Route path="/2023/07/05/bulk-material-handing-conveyor-mining-conveyor" element={<BulkMaterialHandlingConveyorMining />} />
          <Route path="/2023/02/02/india-is-moving-towards-semi-mechanization-2" element={<IndiaSemiMechanization />} />
          <Route path="/2023/01/09/hydraulic-conveyor" element={<HydraulicConveyor />} />
          <Route path="/2023/01/09/coal-conveyor" element={<CoalConveyor />} />
          <Route path="/2023/01/09/cement-conveyor" element={<CementConveyor />} />
          <Route path="/2023/01/09/bottle-conveyor-system-requirements" element={<BottleConveyorSystemRequirements />} />
          <Route path="/2023/01/09/grain-conveyor" element={<GrainConveyor />} />
          <Route path="/2022/12/18/wagon-loading-unloading-calculation" element={<CalculationOfWagonLoadingUnloading />} />
          <Route path="/2022/12/18/wagon-loading" element={<WagonLoading />} />
          <Route path="/2022/11/23/bag-conveyor" element={<BagConveyor />} />
          <Route path="/2025/09/02/kiln-brick-conveyor" element={<KilnBrickConveyor />} />
          <Route path="/blog/truck-loading-conveyors-efficiency" element={<TruckLoadingConveyorsEfficiencyBlog />} />
          <Route path="/blog/lpg-gas-cylinder-loading-conveyor" element={<LPGGasCylinderLoadingConveyorBlog />} />
          <Route path="/blog/ai-bag-counting-system" element={<AIBagCountingSystemBlog />} />
          <Route path="/blog/flexible-screw-conveyor" element={<FlexibleScrewConveyorBlog />} />
          
          {/* Video Gallery - Must be before catch-all route */}
          <Route path="/:slug" element={<VideoGallery />} />
          
          {/* Catch all route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        
        {/* Sticky Contact Form - Available on all pages */}
        <StickyContactForm />
      </div>
    </Router>
    </HelmetProvider>
  );
}

export default App;
