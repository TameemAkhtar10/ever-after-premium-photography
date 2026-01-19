import React, { useState } from 'react'
import { navLinks } from '../assets/assets'
import { FaBars, FaXmark } from 'react-icons/fa6'
import { scrolltosection } from '../assets/utils/Scrolltosection'

const Navbar = () => {
    const [activeLink, setactiveLink] = useState('home')
    const [ismobilemenuopen, setismobilemenuopen] = useState(false)
    let handlelink = (link) => {
        setactiveLink(link)
        scrolltosection(link);
    }
    return (
        <div className='fixed w-full bg-white/90 backdrop-blur-md z-50 shadow-sm'>
            <div className="container mx-auto p-4">
                <div className="flex items-center justify-between">
                    <div className='text-3xl font-playfair font-bold text-gradient-gold cursor-pointer'
                        onClick={() => {
                            scrolltosection('home')
                        }}
                    >
                        EVER-AFTER
                    </div>
                    <div className='hidden md:flex space-x-8'>
                        {navLinks.map((link) => {
                            return <button
                                className={`nav-link relative text-charcoal hover:text-gold font-medium transition duration-200 cursor-pointer ${activeLink === link.id ? 'active' : ''} `}
                                key={link.id}
                                onClick={() => {
                                    handlelink(link.id);
                                    scrolltosection(link.id)
                                }}>
                                {link.label}

                            </button>
                        })}
                    </div>
                    <div className='hidden md:block'>
                        <button
                            className='bg-gradient-gold text-white py-3 px-6 rounded-full font-medium hover:shadow-lg transition duration-200 cursor-pointer'
                            onClick={() => {
                                scrolltosection('contact')
                            }}>Book a Session </button>
                    </div>
                    <button
                        className="md:hidden text-charcoal"
                        onClick={() => setismobilemenuopen(!ismobilemenuopen)}
                    >
                        {ismobilemenuopen ? (
                            <FaXmark className="text-xl" />
                        ) : (
                            <FaBars className="text-xl" />
                        )}
                    </button>
                </div>
                <div className={`${ismobilemenuopen ? 'block' : 'hidden '} md:hidden mt-4 pb-4 `}>
                    <div className='flex flex-col space-y-6'>
                        {navLinks.map((link) => {
                            return <button key={link.id}
                                 onClick={() => {
                                    handlelink(link.id);
                                    scrolltosection(link.id)
                                }}
                                className='text-charcoal hover:text-gold font-medium text-left'>
                                {link.label}
                            </button>
                        })}
                        <button onClick={() => {
                            scrolltosection('contact')
                            setismobilemenuopen(false)
                        }}
                            className='bg-gradient-gold text-white py-3 px-6 rounded-full font-medium text-center mt-3'>Book a Session </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar
