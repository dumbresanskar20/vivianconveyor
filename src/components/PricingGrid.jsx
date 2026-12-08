import React from 'react';
import PricingCard from './PricingCard';

const PricingGrid = ({
  title = "Our Products & Pricing",
  subtitle = "Explore our range of conveyor solutions with competitive pricing",
  pricingData = [],
  columns = 2,
  gap = 8,
  className = ""
}) => {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 lg:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 xl:grid-cols-4'
  };

  const gridGap = {
    4: 'gap-4',
    6: 'gap-6',
    8: 'gap-8',
    10: 'gap-10',
    12: 'gap-12'
  };

  return (
    <section className={`py-16 bg-card ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-foreground max-w-3xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {/* Pricing Cards Grid */}
        <div className={`grid ${gridCols[columns]} ${gridGap[gap]} justify-items-center`}>
          {pricingData.map((item, index) => (
            <PricingCard
              key={index}
              title={item.title}
              price={item.price}
              priceNote={item.priceNote}
              videoSrc={item.videoSrc}
              videoThumbnail={item.videoThumbnail}
              specifications={item.specifications}
              clientDescription={item.clientDescription}
              contactButtonText={item.contactButtonText}
              onContactClick={item.onContactClick}
              className="w-full"
            />
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-foreground mb-4">
            Need a custom solution? We offer tailored conveyor systems for your specific requirements.
          </p>
          <button className="bg-[#E93535] hover:bg-red-700 text-foreground px-8 py-3 rounded-lg font-semibold transition-colors">
            Request Custom Quote
          </button>
        </div>
      </div>
    </section>
  );
};

export default PricingGrid;
