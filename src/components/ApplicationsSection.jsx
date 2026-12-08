import React from 'react';

const ApplicationsSection = ({
  title = "Applications",
  productName = "",
  subtitle = "Versatile solutions for diverse material handling challenges",
  applications = [],
  bottomSection = null,
}) => {

  return (
    <section className={`py-16 bg-bg2`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            {title} {productName && (
              <>of <span className="text-[#E93535]">{productName}</span></>
            )}
          </h2>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Applications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          {applications.map((application, index) => (
            <div 
              key={index} 
              className="bg-muted border border-border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:border-[#E93535]/50"
            >
              {/* Icon */}
              {application.icon && (
                <div className="mb-4 flex justify-center">
                  <div className="text-5xl text-foreground">
                    {application.icon}
                  </div>
                </div>
              )}

              {/* Title */}
              <h3 className="text-lg font-bold text-foreground mb-3">
                {application.title}
              </h3>

              {/* Description */}
              {application.description && (
                <p className="text-secondary/70 text-sm leading-relaxed">
                  {application.description}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        {bottomSection && (
          <div className="bg-muted rounded-xl p-8 md:p-12 text-center">
            {bottomSection.title && (
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                {bottomSection.title}
              </h3>
            )}
            {bottomSection.description && (
              <p className="text-secondary leading-relaxed max-w-5xl mx-auto">
                {bottomSection.description}
              </p>
            )}
            {bottomSection.content && (
              <div className="mt-6">
                {bottomSection.content}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default ApplicationsSection;
