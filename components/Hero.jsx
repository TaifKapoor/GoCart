'use client'
import React from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { assets } from '@/assets/assets'
import CategoriesMarquee from './CategoriesMarquee'

const Hero = () => {
  const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-gray-100 py-2">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[600px] h-[600px] bg-green-200/40 blur-3xl rounded-full opacity-60 -z-10"></div>

      <div className="max-w-7xl mx-auto flex flex-col xl:flex-row items-center justify-between px-6 sm:px-10 gap-12">
        {/* LEFT TEXT SECTION */}
        <div className="flex-1 text-center xl:text-left space-y-6">
          <p className="inline-block bg-green-100 text-green-700 font-medium text-sm px-4 py-1.5 rounded-full shadow-sm">
            ✨ Free Shipping on orders above {currency}50
          </p>

          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-tight text-gray-900">
            Modern Tech <br />
            <span className="bg-gradient-to-r from-green-600 to-lime-400 bg-clip-text text-transparent">
              for Everyday Life
            </span>
          </h1>

          <p className="text-gray-600 text-base sm:text-lg max-w-md mx-auto xl:mx-0">
            Discover smart gadgets and accessories built to simplify your lifestyle and elevate your setup.
          </p>

          <div className="flex items-center justify-center xl:justify-start gap-4 pt-4">
            <button className="bg-gray-900 text-white px-8 py-3 rounded-full text-sm sm:text-base font-medium hover:scale-105 hover:bg-gray-800 transition-all shadow-md">
              Shop Now
            </button>
            <button className="flex items-center gap-2 text-gray-800 hover:text-green-600 text-sm sm:text-base font-medium transition-all">
              Learn More <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE SECTION */}
        <div className="flex-1 relative flex justify-center">
          <div className="absolute -top-16 -left-10 w-72 h-72 bg-green-300/30 blur-[100px] rounded-full"></div>
          <Image
            src={assets.hero_model_img}
            alt="Hero Model"
            className="relative w-full max-w-md sm:max-w-lg xl:max-w-xl object-contain drop-shadow-2xl"
            priority
          />
        </div>
      </div>

      {/* PRODUCT HIGHLIGHTS */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="group relative overflow-hidden bg-gradient-to-r from-orange-100 to-orange-200 rounded-3xl p-6 flex items-center justify-between shadow-sm hover:shadow-md transition-all">
          <div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-gray-800">Best Sellers</h3>
            <p className="text-gray-700 mt-2 flex items-center gap-1 group-hover:text-orange-600">
              Explore Now <ArrowRight size={16} />
            </p>
          </div>
          <Image
            src={assets.hero_product_img1}
            alt="Product 1"
            className="w-28 sm:w-36 object-contain group-hover:scale-105 transition-all"
          />
        </div>

        <div className="group relative overflow-hidden bg-gradient-to-r from-blue-100 to-blue-200 rounded-3xl p-6 flex items-center justify-between shadow-sm hover:shadow-md transition-all">
          <div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-gray-800">20% Off Deals</h3>
            <p className="text-gray-700 mt-2 flex items-center gap-1 group-hover:text-blue-600">
              Shop Now <ArrowRight size={16} />
            </p>
          </div>
          <Image
            src={assets.hero_product_img2}
            alt="Product 2"
            className="w-28 sm:w-36 object-contain group-hover:scale-105 transition-all"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="mt-14">
        <CategoriesMarquee />
      </div>
    </section>
  )
}

export default Hero







// 'use client'
// import { assets } from '@/assets/assets'
// import { ArrowRightIcon, ChevronRightIcon } from 'lucide-react'
// import Image from 'next/image'
// import React from 'react'
// import CategoriesMarquee from './CategoriesMarquee'

// const Hero = () => {

//     const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

//     return (
//         <div className='mx-6'>
//             <div className='flex max-xl:flex-col gap-8 max-w-7xl mx-auto my-10'>
//                 <div className='relative flex-1 flex flex-col bg-green-200 rounded-3xl xl:min-h-100 group'>
//                     <div className='p-5 sm:p-16'>
//                         <div className='inline-flex items-center gap-3 bg-green-300 text-green-600 pr-4 p-1 rounded-full text-xs sm:text-sm'>
//                             <span className='bg-green-600 px-3 py-1 max-sm:ml-1 rounded-full text-white text-xs'>NEWS</span> Free Shipping on Orders Above $50! <ChevronRightIcon className='group-hover:ml-2 transition-all' size={16} />
//                         </div>
//                         <h2 className='text-3xl sm:text-5xl leading-[1.2] my-3 font-medium bg-gradient-to-r from-slate-600 to-[#A0FF74] bg-clip-text text-transparent max-w-xs  sm:max-w-md'>
//                             Gadgets you'll love. Prices you'll trust.
//                         </h2>
//                         <div className='text-slate-800 text-sm font-medium mt-4 sm:mt-8'>
//                             <p>Starts from</p>
//                             <p className='text-3xl'>{currency}4.90</p>
//                         </div>
//                         <button className='bg-slate-800 text-white text-sm py-2.5 px-7 sm:py-5 sm:px-12 mt-4 sm:mt-10 rounded-md hover:bg-slate-900 hover:scale-103 active:scale-95 transition'>LEARN MORE</button>
//                     </div>
//                     <Image className='sm:absolute bottom-0 right-0 md:right-10 w-full sm:max-w-sm' src={assets.hero_model_img} alt="" />
//                 </div>
//                 <div className='flex flex-col md:flex-row xl:flex-col gap-5 w-full xl:max-w-sm text-sm text-slate-600'>
//                     <div className='flex-1 flex items-center justify-between w-full bg-orange-200 rounded-3xl p-6 px-8 group'>
//                         <div>
//                             <p className='text-3xl font-medium bg-gradient-to-r from-slate-800 to-[#FFAD51] bg-clip-text text-transparent max-w-40'>Best products</p>
//                             <p className='flex items-center gap-1 mt-4'>View more <ArrowRightIcon className='group-hover:ml-2 transition-all' size={18} /> </p>
//                         </div>
//                         <Image className='w-35' src={assets.hero_product_img1} alt="" />
//                     </div>
//                     <div className='flex-1 flex items-center justify-between w-full bg-blue-200 rounded-3xl p-6 px-8 group'>
//                         <div>
//                             <p className='text-3xl font-medium bg-gradient-to-r from-slate-800 to-[#78B2FF] bg-clip-text text-transparent max-w-40'>20% discounts</p>
//                             <p className='flex items-center gap-1 mt-4'>View more <ArrowRightIcon className='group-hover:ml-2 transition-all' size={18} /> </p>
//                         </div>
//                         <Image className='w-35' src={assets.hero_product_img2} alt="" />
//                     </div>
//                 </div>
//             </div>
//             <CategoriesMarquee />
//         </div>

//     )
// }

// export default Hero