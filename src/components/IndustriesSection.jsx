import React from 'react';

const IndustriesSection = ({
  title = "Industries We Serve",
  subtitle = "Vivian acts as a matchmaker to ensure the operation side of the business creates the highest level of efficiency to fulfill their customer services and promises.",
  industries = [],
  additionalIndustries = [],
  background = 'dark',
  className = ''
}) => {
  const backgrounds = {
    dark: 'bg-bg1',
    darker: 'bg-bg1',
    default: 'bg-bg1'
  };

  return (
    <section className={`py-16 ${backgrounds[background]} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
            {title}
          </h2>
          <p className="text-lg text-secondary/75 max-w-4xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {industries.map((industry, index) => (
            <div 
              key={index} 
              className="bg-bg2 border border-[#E93535] rounded-xl p-8 hover:shadow-lg transition-all duration-300"
            >
              {/* Icon */}
              {industry.icon && (
                <div className="mb-6 text-4xl text-[#E93535]">
                  {industry.icon}
                </div>
              )}

              {/* Title */}
              <h3 className="text-2xl font-bold text-secondary mb-4">
                {industry.title}
              </h3>

              {/* Description */}
              {industry.description && (
                <p className="text-secondary/75 mb-6 leading-relaxed">
                  {industry.description}
                </p>
              )}

              {/* Features/Tags */}
              {industry.features && industry.features.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {industry.features.map((feature, featureIndex) => (
                    <span 
                      key={featureIndex}
                      className="bg-bg3 text-secondary/75 px-3 py-1 rounded-full text-sm"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Industries */}
        {additionalIndustries && additionalIndustries.length > 0 && (
          <div className="bg-bg2 border border-bg3 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-secondary mb-8 text-center">
              Additional Industries
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {additionalIndustries.map((industry, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-[#E93535] rounded-full flex-shrink-0"></span>
                  <span className="text-secondary/75">{industry}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default IndustriesSection;
