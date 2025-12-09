import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube, ShoppingBag } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-6 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* --- Brand --- */}
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 bg-emerald-600 rounded-lg flex items-center justify-center shadow-md">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">
              shoshopr
            </span>
          </Link>
          <p className="text-slate-400 text-sm leading-6">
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
              <Link to="/contact" className="hover:text-emerald-400 transition-colors">
                Help & FAQs
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-emerald-400 transition-colors">
                Shipping Policy
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-emerald-400 transition-colors">
                Returns & Refunds
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-emerald-400 transition-colors">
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
              <Link to="/about" className="hover:text-emerald-400 transition-colors">
                Company Info
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-emerald-400 transition-colors">
                Careers
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-emerald-400 transition-colors">
                Blog
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-emerald-400 transition-colors">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* --- Newsletter --- */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Subscribe</h3>
          <p className="text-slate-400 text-sm mb-4">
            Get 10% off on your first order when you subscribe to our
            newsletter.
          </p>

          <div className="flex bg-slate-800 rounded-lg overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 bg-slate-800 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
            <button className="px-4 bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors">
              Join
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* --- Bottom Bar --- */}
      <div className="border-t border-slate-700 mt-10 pt-5 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} shoshopr. All Rights Reserved.
      </div>
    </footer>
  );
}