"use client";

import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#111827] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12 md:flex md:justify-between md:items-start gap-8">
        
        <div className="mb-8 md:mb-0">
          <h2 className="text-2xl font-bold text-orange-500 mb-2">Local Diner</h2>
          <p className="text-gray-300">Where every byte feels like home</p>
        </div>

        <div className="flex space-x-4 items-center justify-start md:justify-end">
          <a href="#" className="hover:text-orange-500 transition-colors">
            <Facebook size={20} />
          </a>
          <a href="#" className="hover:text-orange-500 transition-colors">
            <Instagram size={20} />
          </a>
          <a href="#" className="hover:text-orange-500 transition-colors">
            <Twitter size={20} />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <hr className="border-gray-700" />
      </div>

      <div className="text-center text-gray-400 py-6">
        &copy; 2025 Local Diner. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
