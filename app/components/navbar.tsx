import React from "react";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-black text-white z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-1">
            <img src="/lo.png" alt="Logo" className="h-10 w-10 object-contain" />
            <span className="text-[32px] font-bold tracking-wide italic">
              Dgrayonline
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
