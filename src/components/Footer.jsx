import React from "react";

export default function FooterSection() {
  return (
    <footer>

      {/* CTA SECTION */}
      <section className="px-6 lg:px-20 py-16 bg-gradient-to-r from-[#4f39f6] to-purple-600 text-white text-center">
        
        <h2 className="text-3xl md:text-4xl font-extrabold">
          Ready To Transform Your Workflow?
        </h2>

        <p className="mt-4 text-white/80 max-w-xl mx-auto">
          Join thousands of professionals who are already using DigiTools to work smarter.
          Start your free trial today.
        </p>

        <div className="flex justify-center gap-4 mt-6 flex-wrap">
          
          <button className="bg-white text-[#4f39f6] px-6 py-2 rounded-full font-medium">
            Explore Products
          </button>

          <button className="border border-white px-6 py-2 rounded-full font-medium">
            View Pricing
          </button>

        </div>

        <p className="text-sm text-white/70 mt-4">
          14-day free trial • No credit card required • Cancel anytime
        </p>

      </section>


      {/* FOOTER */}
      <section className="px-6 lg:px-20 py-16 bg-[#0b1220] text-gray-300">
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">DigiTools</h2>
            <p className="text-sm text-gray-400">
              Premium digital tools for creators, professionals, and businesses.
              Work smarter with our suite of powerful tools.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold text-white mb-3">Product</h3>
            <ul className="space-y-2 text-sm">
              <li>Features</li>
              <li>Pricing</li>
              <li>Templates</li>
              <li>Integrations</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white mb-3">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>About</li>
              <li>Blog</li>
              <li>Careers</li>
              <li>Press</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-white mb-3">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>Documentation</li>
              <li>Help Center</li>
              <li>Community</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-white mb-3">Social Links</h3>

            <div className="flex gap-3">

              {/* Replace these image links with your hosted icons */}

              <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png"
                  alt="YouTube"
                  className="w-4 h-4"
                />
              </div>

              <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1384/1384053.png"
                  alt="Facebook"
                  className="w-4 h-4"
                />
              </div>

              <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1384/1384065.png"
                  alt="Twitter"
                  className="w-4 h-4"
                />
              </div>

            </div>
          </div>

        </div>


        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4">
          
          <p>© 2026 DigiTools. All rights reserved.</p>

          <div className="flex gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Cookies</span>
          </div>

        </div>

      </section>
    </footer>
  );
}