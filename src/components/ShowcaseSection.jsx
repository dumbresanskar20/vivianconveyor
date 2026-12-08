import React from "react";

const ShowcaseSection = ({
  title,
  subtitle,
  tabs = [],
  activeTab = 0,
  onTabChange,
  children,
}) => (
  <section className="py-12 bg-bg3">
    <div className="max-w-5xl mx-auto text-center mb-8">
      <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-2">{title}</h2>
      {subtitle && (
        <p className="text-secondary/75 text-base md:text-lg">{subtitle}</p>
      )}
    </div>
    {tabs.length > 0 && (
      <div className="flex justify-center gap-8 mb-8 ">
        {tabs.map((tab, idx) => (
          <button
            key={tab}
            className={`text-sm md:text-base font-medium px-2 pb-1 border-b-2 transition-all ${
              activeTab === idx
                ? "text-secondary border-[#E93535]"
                : "text-secondary/75 border-transparent hover:text-secondary"
            }`}
            onClick={() => onTabChange && onTabChange(idx)}
          >
            {tab}
          </button>
        ))}
      </div>
    )}
    <div className="max-w-4xl mx-auto bg-bg3">
      <div className="bg-bg1 rounded-xl p-8 md:p-10 shadow border border-bg3 bg-bg2">
        {children}
      </div>
    </div>
  </section>
);

export default ShowcaseSection;
