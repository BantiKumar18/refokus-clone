

import React from 'react'
import { motion } from "motion/react";
import { IoIosArrowRoundForward } from "react-icons/io";

function Card({ width, start, para, up, get, who, lets, hover }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 250, damping: 20 }}
      className={`bg-zinc-700 p-5 md:p-8 rounded-xl ${hover} ${width} min-h-64 md:min-h-90 flex flex-col justify-between`}
    >
      <div className='w-full'>
        <div className='w-full flex items-center justify-between'>
          {up && <h3 className='text-sm md:text-base'>Up Next: Culture</h3>}
          {get && <h3 className='text-sm md:text-base'>Get In Touch</h3>}
          <IoIosArrowRoundForward className="text-xl md:text-2xl" />
        </div>

        {who && (
          <h2 className='text-2xl md:text-3xl font-medium mt-4 md:mt-5'>
            Who we are
          </h2>
        )}

        {lets && (
          <h2 className='text-2xl md:text-3xl font-medium mt-4 md:mt-5'>
            Let's go to it,
            <br />
            together.
          </h2>
        )}
      </div>

      <div className='w-full'>
        {start && (
          <>
            <h1 className='text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight leading-none'>
              Start a Project
            </h1>

            <button className='rounded-full py-2 px-5 mt-4 border border-zinc-50 text-sm md:text-base'>
              Contact us
            </button>
          </>
        )}

        {para && (
          <p className='text-sm text-zinc-400 font-medium'>
            Lorem ipsum dolor sit amet consectetur.
          </p>
        )}
      </div>
    </motion.div>
  )
}

export default Card