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

      {/* Hero Section */}
      <header className="bg-gradient-to-br from-indigo-50 to-blue-100 border-b border-gray-200 animate-fadeIn">
        <div className="max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-gray-900 animate-slideInUp delay-100">
            Discover Your Next Favorite <span className="text-indigo-600">Product.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 animate-slideInUp delay-200">
            Explore a curated collection of high-quality items, designed to elevate your everyday.
          </p>

          <div className="flex justify-center gap-4 animate-slideInUp delay-300">
            <Link to="/products" className="px-8 py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Shop Now
            </Link>
            <Link to="/about" className="px-8 py-3 rounded-lg bg-white text-gray-700 font-semibold border border-gray-300 hover:bg-gray-50 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1">
              Learn More
            </Link>
          </div>
        </div>
      </header>

      {/* Featured Products Section */}
      <main className="flex-grow bg-slate-50 py-16 animate-fadeIn delay-400">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl animate-slideInUp delay-500">
              Featured Products
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto animate-slideInUp delay-600">
              Handpicked items just for you.
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 xl:gap-10">
            {featuredProducts.map((pdt, index) => (
              <div key={pdt.id} className={`animate-slideInUp`} style={{ animationDelay: `${700 + index * 100}ms` }}>
                <Product pdt={pdt} />
              </div>
            ))}
          </div>

          {/* See More Button */}
          <div className="text-center mt-12 animate-slideInUp delay-1200">
            <Link to="/products" className="inline-flex items-center px-8 py-4 border border-transparent text-base font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-lg shadow-indigo-200 transition-all transform hover:-translate-y-0.5">
              See All Products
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