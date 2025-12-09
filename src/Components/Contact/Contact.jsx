import React from "react";
import Navigation from "../Navigation/Navigation";
import Footer from "../../Footer/Footer";
import { Mail, Phone, MapPin } from 'lucide-react'; // Importing Lucide icons

const Contact = () => {
  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans text-slate-900">
        {/* Header Section */}
        <div className="text-center mb-16 animate-fadeIn">
          <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl mb-4 animate-slideInUp delay-100">
            Get in Touch
          </h1>
          <p className="mt-4 text-xl text-slate-700 max-w-2xl mx-auto animate-slideInUp delay-200">
            Have a question or need assistance? We're here to help!
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Left Side: Contact Information */}
          <div className="space-y-8 animate-slideInUp delay-300">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Contact Information
              </h3>
              <p className="text-lg text-slate-600">
                Reach out to us through any of the channels below.
              </p>
            </div>

            {/* Info Items with Icons */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-emerald-100 text-emerald-600">
                    <Mail className="h-6 w-6" />
                  </div>
                </div>
                <div>
                  <p className="text-lg font-medium text-slate-900">Email</p>
                  <a href="mailto:support@shoshopr.com" className="text-emerald-600 hover:underline">support@shoshopr.com</a>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-emerald-100 text-emerald-600">
                    <Phone className="h-6 w-6" />
                  </div>
                </div>
                <div>
                  <p className="text-lg font-medium text-slate-900">Phone</p>
                  <a href="tel:+15551234567" className="text-slate-600 hover:underline">+1 (555) 123-4567</a>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-emerald-100 text-emerald-600">
                    <MapPin className="h-6 w-6" />
                  </div>
                </div>
                <div>
                  <p className="text-lg font-medium text-slate-900">Office</p>
                  <p className="text-slate-600">
                    123 Innovation Dr, Tech City, TC 9000
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="bg-white py-8 px-4 shadow-lg rounded-2xl sm:px-10 border border-slate-100 animate-slideInUp delay-400">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Send Us a Message</h2>
            <form className="space-y-6">
              {/* Name Input */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-slate-700"
                >
                  Full Name
                </label>
                <div className="mt-1">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className="appearance-none block w-full px-3 py-3 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition duration-200 ease-in-out"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700"
                >
                  Email Address
                </label>
                <div className="mt-1">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="appearance-none block w-full px-3 py-3 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition duration-200 ease-in-out"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              {/* Message Textarea */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-700"
                >
                  Message
                </label>
                <div className="mt-1">
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    required
                    className="appearance-none block w-full px-3 py-3 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition duration-200 ease-in-out"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition duration-150 ease-in-out"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;