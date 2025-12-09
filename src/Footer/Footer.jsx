import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* --- Brand --- */}
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">
              shoshopr
            </span>
          </Link>
          <p className="text-gray-400 text-sm leading-6">
            Your trusted marketplace for the latest fashion, gadgets, and home
            essentials. Quality products, fast delivery, best prices.
          </p>
        </div>

        {/* --- Customer Service --- */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Customer Service
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">
                Help & FAQs
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-white transition-colors">
                Shipping Policy
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-white transition-colors">
                Returns & Refunds
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-white transition-colors">
                Track Order
              </Link>
            </li>
          </ul>
        </div>

        {/* --- Company --- */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">About Us</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/about" className="hover:text-white transition-colors">
                Company Info
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-white transition-colors">
                Careers
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-white transition-colors">
                Blog
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* --- Newsletter --- */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Subscribe</h3>
          <p className="text-gray-400 text-sm mb-4">
            Get 10% off on your first order when you subscribe to our
            newsletter.
          </p>

          <div className="flex bg-gray-800 rounded-lg overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 bg-gray-800 text-sm text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <button className="px-4 bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors">
              Join
            </button>
          </div>

          {/* Social Icons - Placeholder for actual icons */}
          <div className="flex items-center gap-4 mt-4">
            <a href="#" className="hover:text-white transition-colors">
              <i className="fa-brands fa-facebook-f text-xl"></i> {/* Replace with Lucide icon */}
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <i className="fa-brands fa-instagram text-xl"></i> {/* Replace with Lucide icon */}
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <i className="fa-brands fa-twitter text-xl"></i> {/* Replace with Lucide icon */}
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <i className="fa-brands fa-youtube text-xl"></i> {/* Replace with Lucide icon */}
            </a>
          </div>
        </div>
      </div>

      {/* --- Bottom Bar --- */}
      <div className="border-t border-gray-700 mt-10 pt-5 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} shoshopr. All Rights Reserved.
      </div>
    </footer>
  );
}