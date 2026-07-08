

import React from 'react'
import Buttom from './Buttom'
import { motion, AnimatePresence } from "motion/react"

function Product({val,mover,count,videoSrc,isActive}) {
  return (
    <div className='w-full text-white h-auto md:h-64 py-6 md:py-0'>
        <div
        onMouseEnter={()=>{mover(count)}}
        onClick={()=>{mover(count)}}
        className='max-w-6xl mx-auto px-5 flex flex-col md:flex-row items-start md:items-center justify-between h-full gap-4 md:gap-0'>
            <h1 className='text-3xl sm:text-4xl md:text-6xl font-medium capitalize'>{val.title}</h1>
            <div className='dets w-full md:w-1/3'>
            <p className='mb-4 md:mb-5 text-sm md:text-base'>{val.description}</p>

            <div className='flex items-center gap-5 md:gap-10'>
             {val.live  && <Buttom  />}
             {val.case && <Buttom  title="Case Study"/>}
            </div>

            </div>
        </div>

        {/* mobile-only inline video, tap karne par khulta hai */}
        <div className='md:hidden max-w-6xl mx-auto px-5'>
          <AnimatePresence>
            {isActive && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className='overflow-hidden rounded-xl mt-4'
              >
                <video
                  src={videoSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className='w-full h-48 object-cover rounded-xl'
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
    </div>
  )
}

export default Product