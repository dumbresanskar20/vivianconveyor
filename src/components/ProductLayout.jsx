import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const ProductLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-bg1">
      <Navbar />
      <main className="flex-1 w-full">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default ProductLayout;
