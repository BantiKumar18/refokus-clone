

import React from 'react'

function Footer() {
  return (
    <div className='w-full px-5 md:px-0'>
        <div className='max-w-5xl mx-auto flex flex-col md:flex-row gap-10 md:gap-20 py-8 md:py-5'>
            <div className='basis-1/2'>
              <h1 className='text-6xl sm:text-7xl md:text-[9rem] font-semibold leading-none tracking-tight'>refokus.</h1>
            </div>
            <div className='basis-1/2 flex flex-col sm:flex-row gap-8 sm:gap-5'>

               <div className='w-full sm:w-1/3 py-4 sm:py-10'>
                 <h4 className='text-zinc-400 mb-4 sm:mb-5 font-semibold capitalize'>socials</h4>
                 {["Instagram","Twitter(X?)","LinkdIn"].map((item,index)=> <a key={index} className='block text-zinc-600 mb-2 sm:mb-0'>{item}</a>)}
                </div>

               <div className='w-full sm:w-1/3 py-4 sm:py-10'>
                 <h4 className='text-zinc-400 mb-4 sm:mb-5 font-semibold capitalize'>Sitemap</h4>
                 {["Home","Work","Careers","Contact"].map((item,index)=> <a key={index} className='block text-zinc-300 mb-2 sm:mb-0'>{item}</a>)}
               </div>

               <div className='w-full sm:w-1/3'>
                <p className='text-sm py-4 sm:py-22 text-zinc-200 text-left sm:text-right'>Refokus is a pioneering digital agency driven by design and empowered by technology.</p>
               </div>

            </div>

        </div>
    </div>
  )
}

export default Footer