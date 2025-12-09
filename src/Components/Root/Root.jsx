import React from "react";
import Navigation from "../Navigation/Navigation";
import { Link, useLoaderData } from "react-router-dom";
import Footer from "../../Footer/Footer";
import Product from "../Product/Product"; // Reusing the Product component
import { ArrowRight } from 'lucide-react';

const Root = () => {
  const featuredProducts = useLoaderData(); // Get products from the loader

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-slate-50">
      <Navigation />

      {/* Hero Section - New Design */}
      <header className="relative bg-gradient-to-br from-emerald-50 to-green-100 overflow-hidden py-20 sm:py-28 lg:py-36 animate-fadeIn">
        <div className="absolute inset-0 z-0">
          {/* Subtle background pattern or image */}
          <div className="absolute inset-0 bg-[url('/src/assets/hero-pattern.svg')] opacity-10"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left Column: Text Content */}
            <div className="text-center lg:text-left mb-12 lg:mb-0">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-slate-900 animate-slideInUp delay-100">
                Discover Your Next Favorite <span className="text-emerald-600">Find.</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-700 max-w-xl mx-auto lg:mx-0 mb-10 animate-slideInUp delay-200">
                Explore a curated collection of unique products, crafted with quality and style in mind.
              </p>

              <div className="flex justify-center lg:justify-start gap-4 animate-slideInUp delay-300">
                <Link to="/products" className="inline-flex items-center px-8 py-4 border border-transparent text-base font-medium rounded-xl text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 shadow-lg shadow-emerald-200 transition-all transform hover:-translate-y-0.5">
                  Start Shopping
                  <ArrowRight className="ml-3 -mr-1 h-5 w-5" />
                </Link>
                <Link to="/about" className="inline-flex items-center px-8 py-4 rounded-xl bg-white text-slate-700 font-medium border border-slate-300 hover:bg-slate-50 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                  Learn More
                </Link>
              </div>
            </div>

            {/* Right Column: Image Placeholder */}
            <div className="hidden lg:flex justify-center animate-slideInUp delay-400">
              <div className="relative w-full max-w-md aspect-square bg-emerald-200 rounded-3xl shadow-2xl overflow-hidden flex items-center justify-center">
                <img
                  src="https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._.UY_t.png"
                  alt="Hero Image"
                  className="object-contain w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-600/20 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Products Section - Updated Styling */}
      <main className="flex-grow py-16">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl animate-slideInUp delay-600">
              Handpicked for You
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-slate-600 mx-auto animate-slideInUp delay-700">
              Explore our latest and most popular items.
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 xl:gap-10">
            {featuredProducts.map((pdt, index) => (
              <div key={pdt.id} className={`animate-slideInUp`} style={{ animationDelay: `${800 + index * 100}ms` }}>
                <Product pdt={pdt} />
              </div>
            ))}
          </div>

          {/* See More Button */}
          <div className="text-center mt-12 animate-slideInUp delay-1200">
            <Link to="/products" className="inline-flex items-center px-8 py-4 border border-transparent text-base font-medium rounded-xl text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 shadow-lg shadow-emerald-200 transition-all transform hover:-translate-y-0.5">
              View All Products
              <ArrowRight className="ml-3 -mr-1 h-5 w-5" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Root;