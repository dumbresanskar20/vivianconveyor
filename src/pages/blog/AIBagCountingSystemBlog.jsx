import React from 'react';
import BlogCTA from '../../components/BlogCTA';
import Navbar from '../../components/Navbar';
import blog59Image from '../../assets/blog59.png';

const AIBagCountingSystemBlog = () => {
  return (
    <div className="min-h-screen bg-bg2 text-foreground">
      {/* Navbar */}
      <Navbar />

      {/* Article */}
      <article className="max-w-4xl mx-auto px-4 pt-24 pb-12">
        {/* Meta */}
        <div className="mb-8">
          <span className="text-brand text-sm font-medium">AI & Automation</span>
          <span className="text-text-muted mx-2">•</span>
          <span className="text-text-muted text-sm">December 1, 2025</span>
          <span className="text-text-muted mx-2">•</span>
          <span className="text-text-muted text-sm">6 min read</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
          AI Camera Based Counting for Different Colour Bags
        </h1>

        {/* Excerpt */}
        <p className="text-xl text-text-secondary mb-8 leading-relaxed">
          Discover Vivian&apos;s colour-based bag counting system with camera, controller, Wi-Fi data transfer, and reporting. Improve accuracy and tracking in conveyor operations.
        </p>

        {/* CTA after title */}
        <BlogCTA />

        {/* Featured Image */}
        <div className="mb-12 rounded-xl overflow-hidden">
          <img
            src={blog59Image}
            alt="AI Camera Based Bag Counting System"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Content */}
        <div className="prose prose-lg prose-invert max-w-none">
          {/* Introduction */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-text-primary mb-4">Vivian Bag Counting Based On Different Colours Of Bags</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              The system consists of:
            </p>
            <div className="bg-bg3 p-6 rounded-xl">
              <ol className="space-y-2 text-text-secondary list-decimal list-inside">
                <li>Camera</li>
                <li>Controller Unit with Wi-Fi</li>
                <li>Lighting arrangement</li>
                <li>Monitor set up</li>
              </ol>
            </div>
            <p className="text-text-secondary leading-relaxed mt-4">
              All the above items will be fixed on the conveyor.
            </p>
          </section>

          {/* Software Programs */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-text-primary mb-4">Software Programs</h2>
            <div className="bg-bg3 p-6 rounded-xl">
              <p className="text-text-secondary leading-relaxed mb-4">
                There are two software programs:
              </p>
              <ul className="space-y-2 text-text-secondary">
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>One software is installed in the <strong className="text-text-primary">Control Unit</strong>.</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Other software will be installed in the <strong className="text-text-primary">Desktop PC</strong> (provided by the customer) to collect the count data from the control Unit.</div>
                </li>
              </ul>
            </div>
          </section>

          {/* Training Process */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-text-primary mb-4">Initial Training Process</h2>
            <div className="bg-bg3 p-6 rounded-xl">
              <p className="text-text-secondary leading-relaxed mb-4">
                Initially, for <strong className="text-brand">6 to 7 loadings</strong>, video will be recorded, and bags will be trained for identification based on colour. This will be done manually by our Engineer.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Customers should load different colour bags during the initial training period so that the bag training in the controller will be completed.
              </p>
            </div>
          </section>

          {/* Operation */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-text-primary mb-4">System Operation</h2>
            <div className="bg-bg3 p-6 rounded-xl space-y-4">
              <p className="text-text-secondary leading-relaxed">
                Once the training is complete, the controller will be loaded with the program to detect and count different-coloured bags. The data will be transferred to the desktop PC through Wi-Fi.
              </p>
              <p className="text-text-secondary leading-relaxed">
                The provision of Wi-Fi to access the controller unit is within the customer&apos;s scope. Also, a desktop PC should be provided by the customer to install the software for collecting the data from the Controller unit.
              </p>
            </div>
          </section>

          {/* Data Management */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-text-primary mb-4">Data Management & Reporting</h2>
            <div className="bg-bg3 p-6 rounded-xl space-y-4">
              <p className="text-text-secondary leading-relaxed">
                Each loading completion can be reset from the desktop PC. Once the reset is done, the data corresponding to the specific loading will be recorded for report generation.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Video with marking of the bag number will be recorded in the controller unit. This video can be downloaded once a day from the desktop PC through Wi-Fi setup.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Since this is a low-end system, the recorded video in the controller will be erased after 1 day. (It can be downloaded in a PC at the end of the day)
              </p>
            </div>
          </section>

          {/* Important Notes */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-text-primary mb-4">Important Notes</h2>
            <div className="bg-yellow-900/30 border border-yellow-600/50 p-6 rounded-xl space-y-4">
              <div className="flex items-start">
                <span className="text-yellow-500 mr-3 text-xl">⚠️</span>
                <p className="text-text-secondary leading-relaxed">
                  <strong className="text-yellow-400">LIGHTING REQUIREMENT:</strong> Please ensure proper bright lighting is provided in the field at the time of loading, whether day or night. If there is a lighting issue, then the different types of bags cannot be identified and counted precisely.
                </p>
              </div>
              <div className="flex items-start">
                <span className="text-yellow-500 mr-3 text-xl">⚠️</span>
                <p className="text-text-secondary leading-relaxed">
                  <strong className="text-yellow-400">COLOUR DIFFERENCE:</strong> There should be a clear difference in the color of the bags to sort based on colors and count. If the color difference is not clearer, the count based on bag color will not be perfect.
                </p>
              </div>
            </div>
          </section>

          {/* Customer Requirements */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-text-primary mb-4">Customer Requirements</h2>
            <div className="bg-bg3 p-6 rounded-xl">
              <ul className="space-y-2 text-text-secondary">
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Wi-Fi provision to access the controller unit</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Desktop PC for software installation and data collection</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Proper bright lighting at the loading area</div>
                </li>
                <li className="flex items-start">
                  <span className="text-brand mr-3 mt-1">•</span>
                  <div>Bags with clearly distinguishable colours</div>
                </li>
              </ul>
            </div>
          </section>
        </div>

        {/* Tags */}
        <div className="mt-12 pt-8 border-t border-border-dark">
          <div className="flex flex-wrap gap-2">
            {['ai-counting', 'bag-counting-system', 'colour-detection', 'conveyor-automation', 'industrial-ai', 'smart-conveyor', 'wifi-monitoring'].map((tag) => (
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

export default AIBagCountingSystemBlog;
