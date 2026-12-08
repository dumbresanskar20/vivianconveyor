import React from 'react';
import BlogTemplate from '../../components/BlogTemplate';

const FlexibleScrewConveyorBlog = () => {
  return (
    <BlogTemplate
      category="Industrial Equipment"
      publishDate="December 1, 2025"
      readTime={7}
      title="Flexible Screw Conveyor – Product Description"
      excerpt="Explore Vivian's Flexible Screw Conveyor for efficient, dust-free conveying of powders, granules, and bulk materials. Ideal for food, pharma, chemicals, plastics & more."
      featuredImage="https://www.vivianconveyors.com/images/screw-conveyor/flexible-screw-conveyor.jpg"
      imageAlt="Flexible Screw Conveyor"
      tags={['flexible-screw-conveyor', 'powder-conveying', 'granule-handling', 'food-grade-conveyor', 'pharmaceutical-conveyor', 'dust-free-conveying', 'bulk-material-handling']}
    >
          {/* Introduction */}
          <div className="bg-bg3 p-6 rounded-xl mb-8">
            <p className="text-text-secondary leading-relaxed mb-4">
              A <strong className="text-text-primary">Flexible Screw Conveyor</strong> is a versatile, reliable, and cost-effective conveying solution for efficiently transferring powders, granules, and small bulk materials. It features a high-strength, flexible spiral that rotates inside a durable UHMW or polyurethane tube, enabling smooth, consistent, and dust-free material movement over various distances, angles, and elevations.
            </p>
            <p className="text-text-secondary leading-relaxed">
              The system is ideal for industries such as food, pharmaceuticals, chemicals, plastics, and agriculture, offering unmatched flexibility in installation and routing. Its enclosed design ensures clean, hygienic material handling, while the few moving parts reduce maintenance and increase operational uptime.
            </p>
          </div>

          {/* Key Features */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-text-primary mb-4">Key Features</h2>
            <div className="bg-bg3 p-6 rounded-xl">
              <ul className="space-y-3 text-text-secondary">
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Flexible routing through curves and inclinations</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Fully enclosed, dust-free conveying</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Suitable for powders, granules, flakes, and fragile materials</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Low maintenance with only one moving part</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Hygienic, food-grade construction available in M.S or SS304</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Easy to clean and quick to install</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Energy-efficient operation</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Compatible with feeding mixers, packaging machines, and storage silos</div>
                </li>
              </ul>
            </div>
          </section>

          {/* Construction */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-text-primary mb-4">Construction</h2>
            <div className="bg-bg3 p-6 rounded-xl">
              <ul className="space-y-3 text-text-secondary">
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div><strong className="text-text-primary">Flexible Tube:</strong> UHMWPE or Polyurethane (food-grade options available)</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div><strong className="text-text-primary">Spiral Screw (Auger):</strong> Spring Steel or Stainless Steel</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div><strong className="text-text-primary">Hopper:</strong> MS or SS with optional vibrator and level sensors</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div><strong className="text-text-primary">Drive System:</strong> Heavy-duty geared motor with optional VFD</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div><strong className="text-text-primary">Discharge:</strong> Customizable for direct equipment integration</div>
                </li>
              </ul>
            </div>
          </section>

          {/* Applications */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-text-primary mb-4">Applications</h2>
            <div className="bg-bg3 p-6 rounded-xl">
              <ul className="space-y-3 text-text-secondary">
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Food powders (flour, sugar, spices, coffee, starch)</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Pharmaceutical powders and blends</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Chemical powders and granules</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Plastic pellets and regrind</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Animal feed ingredients and additives</div>
                </li>
              </ul>
            </div>
          </section>

          {/* Advantages */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-text-primary mb-4">Advantages</h2>
            <div className="bg-bg3 p-6 rounded-xl">
              <ul className="space-y-3 text-text-secondary">
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Space-saving design for compact or complex layouts</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Gentle product handling without degradation</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Highly customizable length, diameter, and capacity</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Suitable for both continuous and batch feeding</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>High hygiene standards and safe operation</div>
                </li>
              </ul>
            </div>
          </section>

          {/* Conclusion */}
          <section className="mb-10">
            <div className="bg-bg3 p-6 rounded-xl">
              <p className="text-text-secondary leading-relaxed">
                The <strong className="text-text-primary">Flexible Screw Conveyor from Vivian Conveyors</strong> offers a dependable, hygienic, and highly adaptable material handling solution. With its flexible design, sealed conveying system, and robust build quality, it meets the needs of modern manufacturing environments across multiple industries.
              </p>
            </div>
          </section>
    </BlogTemplate>
  );
};

export default FlexibleScrewConveyorBlog;
