import React from 'react'
import { services } from '../assets/assets'
import { FaHeart,FaRing, FaImages } from 'react-icons/fa6'

const Service = () => {
  return (
    <section id='services' className='py-20'>
      <div className="container mx-auto px-4">
        <div className='text-center mb-16'>
          <h2 data-aos="fade-up" className='text-4xl md:text-5xl lg:text-6xl font-playfair font-bold mb-6'>Our <span className='text-gradient-rose'>Services</span> </h2>
          <p className='text-xl text-charcoal/80 mx-auto max-w-3xl' data-aos="fade-up" data-aos-delay="200">Comprehensive wedding photography services tailored to your needs</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto" data-aos="fade-up" data-aos-delay="400">
          {services.map((service, index) => {
            return <div key={index} 
            className='bg-white p-6 rounded-2xl shadow-lg text-center hover:shadow-2xl hover:-translate-y-2 hover: transition-all cursor-pointer hover:duration-300'>
              <div className={`bg-gradien`}>
                <service.icon className='text-4xl text-rose mb-4'/>
              </div>
              <h3 className='text-2xl font-semibold mt-4 mb-2'>{service.title}</h3>
              <p className='text-charcoal/80'>{service.description}</p>
            </div>
          })}
        </div>
      </div>
    </section>
  )
}

export default Service
