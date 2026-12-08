import React from 'react';

const NotableTechnicalFeatures = ({ title = 'Notable Technical Features', features }) => (
  <div className="bg-bg2 rounded-2xl p-8 mb-10">
    <h3 className="text-2xl md:text-3xl font-bold text-center text-secondary mb-8">
      {title}
    </h3>
    <div className="grid md:grid-cols-2 gap-6">
      {features.map((row, i) => (
       <div
       key={i}
       className="bg-bg3 border border-bg3 rounded-xl p-6 flex flex-col justify-center shadow-md min-h-[110px]"
     >
       <span className="inline-block text-xs font-medium mb-2 px-3 py-1 bg-bg1 text-secondary rounded-full border border-bg3 w-max">
         {row.label}
       </span>
       <span className="text-secondary font-semibold text-lg md:text-xl">
         {row.value}
       </span>
     </div>
      ))}
    </div>
  </div>
);

export default NotableTechnicalFeatures;
