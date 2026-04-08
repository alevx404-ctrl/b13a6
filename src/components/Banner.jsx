import React from "react";
import bannerImg from "../assets/banner.png";

export default function Banner() {
  return (
    <section className="px-6 lg:px-20 py-16">
      <div className="grid lg:grid-cols-2 items-center gap-12">
        {/* LEFT SIDE */}
        <div className="space-y-6">
          <p className="font-medium">
            <span className="bg-gradient-to-r from-[#4f39f6] to-purple-600 bg-clip-text text-transparent">
              New: AI-Powered Tools Available
            </span>
          </p>

          <h1 className="font-extrabold text-4xl md:text-5xl lg:text-6xl leading-tight">
            Supercharge Your <br />
            Digital Workflow
          </h1>

          <p className="text-gray-500 max-w-lg">
            Access premium AI tools, design assets, templates, and productivity
            software—all in one place. Start creating faster today.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <button className="btn bg-gradient-to-r from-[#4f39f6] to-purple-600 text-white border-none rounded-full px-6">
              Explore Products
            </button>

            <button className="relative bg-gradient-to-r from-[#4f39f6] to-purple-600 rounded-full p-[1px]">
              <span className="flex items-center justify-center bg-base-100 rounded-full px-6 py-2 ">
                <span class="bg-gradient-to-r from-[#4f39f6] to-purple-600 bg-clip-text text-transparent font-bold ">Learn More</span>
              </span>
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex justify-center lg:justify-end">
          <img
            src={bannerImg}
            alt="Banner"
            className="max-w-full lg:max-w-lg"
          />
        </div>
      </div>
    </section>
  );
}
