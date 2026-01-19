import React, { useState } from 'react'
import { portfolioItems } from '../assets/assets'


const Portfolio = () => {
  const [filter, setfilter] = useState('all')
  let filteritem = filter === 'all' ? portfolioItems : portfolioItems.filter((item) => {
    return item.category === filter
  })
  let filters = [
    {
      id: 'all',
      label: 'All photos'
    },
    {
      id: 'wedding',
      label: 'Weddings'
    },
    {
      id: 'engagement',
      label: 'Engagements'
    },
    {
      id: 'pre-wedding',
      label: 'Pre-Weddings'
    }
  ]
  return (
    <section className='py-20 bg-champagne/30 ' id='portfolio'>
      <div className="container mx-auto px-4">
        <div className='mb-16 text-center'>
          <h2
            data-aos='fade-up'
            className='text-4xl md:text-5xl font-playfair font-bold mb-6'>Our <span className='text-gradient-gold'>Portfolio</span></h2>
          <p
            data-aos='fade-up'
            data-aos-delay='200'
            className='text-charcoal/80 text-xl max-w-3xl mx-auto'>
            Explore a selection of our favorite moments captured through our lens. Each photograph tells a unique story of love, joy, and celebration.
          </p>
        </div>
        <div className='flex flex-wrap gap-4 justify-center mb-12' 
        data-aos = 'fade-up'>
          {filters.map((filterItem) => {
            return <button
              key={filterItem.id}
              onClick={() => setfilter(filterItem.id)}
              className={`px-6 py-3  rounded-full font-semibold transition-all duration-200 cursor-pointer
    ${filter === filterItem.id
                  ? 'bg-gradient-gold text-white'
                  : 'bg-white text-charcoal hover-gradient-gold'
                }`}
            >
              {filterItem.label}
            </button>
          })}
        </div>
        <div className='grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {filteritem.map((item,idxx)=> {
            return <div className='image-overlay rounded-2xl overflow-hidden shadow-lg cursor-pointer group ' data-aos = 'fade-up' key={idxx}>
              <img className='h-96 w-full object-cover group-hover:scale-110 transition duration-1000  ' 
              data-aos = 'fade-up'
              data-aos-delay = {idxx*100}
               src={item.image} alt={item.title} />
               <div className='absolute inset-0 bg-gradient-tp-t from-black/70 to-transparen opacity-0 group-hover:opacity-100 transition duration-500'>
                <div className='absolute bottom-0 left-0 right-0 p-4 '>
                  <h4 className='text-white font-bold text-xl'>
                    {item.title}
                  </h4>
                    <span className='mt-2 inline-block py-1 px-4 bg-gradient-gold text-charcoal  text-lg rounded-full'>{item.category}</span>
                </div>
               </div>
            </div>
          })}
        </div>
        <div className='text-center mt-16 ' data-aos= 'fade-up'>
          <button className='inline-block border-2 border-gold text-gold px-8 py-4 rounded-full font-medium hover-gradient-gold transition text-lg duration-300 cursor-pointer' >View full portfolio </button>
        </div>
      </div>
    </section>
  )
}

export default Portfolio
