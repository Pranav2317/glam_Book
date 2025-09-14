"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Sparkles } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-amber-100 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24 lg:h-28">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="relative">
              <Sparkles className="h-6 w-6 sm:h-8 sm:w-8 text-amber-600 group-hover:text-amber-700 transition-colors" />
              <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full animate-pulse"></div>
            </div>
            <span className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              GlamBook
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Link href="/" className="text-gray-700 hover:text-amber-600 font-semibold text-xl transition-colors relative group">
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-600 transition-all group-hover:w-full"></span>
            </Link>
            <Link
              href="/artists"
              className="text-gray-700 hover:text-amber-600 font-semibold text-xl transition-colors relative group"
            >
              Artists
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-600 transition-all group-hover:w-full"></span>
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-amber-600 font-semibold text-xl transition-colors relative group"
            >
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-600 transition-all group-hover:w-full"></span>
            </Link>
            <Link
              href="/contact"
              className="text-gray-700 hover:text-amber-600 font-semibold text-xl transition-colors relative group"
            >
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-600 transition-all group-hover:w-full"></span>
            </Link>
            <Link
              href="/booking"
              className="inline-flex items-center justify-center px-5 lg:px-7 py-2.5 lg:py-3 text-lg lg:text-xl font-semibold text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 no-underline"
              style={{
                backgroundColor: "#d97706",
                backgroundImage: "linear-gradient(to right, #d97706, #f97316)",
              }}
            >
              Book Now
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-amber-50 transition-colors"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5 sm:h-6 sm:w-6 text-gray-700" />
            ) : (
              <Menu className="h-5 w-5 sm:h-6 sm:w-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-3 sm:py-4 border-t border-amber-100 bg-white">
            <nav className="flex flex-col space-y-3 sm:space-y-4">
              <Link
                href="/"
                className="text-gray-700 hover:text-amber-600 font-semibold text-xl transition-colors px-2 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/artists"
                className="text-gray-700 hover:text-amber-600 font-semibold text-xl transition-colors px-2 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Artists
              </Link>
              <Link
                href="/about"
                className="text-gray-700 hover:text-amber-600 font-semibold text-xl transition-colors px-2 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-amber-600 font-semibold text-xl transition-colors px-2 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                href="/booking"
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex items-center justify-center mx-2 mt-3 sm:mt-4 px-6 py-3 sm:py-4 text-lg sm:text-xl text-white font-semibold rounded-full shadow-lg no-underline"
                style={{
                  backgroundColor: "#d97706",
                  backgroundImage: "linear-gradient(to right, #d97706, #f97316)",
                }}
              >
                Book Now
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
