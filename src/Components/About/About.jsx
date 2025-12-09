import React from "react";
import Navigation from "../Navigation/Navigation";
import Footer from "../../Footer/Footer";
import { CheckCircle, Users, Globe } from 'lucide-react'; // Importing Lucide icons

const About = () => {
  return (
    <>
      <Navigation />
      <div className="bg-slate-50 min-h-screen font-sans text-slate-900">
        {/* Hero / Intro Section */}
        <div className="bg-gradient-to-br from-emerald-50 to-green-100 py-20 text-center animate-fadeIn">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl mb-4 animate-slideInUp delay-100">
              Our Story & Mission
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-700 animate-slideInUp delay-200">
              At shoshopr, we believe in connecting people with products that inspire and delight.
            </p>
          </div>
        </div>

        {/* Main Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          {/* Two-Column Layout: Story & Visual */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left Column: Text Content */}
            <div className="animate-slideInUp delay-300">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Crafting Experiences, One Product at a Time
              </h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  Our journey began with a simple idea: to create a seamless and enjoyable shopping experience for everyone. We meticulously curate our collection, ensuring every item meets our high standards of quality and style.
                </p>
                <p>
                  By leveraging modern technologies and a passion for customer satisfaction, we're building a platform that's not just about transactions, but about discovering joy and expressing individuality.
                </p>
              </div>
            </div>

            {/* Right Column: Visual Placeholder */}
            <div className="relative animate-slideInUp delay-400">
              <div className="absolute inset-0 bg-emerald-600 blur-2xl opacity-10 rounded-3xl"></div>
              <div className="relative bg-white rounded-3xl border border-slate-200 shadow-xl p-8 h-80 flex items-center justify-center">
                <img
                  src="https://via.placeholder.com/400x300?text=Our+Team"
                  alt="Our Team"
                  className="object-cover w-full h-full rounded-2xl"
                />
              </div>
            </div>
          </div>

          {/* Values Section */}
          <div className="text-center mb-16 animate-fadeIn delay-500">
            <h2 className="text-3xl font-bold text-slate-900 mb-10">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-100 animate-slideInUp delay-600">
                <CheckCircle className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Quality First</h3>
                <p className="text-slate-600">We are committed to offering only the best products that meet rigorous quality standards.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-100 animate-slideInUp delay-700">
                <Users className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Customer Centric</h3>
                <p className="text-slate-600">Our customers are at the heart of everything we do. Your satisfaction is our priority.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-100 animate-slideInUp delay-800">
                <Globe className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Global Reach</h3>
                <p className="text-slate-600">Connecting diverse cultures through unique products from around the world.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default About;