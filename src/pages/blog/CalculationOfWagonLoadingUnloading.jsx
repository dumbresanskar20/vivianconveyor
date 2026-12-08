import React from 'react';
import { Link } from 'react-router-dom';
import BlogCTA from '../../components/BlogCTA';
import VideoPlayer from '../../components/VideoPlayer';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const CalculationOfWagonLoadingUnloading = () => {
  return (
    <div className="min-h-screen bg-bg2 text-foreground">
      <Navbar />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-32">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <div className="flex items-center space-x-2 text-sm text-foreground">
            <Link to="/" className="hover:text-red-500 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-red-500 transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="text-red-500">Calculation of Wagon Loading & Unloading</span>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Calculation of Wagon Loading & Unloading</h1>
          <div className="flex items-center space-x-4 text-gray-400 mb-6">
            <span>December 18, 2022</span>
            <span>•</span>
            <span>8 min read</span>
            <span>•</span>
            <span className="bg-blue-600 px-2 py-1 rounded text-xs">Rail Transport</span>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          <div className="bg-gray-800 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-red-400 mb-4">Required Number & Conveyors Required</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-600">
                <thead>
                  <tr className="bg-gray-700">
                    <th className="border border-gray-600 p-3 text-left">Sr. No.</th>
                    <th className="border border-gray-600 p-3 text-left">Description</th>
                    <th className="border border-gray-600 p-3 text-left">Doors</th>
                    <th className="border border-gray-600 p-3 text-left">Number of Conveyor on 1st Wagon Door</th>
                    <th className="border border-gray-600 p-3 text-left">Number of Conveyor on 2nd Wagon Door</th>
                    <th className="border border-gray-600 p-3 text-left">Total No. Door & Conveyor for Entire Wagon Rake</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-600 p-3">1.</td>
                    <td className="border border-gray-600 p-3">1 WAGON</td>
                    <td className="border border-gray-600 p-3">2 NOS.</td>
                    <td className="border border-gray-600 p-3">1 NO. (1 EACH DOOR)</td>
                    <td className="border border-gray-600 p-3">1 NO. (1 EACH DOOR)</td>
                    <td className="border border-gray-600 p-3">116 NOS.</td>
                  </tr>
                  <tr className="bg-gray-700">
                    <td className="border border-gray-600 p-3">2.</td>
                    <td className="border border-gray-600 p-3">58 WAGON</td>
                    <td className="border border-gray-600 p-3">116 NOS.</td>
                    <td className="border border-gray-600 p-3">58 NOS.</td>
                    <td className="border border-gray-600 p-3">58 NOS.</td>
                    <td className="border border-gray-600 p-3">116 NOS.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-blue-400 mb-4">Basic Details</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>One wagon consisting of 60 Tons i.e. 60000 kgs</li>
              <li>Each bag weighs 50kgs i.e. 60000/50 = 1200 Bags</li>
              <li>Bags to be unloaded from door 1 = 600 Nos.</li>
              <li>Bags to be unloaded from door 2 = 600 Nos.</li>
            </ul>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-green-400 mb-4">A) Time calculation & labour required for unloading of wagon</h2>
            <p className="text-gray-300 mb-4">
              Time considers picking bags from the wagon and placing them on the conveyor required 5 sec, so in one minute, 12 bags can be placed on the conveyor from the wagon.
            </p>
            <div className="space-y-3 text-gray-300">
              <p>To unload 600 bags from door 1 – 600/12 = 50 minutes</p>
              <p>To unload 600 bags from door 2 – 600/12 = 50 minutes</p>
              <p>This is the approx—time considering 2 Nos. of labour on one wagon door & 2 labourers inside the warehouse. Similarly, two no's of labour will be required from the second wagon door and 2 no's of labour in the warehouse.</p>
              <div className="bg-green-700 p-4 rounded mt-4">
                <p className="font-bold">Total labour required – 8 Nos. to unload 1 wagon in 60 minus i.e 1 hour.</p>
                <p className="font-bold">Total labour required – 416 Nos. to unload 52 wagon in 60 minus i.e 1 hour.</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-yellow-400 mb-4">B) Time calculation & labour required for unloading of wagon</h2>
            <p className="text-gray-300 mb-4">
              Time considers picking bags from the wagon and placing them on the conveyor required 10 sec, so in one minute 6 bags can be placed on the conveyor from the wagon.
            </p>
            <div className="space-y-3 text-gray-300">
              <p>To unload 600 bags from door 1 – 600/6 = 100 minutes i.e. 1 hour & 40 minutes</p>
              <p>To unload 600 bags from door 2 – 600/6 = 100 minutes i.e. 1 hour & 40 minutes</p>
              <p>This is the approx. time considering 1 Nos. of labour on one wagon door & 2 labourers inside the warehouse. Similarly, 1 no's of labour will be required from the second wagon door and 2 no's of labour in the warehouse.</p>
              <div className="bg-yellow-700 p-4 rounded mt-4">
                <p className="font-bold">Total labour required – 6 Nos. to unload 1 wagon in 100 minutes i.e 1 hour & 40 minutes.</p>
                <p className="font-bold">Total labour required – 312 Nos. to unload 52 wagon in 100 minutes i.e 1 hour & 40 minutes</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-purple-400 mb-4">C) Time calculation & labour required for unloading of wagon</h2>
            <p className="text-gray-300 mb-4">
              Time considers picking bags from the wagon and placing them on the conveyor required 15 sec, so in one minute 4 bags can be placed on the conveyor from the wagon.
            </p>
            <div className="space-y-3 text-gray-300">
              <p>To unload 600 bags from door 1 – 600/4 = 150 minutes i.e. 2 hour & 30 minutes</p>
              <p>To unload 600 bags from door 2 – 600/4 = 150 minutes i.e. 2 hour & 30 minutes</p>
              <p>This is the approx. time considering 1 Nos. of labour on one wagon door & 1 labourers inside the warehouse. Similarly, 1 no's of labour will be required from the second wagon door and 1 no's of labour in the warehouse.</p>
              <div className="bg-purple-700 p-4 rounded mt-4">
                <p className="font-bold">Total labour required – 4 Nos. to unload 1 wagon in 150 minutes i.e 2 hours & 30 minutes.</p>
                <p className="font-bold">Total labour required – 208 Nos. to unload 52 wagon in 150 minutes i.e 2 hours & 30 minutes.</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg">
            <p className="text-gray-300">
              Know more about{' '}
              <Link to="/loose-grain" className="text-red-400 hover:text-red-300 underline">
                wagon loading and unloading.
              </Link>
            </p>
          </div>
        </div>
        </div>
      </main>

      <BlogCTA />
      <Footer />
    </div>
  );
};

export default CalculationOfWagonLoadingUnloading;
