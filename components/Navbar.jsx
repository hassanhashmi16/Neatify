'use client'
import React from 'react'
import { useState } from 'react'

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <nav className='absolute top-0 left-0 w-full z-10 p-6'>
      <div className='flex items-center justify-between'>
        {/* Logo */}
        <div className='text-white'>
          <h1 className='text-2xl md:text-3xl font-bold tracking-wide'>
            NEAT<span className='text-blue-400'>IFY</span>
          </h1>
        </div>

        {/* Desktop Menu */}
        <ul className='hidden md:flex items-center space-x-8 text-white font-medium'>
          <li>
            <a href="#" className="hover:text-blue-400 transition-colors duration-200">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-blue-400 transition-colors duration-200">
              About
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-blue-400 transition-colors duration-200">
              Services
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-blue-400 transition-colors duration-200">
              Contact
            </a>
          </li>
        </ul>

        {/* CTA Button (Desktop) */}
        <div className='hidden md:block'>
          <button className='bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200'>
            Book Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className='md:hidden text-white text-2xl p-2 hover:text-blue-400 transition-colors duration-200'
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden mt-6 bg-black/90 backdrop-blur-sm rounded-lg">
          <ul className="flex flex-col space-y-4 p-6 text-white">
            <li>
              <a href="#" className="block py-2 hover:text-blue-400 transition-colors duration-200">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="block py-2 hover:text-blue-400 transition-colors duration-200">
                About
              </a>
            </li>
            <li>
              <a href="#" className="block py-2 hover:text-blue-400 transition-colors duration-200">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="block py-2 hover:text-blue-400 transition-colors duration-200">
                Contact
              </a>
            </li>
            <li className="pt-4 border-t border-gray-600">
              <button className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200'>
                Book Now
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}

export default Navbar