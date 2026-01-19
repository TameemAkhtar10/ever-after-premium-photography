import React, { useState } from 'react'
import { navLinks } from '../assets/assets' // Apna navLinks array import karo
import { FaBars, FaXmark } from 'react-icons/fa6'
import { scrolltosection } from '../assets/utils/Scrolltosection'

const Navbar = () => {
    const [activeLink, setactiveLink] = useState('home')
    const [ismobilemenuopen, setismobilemenuopen] = useState(false)

    const handleNavClick = (id) => {
        setactiveLink(id);
        scrolltosection(id);
        setismobilemenuopen(false);
    }

    return (
        <nav className='fixed w-full bg-white/90 backdrop-blur-md z-[999] shadow-sm'>
            <div className="container mx-auto p-4 max-w-7xl">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div 
                        className='text-3xl font-playfair font-bold text-gradient-gold cursor-pointer'
                        onClick={() => handleNavClick('home')}
                    >
                        EVER-AFTER
                    </div>

                    {/* Desktop Menu */}
                    <div className='hidden md:flex space-x-8'>
                        {navLinks.map((link) => (
                            <button
                                key={link.id}
                                className={`nav-link relative text-charcoal hover:text-gold font-medium transition duration-200 cursor-pointer ${activeLink === link.id ? 'active' : ''}`}
                                onClick={() => handleNavClick(link.id)}
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>

                    {/* Desktop Button */}
                    <div className='hidden md:block'>
                        <button 
                            className='bg-gradient-gold text-white py-3 px-6 rounded-full font-medium hover:shadow-lg transition duration-200 cursor-pointer'
                            onClick={() => handleNavClick('contact')}
                        >
                            Book a Session
                        </button>
                    </div>

                    {/* Mobile Toggle Button */}
                    <button
                        className="md:hidden text-charcoal p-2 z-[1000]"
                        onClick={() => setismobilemenuopen(!ismobilemenuopen)}
                    >
                        {ismobilemenuopen ? <FaXmark className="text-2xl" /> : <FaBars className="text-2xl" />}
                    </button>
                </div>

                {/* Mobile Menu - FULLY FIXED */}
                <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out mobile-menu-container
                    ${ismobilemenuopen ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'}`}
                >
                    <div className='flex flex-col space-y-4 pb-6'>
                        {navLinks.map((link) => (
                            <button 
                                key={link.id} 
                                onClick={() => handleNavClick(link.id)}
                                className='text-charcoal hover:text-gold font-medium text-left p-3 w-full border-b border-gray-100 hover:bg-gray-50 rounded-lg'
                            >
                                {link.label}
                            </button>
                        ))}
                        <button 
                            onClick={() => handleNavClick('contact')}
                            className='bg-gradient-gold text-white py-3 px-6 rounded-full font-medium text-center mt-4 active:scale-95 transition-transform mobile-menu-btn'
                        >
                            Book a Session
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
