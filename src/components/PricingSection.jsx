import React from "react";
import { toast } from "react-toastify";

const plans = [
  {
    name: "Starter",
    desc: "Perfect for getting started",
    price: 0,
    features: [
      "Access to 10 free tools",
      "Basic templates",
      "Community support",
      "1 project per month"
    ],
    button: "Get Started Free",
    highlight: false
  },
  {
    name: "Pro",
    desc: "Best for professionals",
    price: 29,
    features: [
      "Access to all premium tools",
      "Unlimited templates",
      "Priority support",
      "Unlimited projects",
      "Cloud sync",
      "Advanced analytics"
    ],
    button: "Start Pro Trial",
    highlight: true
  },
  {
    name: "Enterprise",
    desc: "For teams and businesses",
    price: 99,
    features: [
      "Everything in Pro",
      "Team collaboration",
      "Custom integrations",
      "Dedicated support",
      "SLA guarantee",
      "Custom branding"
    ],
    button: "Contact Sales",
    highlight: false
  }
];

export default function PricingSection() {

  const handlePlanClick = (plan) => {
    if (plan.name === "Starter") {
      toast.info("You're already on the free plan 👍", {
        position: "top-right",
      });
    }

    if (plan.name === "Pro") {
      toast.success("Pro trial started 🎉", {
        position: "top-right",
      });
    }

    if (plan.name === "Enterprise") {
      toast.info("Redirecting to sales team 📩", {
        position: "top-right",
      });
    }
  };

  return (
    <section className="px-6 lg:px-20 py-16">
      
      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h2 className="font-extrabold text-3xl md:text-4xl">
          Simple, Transparent Pricing
        </h2>
        <p className="text-gray-500">
          Choose the plan that fits your needs. Upgrade or downgrade anytime.
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">

        {plans.map((plan, index) => (

          <div
            key={index}
            className={`relative rounded-xl p-[1.5px] ${
              plan.highlight
                ? "bg-gradient-to-r from-[#4f39f6] to-purple-600"
                : "bg-gray-200"
            }`}
          >
            <div
              className={`rounded-xl p-8 h-full flex flex-col ${
                plan.highlight
                  ? "bg-gradient-to-r from-[#4f39f6] to-purple-600 text-white"
                  : "bg-base-100"
              }`}
            >

              {/* Badge */}
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-xs px-3 py-1 rounded-full font-medium">
                  Most Popular
                </span>
              )}

              {/* Title */}
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className={`text-sm mt-1 ${plan.highlight ? "text-white/80" : "text-gray-500"}`}>
                {plan.desc}
              </p>

              {/* Price */}
              <h2 className="text-3xl font-bold mt-4">
                ${plan.price}
                <span className={`text-sm font-normal ml-1 ${plan.highlight ? "text-white/80" : "text-gray-400"}`}>
                  /Month
                </span>
              </h2>

              {/* Features */}
              <ul className="mt-6 space-y-2 flex-1">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <span className="text-green-500">✔</span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Button */}
              <button
                onClick={() => handlePlanClick(plan)}
                className={`mt-6 rounded-full px-6 py-2 font-medium ${
                  plan.highlight
                    ? "bg-white text-[#4f39f6]"
                    : "bg-gradient-to-r from-[#4f39f6] to-purple-600 text-white"
                }`}
              >
                {plan.button}
              </button>

            </div>
          </div>

        ))}

      </div>
    </section>
  );
}