import React from "react";

export default function ProductCard({ tool, addToCart }) {
  return (
    <div className="h-full p-[1.5px] rounded-xl bg-gradient-to-r from-[#4f39f6] to-purple-600">
      
      <div className="h-full flex flex-col justify-between border rounded-xl p-6 bg-white">

        {/* Top Section */}
        <div className="space-y-4">

          {/* Icon + Tag */}
          <div className="flex justify-between items-center">
            <img
              src={tool.icon}
              alt={tool.name}
              className="w-8 h-8 object-contain"
            />
            <span className="badge">{tool.tagType}</span>
          </div>

          <h2 className="text-xl font-semibold">{tool.name}</h2>

          <p className="text-gray-500 text-sm line-clamp-3">
            {tool.description}
          </p>

          <h3 className="text-lg font-bold">
            ${tool.price}
            <span className="text-sm text-gray-400">/{tool.period}</span>
          </h3>

          {/* Features */}
          <ul className="text-sm space-y-2">
            {tool.features.map((f, index) => (
              <li key={index} className="flex items-center gap-2">
                <span className="text-green-500">✔</span>
                {f}
              </li>
            ))}
          </ul>

        </div>

        {/* Button (always aligned at bottom) */}
        <button
          onClick={() => addToCart(tool)}
          className="mt-6 btn bg-gradient-to-r from-[#4f39f6] to-purple-600 text-white border-none rounded-full w-full"
        >
          Buy Now
        </button>

      </div>
    </div>
  );
}