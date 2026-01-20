import React from 'react'
import { packages } from '../assets/assets'
import { IoCheckmarkCircle } from 'react-icons/io5'
import { scrolltosection } from '../assets/utils/Scrolltosection'

const Pricing = () => {
    return (
        <section className='py-20 bg-gradient-to-r from-champagne/50 to-cream' id='pricing'>
            <div className="container mx-auto px-4">
                <div className='text-center mb-16'>
                    <h2 data-aos="fade-up" className='text-4xl md:text-5xl lg:text-6xl font-playfair font-bold  mb-6'>Pricing <span className='text-gradient-gold'>Plans</span> </h2>
                    <p className='text-xl text-charcoal/80 mx-auto max-w-3xl' data-aos="fade-up" data-aos-delay="200">
                        We offer flexible pricing packages to suit every couple's needs and budget. Contact us for a personalized quote!
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto" data-aos="fade-up" data-aos-delay="400">
                    {
                        packages.map((pkg, index) => (
                            <div key={index} className={`bg-white p-8 rounded-2xl shadow-lg relative text-center hover:shadow-2xl hover:-translate-y-2 hover: transition-all cursor-pointer hover:duration-300 ${pkg.featured ? 'shadow-2xl trasform scale-105 border-2 border-rose' : ''} hover:-translate-y-2 hover: transition-all cursor-pointer hover:duration-300`}>
                                {pkg.featured && (
                                    <div className='absolute top-0 right-0 bg-gradient-rose text-white px-6 py-2 rounded-tr-2xl rounded-bl-lg text-sm font-bold'>
                                        Most Popular
                                    </div>
                                )}
                                <div className='text-center mb-8'>
                                    <h3 className='text-2xl font-playfair font-bold mb-4'>{pkg.name}</h3>
                                    <div className={`text-5xl font-bold mb-4 text-gradient-${pkg.color}`}>
                                {pkg.price}
                                    </div>
                                    <p className='text-charcoal/70'>{pkg.description}</p>
                                </div>
                                <ul className='space-y-4 mb-8'>
                                    {pkg.features.map((feature, idx) => (
                                        <li key={idx} className='text-charcoal/80 mb-2 flex items-center '>
                                        {
                                            feature.included ? 
                                            <IoCheckmarkCircle className={`text-${pkg.color} mr-3 text-xl`} />
                                            :
                                            <IoCheckmarkCircle className={`text-charcoal/40 mr-3 text-xl line-through`} />
                                        }
                                        <span>

                                         {feature.text}
                                        </span>
                                        </li>
                                    ))}
                                </ul>
                                <button className={`w-full py-4 px-6 rounded-full font-bold text-white py-4 font-medium bg-gradient-${pkg.color} hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer`} onClick={()=> {
                                    scrolltosection('contact')
                                }}>
                                    Select Package
                                </button>
                            </div>
                        ))}
                </div>
                <div className='text-center mt-12' data-aos="fade-up" data-aos-delay="600">
                        <p className='text-charcoal/80 mb-6 text-xl max-w-4xl mx-auto'>
                            *Custom packages are also available upon request. Contact us to discuss your specific needs and receive a personalized quote.
                        </p>
                        <button className={`inline-block border-2 border-gold text-gold px-8 py-4 rounded-full font-medium hover-gradient-gold cursor-pointer transition duration-200 `} onClick={()=> {
                            scrolltosection('contact')
                        }}>     
                            Request Custom Package
                        </button>
                </div>
            </div>
        </section>
    )
}

export default Pricing
