import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const productGroups = [
  [
    { name: 'Telescopic Conveyor', href: '/telescopic-conveyor' },
    { name: 'Truck Loading Conveyor', href: '/truck-loader' },
    { name: 'Bag Stacker Conveyor', href: '/bag-stacker' },
    { name: 'Mobile Conveyor', href: '/mobile-conveyor' },
    { name: 'Multi Utility Conveyor', href: '/multi-utility-conveyor' },
    { name: 'Bag Diverter Conveyor', href: '/bag-diverter' },
  ],
  [
    { name: 'Incline Decline Conveyor', href: '/incline-decline-conveyor' },
    { name: 'Trough Belt Conveyor', href: '/trough-conveyor' },
    { name: 'Butterfly Conveyor', href: '/butterfly-conveyor' },
    { name: 'Overhead Conveyor', href: '/overhead-conveyors' },
    { name: 'Gravity Chute Conveyor', href: '/gravity-chute-conveyor' },
    { name: 'Stainless Steel Spiral Gravity Chute', href: '/spiral-gravity-chute' },
  ],
  [
    { name: 'Slat Chain Conveyor', href: '/chain-conveyor' },
    { name: 'Bucket Elevator', href: '/bucket-elevator' },
    { name: 'Vertical Conveyor', href: '/vertical-conveyor' },
    { name: 'Screw Conveyor', href: '/screw-conveyor' },
    { name: 'Wagon Loading Conveyor', href: '/wagon-loading-unloading' },
    { name: 'Overband Magnetic Separator', href: '/overband-magnetic-separator' },
  ],
  [
    { name: 'Tractor Conveyor', href: '/tractor-conveyor' },
    { name: 'Barge Conveyor', href: '/barge-conveyor' },
    { name: 'Crushing & Screen Plant', href: '/crushing-screening-plant' },
  ],
];

function ProductMenu({ onSelect }) {
  return (
    <div className="grid gap-4 p-3 lg:grid-cols-4 lg:gap-0 lg:p-5">
      {productGroups.map(links => (
        <ul key={links[0].href} className="border-t border-border pt-3 first:border-0 first:pt-0 lg:border-l lg:border-t-0 lg:px-3 lg:pt-0">
          {links.map(link => (
            <li key={link.href}>
              <a href={link.href} onClick={onSelect} className="block rounded-md px-2 py-2 text-base font-medium text-foreground hover:bg-primary/10 hover:text-primary focus-visible:text-primary lg:text-sm">
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrollStates, setScrollStates] = useState({});
  const navigate = useNavigate();

  const handleScroll = (dropdownName) => {
    const dropdown = document.getElementById(`dropdown-${dropdownName}`);
    if (dropdown) {
      const canScrollUp = dropdown.scrollTop > 0;
      const canScrollDown = dropdown.scrollTop < dropdown.scrollHeight - dropdown.clientHeight - 1;
      setScrollStates(prev => ({
        ...prev,
        [dropdownName]: { canScrollUp, canScrollDown }
      }));
    }
  };

  // Initialize scroll state when dropdown opens
  useEffect(() => {
    if (openDropdown) {
      setTimeout(() => handleScroll(openDropdown), 100);
    }
  }, [openDropdown]);

  const videoLinks = [
    // Column 1
    { name: 'Telescopic Conveyor', href: '/telescopic-conveyor-videos' },
    { name: 'Multi Utility Conveyor', href: '/multiutility-conveyor-videos' },
    { name: 'Mobile Conveyor', href: '/mobile-conveyor-videos' },
    { name: 'Wagon Loading/Unloading', href: '/wagon-loading-unloading-videos' },
    { name: 'Gravity Chute Conveyor', href: '/gravity-chute-conveyor-videos' },
    
    // Column 2
    { name: 'Overhead Conveyor', href: '/overhead-conveyor-videos' },
    { name: 'Overband Magnetic Separator', href: '/overband-magnetic-separator-videos' },
    { name: 'Incline Decline Conveyor', href: '/incline-decline-conveyor-videos' },
    { name: 'Truck Loader', href: '/truck-loader-videos' },
    { name: 'Tractor Conveyor', href: '/tractor-conveyor-videos' },
    
    // Column 3
    { name: 'Slat Chain Conveyor', href: '/slat-chain-conveyor-videos' },
    { name: 'Bag Stacker', href: '/bag-stacker-videos' },
    {name: 'Trough Conveyor', href: '/trough-conveyor-videos' },
    { name: 'SS Spiral Gravity Chute', href: '/stainless-steel-spiral-gravity-chute-videos' },
    { name: 'Bucket Elevator', href: '/bucket-elevator-videos' },
    
    // Column 4
    { name: 'Barge/Ship Loading', href: '/barge-ship-loading-videos' },
    { name: 'Vertical Conveyor', href: '/vertical-conveyor-videos' },
    {name: 'Butterfly Conveyor', href: '/butterfly-conveyor-videos' },
    {name: 'Bag Diverter', href: '/bag-diverter-videos' },
    { name: 'Other Conveyor', href: '/other-conveyor-videos' },
  ];

  const pricingLinks = [
    { name: 'Telescopic Conveyor Price', href: '/telescopic-conveyor-price' },
    { name: 'Truck Loader Price', href: '/truck-loader-price' },
    { name: 'Mobile Conveyor Price', href: '/mobile-conveyor-price' },
    { name: 'Bag Stacker Price', href: '/bag-stacker-price' },
    { name: 'Multi Utility Conveyor Price', href: '/multi-utility-conveyor-price' },
  ].sort((a, b) => a.name.localeCompare(b.name));

  const conveyorGuideLinks = [
    { name: 'Types of Conveyors', href: '/types-of-conveyors' },
    { name: 'Special Purpose Conveyor', href: '/special-purpose-conveyor' },
  ];

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Products', groups: productGroups },
    { name: 'Videos', dropdown: videoLinks },
    { name: 'Pricing', dropdown: pricingLinks },
    { name: 'Blog', href: '/blog' },
    { name: 'Conveyor Guide', dropdown: conveyorGuideLinks },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="text-2xl hover:opacity-80 transition-opacity duration-300 whitespace-nowrap">
              <span className="text-red-500 font-bold">vivian</span>{' '}
              <span className="text-gray-900 dark:text-gray-800">conveyors</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="ml-4 flex items-center space-x-4">
              {navItems.map((item) =>
  item.groups || item.dropdown ? (
    <div key={item.name} className={`group inline-block ${item.groups ? '' : 'relative'}`}>
      <button className="text-foreground hover:text-[#E93535] transition-colors duration-300 px-2 py-2 text-sm font-medium flex items-center whitespace-nowrap">
        {item.name}
        <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
      </button>
      <div className={`absolute left-1/2 transform -translate-x-1/2 ${item.groups ? 'w-[calc(100%-2rem)] max-w-5xl max-h-[calc(100dvh-5rem)] overflow-y-auto' : item.name === 'Videos' ? 'w-[720px]' : 'w-[480px]'} bg-background border border-border rounded-lg shadow-lg opacity-0 group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible invisible transition-all duration-200 z-50`}>
        {item.groups ? <ProductMenu /> : (
        <div className={`grid ${item.name === 'Videos' ? 'grid-cols-3' : 'grid-cols-2'} gap-1 p-6`}>
          {item.dropdown.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-3 py-2 text-foreground hover:bg-[#E93535]/10 hover:text-[#E93535] text-sm font-medium rounded-md transition-colors duration-200 border-b border-border/30 last:border-b-0"
            >
              {link.name}
            </a>
          ))}
        </div>
        )}
      </div>
    </div>
  ) : (
    <a
      key={item.name}
      href={item.href}
      className="text-foreground hover:text-[#E93535] transition-colors duration-300 px-2 py-2 text-sm font-medium whitespace-nowrap"
    >
      {item.name}
    </a>
  )
)}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-2">
            <Button 
              onClick={() => navigate('/contact')}
              className="bg-[#E93535] hover:bg-[#E93535]/90 text-white px-4 py-2 whitespace-nowrap"
            >
              Get Quote
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={isMenuOpen}
              variant="ghost"
              size="icon"
              onClick={() => {
                setIsMenuOpen(!isMenuOpen);
                if (isMenuOpen) setOpenDropdown(null);
              }}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain bg-card/95 backdrop-blur-lg border-b border-border">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) =>
  item.groups || item.dropdown ? (
    <div key={item.name} className="relative">
      <button
        className="w-full text-left text-foreground hover:text-[#E93535] block px-3 py-2 text-base font-medium transition-colors duration-300 flex items-center justify-between"
        aria-expanded={openDropdown === item.name}
        onClick={() => setOpenDropdown((open) => (open === item.name ? null : item.name))}
      >
        {item.name}
        <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
      </button>
      {/* Dropdown for mobile */}
      {openDropdown === item.name && (item.groups ? (
        <ProductMenu onSelect={() => setIsMenuOpen(false)} />
      ) : (
        <div className="relative">
          <div 
            id={`dropdown-${item.name}`}
            className="pl-3 pb-2 max-h-[240px] overflow-y-auto"
            onScroll={() => handleScroll(item.name)}
            onLoad={() => handleScroll(item.name)}
          >
            {item.dropdown.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-2 text-foreground hover:bg-[#E93535]/10 hover:text-[#E93535] text-base font-medium rounded-lg transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
          {/* Scroll Up Button */}
          {scrollStates[item.name]?.canScrollUp && (
            <button
              onClick={(e) => {
                e.preventDefault();
                const dropdown = document.getElementById(`dropdown-${item.name}`);
                dropdown.scrollBy({ top: -240, behavior: 'smooth' });
              }}
              className="absolute top-0 right-2 bg-[#E93535]/80 text-white rounded-full p-1 shadow-lg hover:bg-[#E93535] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
              </svg>
            </button>
          )}
          {/* Scroll Down Button */}
          {scrollStates[item.name]?.canScrollDown && (
            <button
              onClick={(e) => {
                e.preventDefault();
                const dropdown = document.getElementById(`dropdown-${item.name}`);
                dropdown.scrollBy({ top: 240, behavior: 'smooth' });
              }}
              className="absolute bottom-0 right-2 bg-[#E93535]/80 text-white rounded-full p-1 shadow-lg hover:bg-[#E93535] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          )}
        </div>
      ))}
    </div>
  ) : (
    <a
      key={item.name}
      href={item.href}
      className="text-foreground hover:text-[#E93535] block px-3 py-2 text-base font-medium transition-colors duration-300"
      onClick={() => setIsMenuOpen(false)}
    >
      {item.name}
    </a>
  )
)}
            <div className="px-3 py-2">
              <Button onClick={() => {
                setIsMenuOpen(false);
                navigate('/contact');
                window.scrollTo(0, 0);
              }} variant="default" size="sm" className="w-full bg-[#E93535] hover:bg-[#E93535]/90 text-[#E93535]-foreground">
                Get Quote
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
