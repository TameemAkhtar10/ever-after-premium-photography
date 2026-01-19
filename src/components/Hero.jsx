import React from 'react'
import { assets } from '../assets/assets'
import { scrolltosection } from '../assets/utils/Scrolltosection'

const Hero = () => {
    return (
        <section className='pt-20 md:pt-24 overflow-hidden relative clip-path-hero' id='home'>
            <div className='relative  h-screen flex items-center'>
                <div className='absolute inset-0 z-0 hero-bg'>
                    <img src={assets.bgImg} className='h-full w-full object-cover' alt="" />
                    <div className='absolute inset-0 bg-gradient-t-r from-charcoal/70 to-charcoal/50'>

                    </div>
                </div>
                <div className='container mx-auto px-4 sm:px-6 md:px-8 lg:px-8 relative  z-10'>
                    <div className='max-w-3xl'>
                        <h1 className='text-5xl md:text-7xl lg:text-8xl text-white font-playfair font-bold mb-6 leading-tight'>Capturing Your <span className='text-gradient-gold font-bold'>love story</span></h1>
                        <p className='text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto md:mx-0'>Professional wedding photography that tells your unique love story with timeless elegance and heartfelt moments.</p>
                        <div className='flex flex-col sm:flex-row gap-4'>
                            <button
                                onClick={() => {
                                    scrolltosection('portfolio')
                                }}
                                className='bg-gradient-gold px-8 py-4 rounded-full text-white text-xl font-semibold hover:shadow-xl hover:shadow-gold/30 transition duration-200 cursor-pointer'>veiw our work</button>
                            <button
                                onClick={() => {
                                    scrolltosection('contact')
                                }}
                                className='text-xl font-semibold px-8 py-4 border-2 border-white text-white rounded-full cursor-pointer hover:bg-white/10 transition duration-200'>Get in Touch</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
