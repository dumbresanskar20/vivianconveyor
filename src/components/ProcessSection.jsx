import React from 'react';

const ProcessSection = ({
  title = "How We Work",
  subtitle = "Our streamlined process ensures efficient delivery and installation of your conveyor systems with minimal downtime and maximum performance.",
  steps = [],
  variant = 'default',
  background = 'dark',
  className = ''
}) => {
  const backgrounds = {
    dark: 'bg-bg1',
    darker: 'bg-bg1',
    default: 'bg-bg1'
  };

  const variants = {
    default: {
      card: 'bg-bg2 border-bg3',
      number: 'bg-[#E93535] text-[#E93535]-foreground',
      title: 'text-secondary',
      subtitle: 'text-secondary/75',
      description: 'text-secondary/75',
      listItem: 'text-secondary/75'
    },
    light: {
      card: 'bg-bg2 border-bg3',
      number: 'bg-[#E93535] text-[#E93535]-foreground',
      title: 'text-secondary',
      subtitle: 'text-secondary/75',
      description: 'text-secondary/75',
      listItem: 'text-secondary/75'
    }
  };

  const currentVariant = variants[variant];

  return (
    <section className={`py-16 ${backgrounds[background]} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block border border-[#E93535] rounded-full px-6 py-2 mb-6">
            <span className="text-[#E93535] text-sm font-semibold">Our Process</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
            {title}
          </h2>
          <p className="text-lg text-secondary/75 max-w-4xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className={`${currentVariant.card} rounded-xl p-8 border shadow-lg relative text-center`}>
              {/* Step Number */}
              <div className={`${currentVariant.number} w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold absolute -top-6 left-6 z-10`}>
                {String(index + 1).padStart(2, '0')}
              </div>

              {/* Icon */}
              {step.icon && (
                <div className="mb-6 text-4xl text-[#E93535] flex items-center justify-center ">
                  {step.icon}
                </div>
              )}

              {/* Title */}
              <h3 className={`text-2xl font-bold ${currentVariant.title} mb-4`}>
                {step.title}
              </h3>

              {/* Subtitle */}
              {step.subtitle && (
                <h4 className={`text-lg font-semibold ${currentVariant.subtitle} mb-4`}>
                  {step.subtitle}
                </h4>
              )}

              {/* Description */}
              {step.description && (
                <p className={`${currentVariant.description} mb-6 leading-relaxed`}>
                  {step.description}
                </p>
              )}

              {/* Key Activities */}
              {step.activities && step.activities.length > 0 && (
                <div>
                  <h5 className={`font-semibold ${currentVariant.title} mb-4 text-center`}>
                    Key Activities
                  </h5>
                  <ul className="space-y-3">
                    {step.activities.map((activity, actIndex) => (
                      <li key={actIndex} className={`flex items-start gap-3 ${currentVariant.listItem} text-left`}>
                        <span className="w-2 h-2 bg-[#E93535] rounded-full flex-shrink-0 mt-2"></span>
                        <span className="text-sm leading-relaxed">{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Call to Action 
        <div className="text-center mt-16 pt-12 border-t border-bg3">
          <h3 className="text-2xl md:text-3xl font-bold text-secondary mb-4">
            Have a material moving requirement?
          </h3>
          <p className="text-secondary/75 max-w-3xl mx-auto mb-8 leading-relaxed">
            Get in touch with our expert team to discuss your conveyor system needs and receive a customized solution that fits your industry requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-[#E93535] hover:bg-[#E93535]/90 text-[#E93535]-foreground font-semibold px-8 py-3 rounded-lg transition-colors duration-200">
              Contact Us Today
            </button>
            <button className="border border-bg3 hover:border-secondary/50 text-secondary/75 hover:text-secondary font-semibold px-8 py-3 rounded-lg transition-colors duration-200">
              Download Brochure
            </button>
          </div>
        </div>
*/}     
      </div>
    </section>
  );
};

export default ProcessSection;
