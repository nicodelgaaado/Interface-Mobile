"use client"

import Link from "next/link"

export default function Navbar() {
  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-black/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="text-2xl font-bold tracking-tight">
          <Link href="/">
            SoundWave
          </Link>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
          <Link href="#" className="hover:text-white transition">
            Features
          </Link>

          <Link href="#" className="hover:text-white transition">
            Pricing
          </Link>

          <Link href="#" className="hover:text-white transition">
            About
          </Link>

          <Link href="#" className="hover:text-white transition">
            Contact
          </Link>
        </nav>

        {/* CTA Button */}
        <div className="flex items-center gap-4">
          <Link
            href="#"
            className="hidden md:block text-sm text-gray-300 hover:text-white transition"
          >
            Login
          </Link>

          <Link
            href="#"
            className="bg-green-500 hover:bg-green-400 text-black font-semibold px-5 py-2 rounded-full transition"
          >
            Get Started
          </Link>
        </div>

      </div>
    </header>
  )
}