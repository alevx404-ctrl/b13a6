import { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Rating from "./components/Rating";
import MainSection from "./components/MainSection";
import ThreeSteps from "./components/ThreeSteps";
import PricingSection from "./components/PricingSection";
import FooterSection from "./components/Footer";

function App() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <>
      <Navbar cartCount={cartCount} />
      <Banner />
      <Rating />
      <MainSection setCartCount={setCartCount} />
      <ThreeSteps />
      <PricingSection />
      <FooterSection />

      {/* GLOBAL TOAST CONFIG */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </>
  );
}

export default App;