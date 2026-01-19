import React from 'react'
import { assets } from '../assets/assets'
import { scrolltosection } from '../assets/utils/Scrolltosection'

const Hero = () => {
  return (
    <section
      id="home"
      className="pt-20 md:pt-24 relative overflow-hidden"
    >
      {/* 👇 clip-path ONLY on inner wrapper */}
      <div className="relative h-screen flex items-center clip-path-hero overflow-hidden">

        {/* Background */}
        <div className="absolute inset-0 w-full max-w-full z-0">
          <img
            src={assets.bgImg}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 to-charcoal/50" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white font-playfair font-bold mb-6 leading-tight">
              Capturing Your{' '}
              <span className="text-gradient-gold">love story</span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-10 max-w-2xl">
              Professional wedding photography that tells your unique love
              story with timeless elegance and heartfelt moments.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrolltosection('portfolio')}
                className="bg-gradient-gold px-8 py-4 rounded-full text-white text-lg font-semibold hover:shadow-xl hover:shadow-gold/30 transition"
              >
                View Our Work
              </button>

              <button
                onClick={() => scrolltosection('contact')}
                className="px-8 py-4 border-2 border-white text-white rounded-full text-lg font-semibold hover:bg-white/10 transition"
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
