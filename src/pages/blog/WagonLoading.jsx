import React from 'react';
import { Link } from 'react-router-dom';
import BlogCTA from '../../components/BlogCTA';
import VideoPlayer from '../../components/VideoPlayer';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const WagonLoading = () => {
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
            <span className="text-red-500">Wagon Loading</span>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Wagon Loading</h1>
          <div className="flex items-center space-x-4 text-gray-400 mb-6">
            <span>December 18, 2022</span>
            <span>•</span>
            <span>12 min read</span>
            <span>•</span>
            <span className="bg-blue-600 px-2 py-1 rounded text-xs">Rail Transport</span>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          <div className="bg-gray-800 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-red-400 mb-4">Vivian Conveyor's wagon loading and unloading conveyors aid Adani Cement's faster wagon loading</h2>
            <p className="text-gray-300">
              Vivian Conveyor's newly delivered conveyors are enabling Adani cement significantly curtail loading time for rail wagon rakes. The added benefits include saving on labour costs; faster rakes turn round.
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-blue-400 mb-4">Revolutionary Butterfly Conveyors</h2>
            <p className="text-gray-300 mb-4">
              Cement bags loading in railway wagon rakes has attained a new dimension through the new ten sets of 'butterfly conveyors' (name based on the design of Vivian conveyors) recently delivered and commissioned by Vivian Conveyors for Adani Cement's Rabariyawas Cement siding at Rajasthan, located within the cement production plant of Adani Cement.
            </p>
            <p className="text-gray-300">
              The mechanisation of loading the break bulk cement bags from trucks to the railway wagon rakes, aided by the conveyors, has contributed to large-scale productivity improvement. This has also resulted in the curtailment of labour costs, and faster wagon rakes turn around, thereby avoiding chances of incurring demurrage charges from the Indian Railways.
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-green-400 mb-4">Productivity Performance</h2>
            <p className="text-gray-300 mb-4">
              Mentioning the productivity of the 'butterfly conveyors', "Through the electrically operated conveyors, complete 1200 cement bags can be loaded or unloaded in full one hour in one covered railway wagon. This used to earlier take close to 6 hours with the involvement of 12 labourers unloading the cement bags from the trucks and transferring them to wagons, and subsequently stacking them."
            </p>
            <p className="text-gray-300 mb-4">
              "Now with the 6-meter conveyors, one end of the machine is placed on the truck body floor or ground, conventional wooden-bodied truck and the other end is placed on the wagon door entrance for every easy movement of the cement bags from one end to the other or vice versa."
            </p>
            <p className="text-gray-300">
              "With wheels attached below the structure of conveyors, they can be shifted manually from one wagon door to the other to facilitate quicker loading and stacking of the cement bags." Adani Cement weekly loads three full 58 wagon rakes from Rabariyawas siding.
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-yellow-400 mb-4">Why Adani Chose Vivian Conveyors</h2>
            <p className="text-gray-300 mb-4">
              "The decision of Adani Cements to acquire Vivian conveyor's wagon loading conveyor has been on past credentials, where Vivian has successfully delivered and commissioned the butterfly conveyors at their rail cement siding at Sankrial in West Bengal, near Kolkata. Besides, the positive performance credentials with other cement loading facilities were also behind the decision to go for Vivian machines."
            </p>
            <p className="text-gray-300">
              "However, importantly it has been the reliable performance of the machine, ease of maintenance and higher machine availability behind choosing our conveyors compared to competitive offerings."
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-purple-400 mb-4">Technical Features & Benefits</h2>
            <p className="text-gray-300 mb-4">
              The conveyors made at Vivian's Pune facility, feature ease of transportation. The, fully assembled, the entire structure can be directly transported to the work site/ railway or truck siding and can be commissioned in a day. While appropriate levels of fabrication and welding make the machines durable, enabling them to withstand rough handling.
            </p>
            <p className="text-gray-300">
              The self-lubricating gearbox and bearings make the 'butterfly' conveyors easy to maintain.
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Central Railside Warehouse Installation</h2>
            <p className="text-gray-300 mb-4">
              One of Vivian Conveyors' recent vital installations is at Central Railside Warehouse's facility for cement at Shakurbasti under Northern Railways.
            </p>
            <p className="text-gray-300 mb-4">
              To facilitate faster unloading of cement bags from the railway wagon rakes and to stack at the warehouse, CRWC has recently installed, Vivian's fixed end-to-end conveyors and mobile conveyors. The fixed conveyors assist direct loading & unloading of the cement bags on the trucks parked on the other end of the warehouse following the unloading and stacking of the cement bags from the railway wagons.
            </p>
            <p className="text-gray-300">
              While the mobile conveyors with wheels attached below the structure can be positioned in any location inside the warehouse for stacking the cement bags.
            </p>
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

export default WagonLoading;
