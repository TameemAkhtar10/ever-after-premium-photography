import React from 'react'
import { testimonials } from '../assets/assets'

const Testimonial = () => {
    return (
        <div className='py-20 bg-white'>
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className='text-4xl md:text-5xl font-playfair font-bold mb-6  ' data-aos='fade-up'>Happy <span className='text-gradient-rose'>Couples</span></h2>
                    <p className='text-xl text-charcoal/80 max-w-3xl mx-auto' data-aos='fade-up' data-aos-delay='300'>What our couples have to say about their experience</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto" date-aos='fade-up' data-aos-delay='500'>
                    {
                        testimonials.map((testimonial, index) => (
                            <div key={index} className='bg-cream/50 p-8 cursor-pointer testimonial-card hover:-translate-y-2 transition-all duration-300 rounded-2xl shadow-lg' data-aos='fade-up' data-aos-delay={index * 200}>
                                <div className='flex items-center mb-6'>
                                    <img src={testimonial.avatar} className='w-16 h-16 rounded-full object-cover mr-4' alt={testimonial.name} />
                                    <div>
                                        <h4 className='text-lg font-bold'>{testimonial.name}</h4>
                                        <p className='text-charcoal/70 text-xs'>{testimonial.date}</p>
                                    </div>
                                </div>
                                <p className='text-charcoal/80 text-sm'>{testimonial.quote}</p>
                            </div>
                        ))}
                </div>

            </div>
        </div>
    )
}

export default Testimonial
