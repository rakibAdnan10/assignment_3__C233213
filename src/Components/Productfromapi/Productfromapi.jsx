import React from 'react';
import Navigation from '../Navigation/Navigation';
import Footer from '../../Footer/Footer';
import { useLoaderData } from 'react-router-dom';
import Product from '../Product/Product'; // Reusing the Product component

const Productfromapi = () => {
    const records = useLoaderData();

    return (
        <>
            <Navigation />
            <div className="min-h-screen bg-slate-50 py-12 font-sans text-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Page Header */}
                    <div className="text-center mb-12 animate-fadeIn">
                        <h2 className="text-4xl font-extrabold text-slate-900 sm:text-5xl mb-4 animate-slideInUp delay-100">
                            API Products
                        </h2>
                        <p className="mt-4 max-w-2xl text-xl text-slate-700 mx-auto animate-slideInUp delay-200">
                            Explore products fetched directly from an external API.
                        </p>
                    </div>

                    {/* Responsive Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 xl:gap-10">
                        {records.map((pd, index) => (
                            <div key={pd.id} className={`animate-slideInUp`} style={{ animationDelay: `${300 + index * 100}ms` }}>
                                <Product pdt={pd} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Productfromapi;