import React from 'react'
import { assets } from '../assets/assets'
import { FaAward, FaCamera } from 'react-icons/fa'
import { scrolltosection } from '../assets/utils/Scrolltosection'

const About = () => {
  return (
    <section className='py-20 md:py-28' id='about'>
      <div className="container mx-auto px-4">
        <div className='flex flex-col lg:flex-row items-center gap-12'>
          <div className='lg:w-1/2 relative' data-aos='fade-right'>
            <div className='relative rounded-2xl overflow-hidden shadow-2xl animate-float'>
              <img src={assets.aboutImg} alt="" className='w-full h-auto' />
            </div>
            <div className=' cursor-pointer absolute -bottom-6 -right-6 bg-gradient-rose text-white px-6 py-3 rounded-full shadow-lg '>
              <span className='font-bold '>12+ Years of experinces</span>
            </div>
          </div>
          <div className='lg:w-1/2  ' data-aos='fade-left'>
            <h2 className='text-4xl md:text-5xl  font-playfair font-bold mb-6'>
              your story, <span className='text-gradient-rose'>Beautifully Told</span>
            </h2>
            <p className='text-lg text-charcoal/80 mb-6'>
              Hi, I'm Sarah. As a passionate wedding photographer with over 12 years of experience, I believe that every love story deserves to be told in the most beautiful way.
            </p>
            <p className='text-lg text-charcoal/80 mb-6'>
              My approach combines artistic vision with a documentary style, capturing both the grand moments and the intimate details that make your wedding uniquely yours.
            </p>
            <div className='grid grid-cols-1 md:grid-cols-2 mb-10 gap-6'>
              <div className='flex items-start gap-4 '>
                <div className='bg-gradient-gold p-3 rounded-full'>
                  <FaCamera className='text-white text-xl md:text-2xl ' />
                </div>
                <div>
                  <h4 className='font-bold text-lg mb-1 md:text-xl'>
                    Candid & natural
                  </h4>
                  <p className='text-charcoal/70 md:text-xl'>Capturing genuine emotions and moments

                  </p>
                </div>
              </div>
              <div className='flex items-start gap-4 '>
                <div className='bg-gradient-gold p-3 rounded-full'>
                  <FaAward className='text-white text-xl md:text-2xl md:text-2xl ' />
                </div>
                <div>
                  <h4 className='font-bold text-lg mb-1 md:text-xl'>
                     award winning
                  </h4>
                  <p className='text-charcoal/70 md:text-xl'>Recognized excellence in wedding photography
                  </p>
                </div>
              </div>
            </div>
            <button onClick={()=> {
              scrolltosection('contact')
            }} className='bg-gradient-rose text-white rounded-full px-8 py-4 font-medium hover:shadow-xl hover:shadow-rose/30 transition duration-200 cursor-pointer'>Lets connect </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
