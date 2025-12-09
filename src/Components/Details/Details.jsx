import React from "react";
import Navigation from "../Navigation/Navigation";
import { Link, useLoaderData, useNavigate } from "react-router-dom";
import Footer from "../../Footer/Footer";
import { Star, ShoppingCart, Heart, ArrowLeft, ShieldCheck } from 'lucide-react'; // Importing Lucide icons

const Details = () => {
  const product = useLoaderData();
  const navigate = useNavigate();

  // Destructure with fallbacks to prevent crashes
  const { id, title, price, category, description, image } = product || {};

  // Helper to render static stars for the UI design
  const renderStars = () => (
    <div className="flex items-center space-x-1">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
      ))}
      <span className="text-sm text-slate-500 ml-2">(4.8 stars)</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navigation />

      {/* Breadcrumb / Back Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4 animate-fadeIn">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-sm text-slate-500 hover:text-emerald-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Products
        </button>
      </div>

      {/* Main Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16 items-start bg-white rounded-2xl shadow-lg border border-slate-100 p-6 lg:p-10 animate-slideInUp">
          {/* 1. Image Gallery Section */}
          <div className="flex justify-center items-center mb-8 lg:mb-0">
            <div className="relative aspect-square w-full max-w-[500px] flex items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-4">
              <img
                src={image}
                alt={title}
                className="object-contain w-full h-full transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* 2. Product Info Section */}
          <div className="mt-10 px-2 sm:px-0 sm:mt-16 lg:mt-0">
            {/* Category & Rating */}
            <div className="flex justify-between items-center mb-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 capitalize">
                {category}
              </span>
              {renderStars()}
            </div>

            {/* Title */}
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl mb-4">
              {title}
            </h1>

            {/* Price */}
            <div className="mt-3 flex items-end">
              <p className="text-4xl font-bold text-slate-900">${price}</p>
              <span className="ml-2 text-sm text-slate-500 mb-2">USD</span>
            </div>

            {/* Description */}
            <div className="mt-8 border-t border-slate-200 pt-8">
              <h3 className="text-sm font-medium text-slate-900">
                Description
              </h3>
              <div className="mt-4 prose prose-sm text-slate-600 leading-relaxed">
                <p>{description}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link to={`/products/order/${id}`} className="flex-1">
                <button className="w-full flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-xl text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 shadow-lg shadow-emerald-200 transition-all transform hover:-translate-y-0.5">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Order Now
                </button>
              </Link>

              <button className="flex-1 flex items-center justify-center px-8 py-4 border border-slate-300 text-base font-medium rounded-xl text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all">
                <Heart className="w-5 h-5 mr-2" />
                Add to Wishlist
              </button>
            </div>

            {/* Trust Badges */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="flex items-center text-sm text-slate-500">
                <ShieldCheck className="w-5 h-5 mr-2 text-green-500" />
                In Stock & Ready to Ship
              </div>
              <div className="flex items-center text-sm text-slate-500">
                <ShieldCheck className="w-5 h-5 mr-2 text-green-500" />
                Secure Checkout
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Details;