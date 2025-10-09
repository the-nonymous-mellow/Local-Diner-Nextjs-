"use client";

import Image from "next/image";
import React from "react";

const MenuHeader = () => {
  return (
    <section
      className="py-25 px-6 md:px-12 text-white"
      style={{
        background: "linear-gradient(to right, #F57C00, #E65100)",
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-1/2 text-center md:text-left space-y-4">
          <h1 className="text-5xl font-bold leading-tight">Our Menu</h1>
          <h2 className="text-2xl font-semibold text-yellow-300">
            Delicious Meals Made with Love
          </h2>
          <p className="text-lg text-orange-100 max-w-md">
            From hot tea breakfasts to satisfying dinners, every dish is crafted
            with the finest ingredients and served with a smile.
          </p>
        </div>

        <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
          <div className="w-80 h-80 rounded-2xl overflow-hidden border-2 border-orange-100">
            <Image
              src="/images/featured/classic-pancakes-1.jpg"
              alt="Classic Pancakes"
              width={320}
              height={320}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuHeader;
