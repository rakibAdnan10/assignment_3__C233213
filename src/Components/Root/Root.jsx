import React from "react";
import Navigation from "../Navigation/Navigation";
import { Link, useLoaderData } from "react-router-dom";
import Footer from "../../Footer/Footer";
import Product from "../Product/Product"; // Reusing the Product component

const Root = () => {
  const featuredProducts = useLoaderData(); // Get products from the loader

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900">
      <Navigation />

      {/* Hero Section - New Design */}
      <header className="relative bg-gradient-to-br from-indigo-50 to-blue-100 overflow-hidden py-20 sm:py-28 lg:py-36 animate-fadeIn">
        <div className="absolute inset-0 z-0">
          {/* Subtle background pattern or image */}
          <div className="absolute inset-0 bg-[url('/src/assets/hero-pattern.svg')] opacity-10"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            {/* Left Column: Text Content */}
            <div className="text-center lg:text-left mb-12 lg:mb-0">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-gray-900 animate-slideInUp delay-100">
                Your Style, Your Story, <span className="text-indigo-600">shoshopr.</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 max-w-xl mx-auto lg:mx-0 mb-10 animate-slideInUp delay-200">
                Discover unique products and express yourself with our curated collection. Quality and style, delivered to your door.
              </p>

              <div className="flex justify-center lg:justify-start gap-4 animate-slideInUp delay-300">
                <Link to="/products" className="inline-flex items-center px-8 py-4 border border-transparent text-base font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-lg shadow-indigo-200 transition-all transform hover:-translate-y-0.5">
                  Start Shopping
                  <svg className="ml-3 -mr-1 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </Link>
                <Link to="/about" className="inline-flex items-center px-8 py-4 rounded-xl bg-white text-gray-700 font-medium border border-gray-300 hover:bg-gray-50 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                  Learn More
                </Link>
              </div>
            </div>

            {/* Right Column: Image Placeholder */}
            <div className="hidden lg:flex justify-center animate-slideInUp delay-400">
              <div className="relative w-full max-w-md aspect-square bg-indigo-200 rounded-3xl shadow-2xl overflow-hidden flex items-center justify-center">
                <img
                  src="https://via.placeholder.com/400x400?text=New+Collection"
                  alt="Hero Image"
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-600/20 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Products Section - Updated Styling */}
      <main className="flex-grow bg-slate-50 py-16 animate-fadeIn delay-500">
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
            <Link to="/products" className="inline-flex items-center px-8 py-4 border border-transparent text-base font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-lg shadow-indigo-200 transition-all transform hover:-translate-y-0.5">
              View All Products
              <svg className="ml-3 -mr-1 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Root;