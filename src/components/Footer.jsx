import React from 'react'
import { quickLinks, serviceLinks, socialLinks } from '../assets/assets'
import { scrolltosection } from '../assets/utils/Scrolltosection'
import { FaHeart } from 'react-icons/fa'


const Footer = () => {
  return (
    <div className='bg-charcoal text-white py-12'>
      <div className="container mx-auto px-4 ">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className='md:col-span-1'>
            <h3 className='text-2xl font-bold mb-4 font-playfair text-gradient-gold tameem'>Ever After Studio</h3>
            <p className=' text-white/80 mb-6'>Capturing your moments, crafting your stories.</p>
            <div className='flex items-center space-x-4'>
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className=""
                >
                  <span
                    className="
                h-10 w-10
                flex items-center justify-center
                rounded-full
                   bg-white/10          
                           text-white/80
                        hover:bg-gold     
                           hover:text-white
        transition-all duration-300
      "
                  >
                    <link.icon className="text-lg leading-none" />
                  </span>
                </a>
              ))}

            </div>
          </div>
          <div>
            <h4 className='text-2xl  font-bold mb-6 px-6 '>Quick Links</h4>
            <ul className='space-y-3 text-white/80'>
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button className='hover:text-gold text-white transition-colors duration-300 text-left px-6 cursor-pointer' onClick={() => {
                    scrolltosection(link.section)
                  }}>{link.label}</button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className='text-2xl  font-bold mb-6 px-6  text-left'>Services</h4>
            <ul className='space-y-3 text-white/80'>
              {serviceLinks.map((link, index) => (
                <li key={index}>
                  <button className='hover:text-gold text-white transition-colors duration-300 text-left px-6 cursor-pointer' onClick={() => {
                    scrolltosection(link.section)
                  }}>{link.label}</button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className='text-2xl  font-bold mb-6 px-6  text-left '>Stay updated</h4>
            <p className='text-white hover:text-gold mb-6 transition-colors duration-300'>Subscribe for wedding tips and special offers.</p>
            <div className='flex'>
              <input type="email"
                className='newsletter border border-gold focus:outline-none rounded-r-none px-4 py-3 rounded-l-lg w-full text-white ' />
              <button className='bg-gradient-gold px-4 py-3 rounded-r-lg       /* 🔥 */
      rounded-l-none cursor-pointer font-medium text-white'>Subscribe</button>
            </div>
          </div>
        </div>
        <div className='border-t border-white/20 mt-12 pt-8 text-white/60'>
          <p className='text-center text-white/70 text-sm'>© 2026 EverAfter Wedding Photography. All rights reserved. <span> Created with <FaHeart className='inline text-rose mx-1' /> for EverAfter storytellers </span></p>
        </div>
      </div>
    </div>
  )
}

export default Footer
