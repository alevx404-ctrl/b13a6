import React from "react";
import { User, Box, Rocket } from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Create Account",
    desc: "Sign up for free in seconds. No credit card required to get started.",
    icon: <User size={28} />
  },
  {
    id: "02",
    title: "Choose Products",
    desc: "Browse our catalog and select the tools that fit your needs.",
    icon: <Box size={28} />
  },
  {
    id: "03",
    title: "Start Creating",
    desc: "Download and start using your premium tools immediately.",
    icon: <Rocket size={28} />
  }
];

export default function StepsSection() {
  return (
    <section className="px-6 lg:px-20 py-16">
      
      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h2 className="font-extrabold text-3xl md:text-4xl">
          Get Started In 3 Steps
        </h2>
        <p className="text-gray-500">
          Start using premium digital tools in minutes, not hours.
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {steps.map((step) => (
          
          <div
            key={step.id}
            className="relative p-[1.5px] rounded-xl bg-gradient-to-r from-[#4f39f6] to-purple-600"
          >
            <div className="bg-base-100 rounded-xl p-8 text-center space-y-5 h-full">

              {/* Step Number */}
              <span className="absolute top-4 right-4 text-xs bg-gradient-to-r from-[#4f39f6] to-purple-600 text-white px-2 py-1 rounded-full">
                {step.id}
              </span>

              {/* Icon */}
              <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-purple-100 text-[#4f39f6]">
                {step.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm">
                {step.desc}
              </p>

            </div>
          </div>

        ))}
      </div>
    </section>
  );
}