import Image from "next/image";
import React from "react";

export default function Contact() {
    return (
        <div className="relative flex h-screen">
            {/* Left Section */}
            <div className="flex-1 flex items-center justify-center bg-gray-50 p-6 md:p-12">
                <div className="max-w-md w-full">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
                        Get In <span className="text-blue-600">Touch</span>
                    </h1>

                    {/* Contact Information */}
                    <div className="space-y-6">
                        {/* Phone */}
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white text-lg">
                                📞
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Call Us</h3>
                                <p className="text-gray-600">(555) 123-NEAT</p>
                            </div>
                        </div>

                        {/* Email */}
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white text-lg">
                                ✉️
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Email Us</h3>
                                <p className="text-gray-600">hello@neatify.com</p>
                            </div>
                        </div>

                        {/* Location */}
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white text-lg">
                                📍
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Service Area</h3>
                                <p className="text-gray-600">Metro City & Suburbs</p>
                            </div>
                        </div>
                    </div>

                    {/* Business Hours */}
                    <div className="mt-8 p-4 bg-white rounded-lg shadow-md">
                        <h3 className="font-semibold text-gray-900 mb-3">Business Hours</h3>
                        <div className="space-y-1 text-sm text-gray-600">
                            <div className="flex justify-between">
                                <span>Mon - Fri</span>
                                <span className="font-medium">8AM - 6PM</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Saturday</span>
                                <span className="font-medium">9AM - 4PM</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Sunday</span>
                                <span className="font-medium">Closed</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Action Buttons */}
                    <div className="mt-6 flex flex-col gap-3">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
                            Get Free Quote
                        </button>
                        <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200">
                            Call Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Section with Image (only on laptops and up) */}
            <div className="hidden lg:block flex-1 relative overflow-hidden">
                <Image
                    fill
                    src="/assets/contact.png"
                    alt="Professional cleaning team ready to help"
                    className="absolute inset-0 w-full h-full object-cover"
                />
            </div>
        </div>
    );
}
