import React from "react";
import { toast } from "react-toastify";

export default function Cart({ cart, removeItem, checkout }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleRemove = (id) => {
    removeItem(id);
    toast.info("Item removed from cart 🗑️", {
      position: "top-right",
    });
  };

  const handleCheckout = () => {
    checkout();
    toast.success("Checkout successful 🎉", {
      position: "top-right",
    });
  };

  if (cart.length === 0) {
    return <p className="text-center text-gray-500">Your cart is empty</p>;
  }

  return (
    <div className="max-w-3xl mx-auto border rounded-xl p-6 space-y-6">
      <h2 className="text-xl font-semibold">Your Cart</h2>

      {cart.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center bg-gray-100 p-4 rounded-lg"
        >
          <div className="flex items-center gap-3">
            <img
              src={item.icon}
              alt={item.name}
              className="w-8 h-8 object-contain"
            />
            <div>
              <p>{item.name}</p>
              <p className="text-sm text-gray-500">${item.price}</p>
            </div>
          </div>

          <button
            onClick={() => handleRemove(item.id)}
            className="text-red-500 text-sm"
          >
            Remove
          </button>
        </div>
      ))}

      <div className="flex justify-between font-semibold">
        <span>Total:</span>
        <span>${total}</span>
      </div>

      <button
        onClick={handleCheckout}
        className="btn btn-primary w-full rounded-full"
      >
        Proceed To Checkout
      </button>
    </div>
  );
}