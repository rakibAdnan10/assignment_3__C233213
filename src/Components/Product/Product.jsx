import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart } from 'lucide-react'; // Importing Lucide icons

const Product = ({ pdt }) => {
  const { id, title, image, description, price } = pdt;

  return (
    <div className="group flex flex-col bg-white rounded-xl shadow-lg hover:shadow-xl border border-slate-100 transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
      {/* Image Container */}
      <div className="relative h-56 w-full bg-slate-50 p-4 flex items-center justify-center overflow-hidden">
        <img
          src={image}
          alt={title}
          className="object-contain h-full w-full group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content Section */}
      <div className="flex-1 p-5 flex flex-col">
        {/* Title & Price */}
        <div className="flex justify-between items-start mb-2">
          <h3
            className="text-lg font-bold text-slate-900 line-clamp-2"
            title={title}
          >
            {title}
          </h3>
          <span className="text-xl font-bold text-emerald-600">${price}</span>
        </div>

        {/* Description (Truncated to 2 lines) */}
        <p className="text-sm text-slate-500 mb-4 flex-1 line-clamp-3">
          {description}
        </p>

        {/* Action Button */}
        <Link to={`/products/${id}`} className="mt-auto">
          <button className="w-full py-3 px-4 bg-emerald-600 text-white font-medium rounded-lg hover:bg-emerald-700 transition-colors duration-300 flex items-center justify-center gap-2 shadow-md">
            <ShoppingCart className="w-5 h-5" />
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Product;