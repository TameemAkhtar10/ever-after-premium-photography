import React, { useState } from 'react'
import { contactInfo, faqs } from '../assets/assets'

const Contact = () => {
  const [formdata, setformdata] = useState({
    name: '',
    email: '',
    message: '',
    weddingdate: '',
    package: ''
  })
  let handlechange = (e) => {
    let { name, value } = e.target
    setformdata(prev => {
      return { ...prev, [name]: value }
    })
  }
  let handlesubmit = (e) => {
    e.preventDefault()
    alert('Message sent successfully!')
    setformdata({
      name: '',
      email: '',
      message: '',
      weddingdata: '',
      package: ''
    })
  }
  return (
    <div id='contact' className='py-20 relative'>
      <div className='absolute inset-0 bg-gradient-to-r from-champagne/20 to cream-/20 -z-10'>
      </div>
      <div className="container mx-auto px-4">
        <div className='max-w-6xl mx-auto '>
          <div className='text-center mb-16 '>
            <h2 className='text-4xl md:text-5xl font-playfair font-bold mb-6 ' data-aos='fade-up'>Lets <span className='text-gradient-gold'>Connect</span></h2>
            <p className='text-xl text-charcoal/80 max-w-3xl mx-auto ' data-aos='fade-up' data-aos-delay='200'>Ready to capture your love story? Get in touch to discuss your wedding photography needs.</p>
          </div>

          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
            <div className='p-8 bg-white rounded-2xl shadow-xl' data-aos='fade-right' data-aos-delay='400'>
              <h3 className='text-2xl font-bold font-playfair mb-8'>Send a Message</h3>
              <form onSubmit={handlesubmit} className='space-y-4'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                  <div>
                    <label className='block mb-2' htmlFor="name"> your name</label>
                    <input type="text" value={formdata.name}
                      required
                      onChange={handlechange} className='w-full px-4 py-3 border border-champagne rounded focus:outline-none focus:ring-2 focus:ring-gold placeholder:text-shadow-xs' placeholder='Enter Your name ' name='name' id="name" />
                  </div>

                  <div>
                    <label className='block mb-2' htmlFor="email"> your email</label>
                    <input type="email" value={formdata.email}
                      required
                      onChange={handlechange} className='w-full re px-4 py-3 border border-champagne rounded focus:outline-none focus:ring-2 focus:ring-gold placeholder:text-shadow-xs' placeholder='Enter Your email ' name='email' id="email" />
                  </div>
                </div>
                <div>
                  <label htmlFor="weddingdate" className='block mb-2' >wedding date </label>
                  <input type="date" id="weddingdate"
                    value={formdata.weddingdate} className='uppercase w-full px-4 py-3 border border-champagne rounded focus:outline-none focus:ring-2 focus:ring-gold'
                    onChange={handlechange}
                    required />
                </div>
                <div>
                  <label htmlFor="package" className='block mb-2'>package</label>
                  <select name="package" id="package" value={formdata.package} onChange={handlechange} required className='w-full px-4 py-3 border border-champagne rounded focus:outline-none focus:ring-2 focus:ring-gold'>
                    <option value="">Select Package</option>
                    <option value="Essential">Essential (₹1,999)</option>
                    <option value="premium">Premium (₹3,999)</option>
                    <option value="luxury">Luxury (₹5,999)</option>
                    <option value="custom">Custom Package</option>

                  </select>
                </div>
                <div>
                  <label htmlFor="message" className='block mb-2'>Your Message</label>
                  <textarea name="message" id="message" value={formdata.message} onChange={handlechange} required className='w-full px-4 py-3 border border-champagne rounded focus:outline-none focus:ring-2 focus:ring-gold' placeholder='Enter your message ' rows={4}></textarea>
                </div>
                <button type="submit" className='w-full bg-gradient-gold from-gold to-champagne text-white py-4 rounded font-bold hover:shadow-xl cursor-pointer hover:to-champagne/80 transition-all duration-300'>Send Message</button>
              </form>
            </div>
            <div data-aos='fade-left' data-aos-delay='400'>
              <h3 className='text-2xl font-bold font-playfair mb-8'>Get in touch</h3>
              <div className='space-y-8'>
                {contactInfo.map((info, index) => (
                  <div key={index} className='flex items-start mb-6 gap-4'>
                    <div className='bg-gradient-gold text-xl p-4 rounded-full text-white mr-4 mt-1'>
                      <info.icon />

                    </div>
                    <div>
                      <h4 className='font-bold text-lg mb-2'>{info.title}</h4>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className='text-charcoal/80'>{detail}</p>
                      ))}
                    </div>

                  </div>
                ))}
              </div>
              <div className='bg-cream  rounded-2xl p-8'>
                <h4 className='text-2xl font-bold mb-4'>frequently asked questions</h4>
                <div className='space-y-4'>
                  {faqs.map((faq, index) => (
                    <div key={index} className='mb-6 border-b border-champagne pb-4 last:border-0'>
                      <h5 className='font-semibold mb-2'>{faq.question}</h5>
                      <p className='text-charcoal/70'>{faq.answer}</p>
                    </div>
                  ))}
                </div>

              </div>
            </div>


          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
