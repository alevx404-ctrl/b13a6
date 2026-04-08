import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

import ProductCard from "./ProductCard";
import Cart from "./Cart";

export default function MainSection({ setCartCount }) {

  const [tools, setTools] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // fetch JSON
  useEffect(() => {
    fetch("/tools.json")
      .then(res => res.json())
      .then(data => setTools(data));
  }, []);

  // update navbar count
  useEffect(() => {
    setCartCount(cart.length);
  }, [cart]);

  const addToCart = (tool) => {
    const exists = cart.find(item => item.id === tool.id);

    if (exists) {
      toast.warning("Item already in cart ⚠️", {
        position: "top-right",
      });
      return;
    }

    setCart([...cart, tool]);

    toast.success("Added to cart 🛒", {
      position: "top-right",
    });
  };

  const removeItem = (id) => {
    const newCart = cart.filter(item => item.id !== id);
    setCart(newCart);

    toast.info("Item removed from cart 🗑️", {
      position: "top-right",
    });
  };

  const checkout = () => {
    if (cart.length === 0) {
      toast.error("Cart is empty ❌", {
        position: "top-right",
      });
      return;
    }

    setCart([]);
    toast.success("Checkout successful 🎉", {
      position: "top-right",
    });
  };

  return (
    <section className="px-6 lg:px-20 py-16">

      {/* Title */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold">Premium Digital Tools</h1>
        <p className="text-gray-500 mt-3 max-w-xl mx-auto">
          Choose from our curated collection of premium digital products designed
          to boost your productivity and creativity.
        </p>

        {/* Toggle Buttons */}
        <div className="flex justify-center mt-6 gap-3">

          <button
            className={`btn bg-gradient-to-r from-[#4f39f6] to-purple-600 text-white border-none rounded-full px-6 ${!showCart ? "btn-primary" : "btn-outline"}`}
            onClick={() => setShowCart(false)}
          >
            Products
          </button>

          <button
            className={`btn border-[#4f39f6] border-2 rounded-full ${showCart ? "" : "btn-outline"}`}
            onClick={() => setShowCart(true)}
          >
            <span className="bg-gradient-to-r font-bold from-[#4f39f6] to-purple-600 bg-clip-text text-transparent">
              Cart ({cart.length})
            </span>
          </button>

        </div>
      </div>

      {/* Content */}

      {showCart ? (
        <Cart cart={cart} removeItem={removeItem} checkout={checkout} />
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map(tool => (
            <ProductCard key={tool.id} tool={tool} addToCart={addToCart} />
          ))}
        </div>
      )}

    </section>
  );
}