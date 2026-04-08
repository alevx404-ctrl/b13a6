import React from "react";

export default function Rating() {
  return (
    <section className="bg-gradient-to-r from-[#4f39f6] to-purple-600 text-white">

      <div className="max-w-7xl mx-auto py-10">

        <div className="grid grid-cols-1 sm:grid-cols-3 text-center">

          <div className="py-6">
            <h1 className="text-3xl lg:text-4xl font-bold">50K+</h1>
            <p className="opacity-90">Active Users</p>
          </div>

          <div className="py-6 border-y sm:border-y-0 sm:border-x border-white/30">
            <h1 className="text-3xl lg:text-4xl font-bold">200+</h1>
            <p className="opacity-90">Premium Tools</p>
          </div>

          <div className="py-6">
            <h1 className="text-3xl lg:text-4xl font-bold">4.9</h1>
            <p className="opacity-90">Average Rating</p>
          </div>

        </div>

      </div>

    </section>
  );
}