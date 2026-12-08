import React from 'react';
import BlogCTA from '../../components/BlogCTA';
import Navbar from '../../components/Navbar';

const LPGGasCylinderLoadingConveyorBlog = () => {
  return (
    <div className="min-h-screen bg-bg2 text-foreground">
      {/* Navbar */}
      <Navbar />

      {/* Article */}
      <article className="max-w-4xl mx-auto px-4 pt-24 pb-12">
        {/* Meta */}
        <div className="mb-8">
          <span className="text-brand text-sm font-medium">Industrial Equipment</span>
          <span className="text-text-muted mx-2">•</span>
          <span className="text-text-muted text-sm">December 1, 2025</span>
          <span className="text-text-muted mx-2">•</span>
          <span className="text-text-muted text-sm">5 min read</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
          LPG Gas Cylinder Loading & Unloading Conveyor
        </h1>

        {/* Excerpt */}
        <p className="text-xl text-text-secondary mb-8 leading-relaxed">
          Enhance safety and efficiency with LPG gas cylinder loading belt conveyors. Reduce manual handling, protect cylinder integrity, and improve loading productivity with Vivian Conveyors.
        </p>

        {/* CTA after title */}
        <BlogCTA />

        {/* Featured Image */}
        <div className="mb-12 rounded-xl overflow-hidden">
          <img
            src="https://www.vivianconveyors.com/images/gas-cylinder/lpg-cylinder-conveyor.jpg"
            alt="LPG Gas Cylinder Loading Belt Conveyor"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Content */}
        <div className="prose prose-lg prose-invert max-w-none">
          {/* Introduction */}
          <div className="bg-bg3 p-6 rounded-xl mb-8">
            <p className="text-text-secondary leading-relaxed">
              LPG Gas cylinder loading belt conveyors are essential in industries that handle LPG (liquefied petroleum gas) cylinders. They facilitate the safe and efficient transportation of cylinders during the loading and unloading processes.
            </p>
          </div>

          {/* Benefits Section */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-text-primary mb-4">Benefits of Gas Cylinder Loading Conveyors</h2>
            <div className="bg-bg3 p-6 rounded-xl">
              <ul className="space-y-4 text-text-secondary">
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>
                    <strong className="text-text-primary">Enhanced Safety:</strong> By automating the handling process, these conveyors reduce the risk of manual handling injuries and minimize cylinder damage.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>
                    <strong className="text-text-primary">Increased Efficiency:</strong> Automated systems streamline the loading and unloading processes, leading to higher throughput and reduced labor costs.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>
                    <strong className="text-text-primary">Improved Cylinder Integrity:</strong> Minimizing manual handling preserves the quality of gas cylinders, ensuring they remain in optimal condition for use.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>
                    <strong className="text-text-primary">Speed:</strong> Choose a conveyor with an operating speed that aligns with your loading and unloading timelines.
                  </div>
                </li>
              </ul>
            </div>
          </section>

          {/* Team Vivian Section */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-text-primary mb-4">How Team Vivian Ensures the Right Equipment is Selected</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              Before installing the Gas Cylinder Loading Conveyor System, our team evaluates several critical factors:
            </p>
            <div className="bg-bg3 p-6 rounded-xl">
              <ul className="space-y-4 text-text-secondary">
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>
                    <strong className="text-text-primary">Capacity Requirements:</strong> Assess the volume of cylinders to be handled to determine the appropriate conveyor capacity.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>
                    <strong className="text-text-primary">Space Constraints:</strong> Evaluate the available space to ensure the conveyor system fits within the operational area.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>
                    <strong className="text-text-primary">Integration with Existing Systems:</strong> Consider how the new conveyor will integrate with current equipment and workflows.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>
                    <strong className="text-text-primary">Safety Features:</strong> Vivian conveyors are equipped with safety sensors and emergency stop functions to protect operators.
                  </div>
                </li>
              </ul>
            </div>
          </section>

          {/* Conclusion */}
          <section className="mb-10">
            <div className="bg-bg3 p-6 rounded-xl">
              <p className="text-text-secondary leading-relaxed">
                Implementing a <strong className="text-text-primary">Vivian Conveyors gas cylinder loading conveyor system</strong> can significantly enhance operational efficiency and safety in gas-handling operations.
              </p>
            </div>
          </section>
        </div>

        {/* Tags */}
        <div className="mt-12 pt-8 border-t border-border-dark">
          <div className="flex flex-wrap gap-2">
            {['lpg-cylinder-conveyor', 'gas-cylinder-handling', 'loading-conveyor', 'industrial-safety', 'material-handling', 'automation'].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-bg3 text-text-muted text-sm rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>

      {/* CTA */}
      <BlogCTA />
    </div>
  );
};

export default LPGGasCylinderLoadingConveyorBlog;
