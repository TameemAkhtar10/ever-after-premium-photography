import React, { useEffect } from 'react'
import AOS from 'aos'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Portfolio from './components/Portfolio'
import About from './components/About'
import Service from './components/Service'
import Pricing from './components/Pricing'
import Testimonial from './components/Testimonial'
import Contact from './components/Contact'
import Footer from './components/Footer'
const App = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: false,
            offset: 100

        })
        let scrollhandler = () => {
            let scrolled = window.pageYOffset
            let herobg = document.querySelector('.hero-bg')
            if (herobg) {
                herobg.style.transform = `translateY(${scrolled * 0.5}px)`
            }
        }
        window.addEventListener('scroll', scrollhandler)
        return () => window.removeEventListener('scroll', scrollhandler)
    }, [])
    return (
        <div className='bg-cream text-charcoal font-inter'>
            <Navbar />
            <Hero />
            <Stats />
            <Portfolio />
            <About />
            <Service />
            <Pricing />
            <Testimonial />
            <Contact />
            <Footer />
            
        </div>
    )
}

export default App
