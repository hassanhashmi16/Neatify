import React from 'react'
import Image from 'next/image'
import Navbar from './Navbar'

const Hero = () => {
  return (
    <section className='h-screen w-full relative'>
      <Image
        src="/assets/heroimagee.jpg"
        alt="Hero Image"
        fill
        className="object-cover"
        priority
      />
      <Navbar/>

      {/* Dark overlay for premium look */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white px-6 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Professional Home
            <span className="block text-blue-400">Cleaning Services</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-white font-light max-w-2xl mx-auto">
            Transform your home into a pristine sanctuary with our trusted cleaning experts
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg transition-colors duration-200 shadow-lg">
              Get Free Quote
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold py-4 px-8 rounded-lg transition-all duration-200">
              <div className='bg-black/90'></div>
              View Services
            </button>
          </div>
          
          <div className="mt-12 flex justify-center items-center space-x-8 text-sm text-gray-300">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>Licensed & Insured</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>100% Satisfaction</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>Eco-Friendly Products</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero