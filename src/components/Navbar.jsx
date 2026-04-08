import React from "react";

const Navbar = ({ cartCount }) => {
  return (
    <div className="navbar bg-base-100 shadow-sm px-6">
      <div className="navbar-start">
        <a className="text-xl font-bold ">
          <span class="bg-gradient-to-r from-[#4f39f6] to-purple-600 bg-clip-text text-transparent">
            DigiTools
          </span>
        </a>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="flex gap-6 font-medium">
          <li>Products</li>
          <li>Features</li>
          <li>Pricing</li>
          <li>Testimonials</li>
          <li>FAQ</li>
        </ul>
      </div>

      <div className="navbar-end flex items-center gap-4">
        <div className="relative">
          <button className="text-xl">🛒</button>

          <span className="absolute -top-1 -right-2 bg-primary text-white text-xs rounded-full px-1">
            {cartCount}
          </span>
        </div>
        <h1>Login</h1>
        <button className="btn btn-primary bg-gradient-to-r from-[#4f39f6] to-purple-600 border-none rounded-full">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Navbar;
