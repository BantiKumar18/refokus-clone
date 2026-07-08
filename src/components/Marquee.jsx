

import React from 'react'
import {motion} from "motion/react"

function Marquee({imagesurls,direction}) {
  return (
    <div className='flex w-full overflow-hidden'>

      <motion.div
       initial={{x:direction==="left"? "0":"-100%"}} 
       animate={{x:direction==="left"?"-100%":"0"}}
        transition={{repeat:Infinity, ease:'linear', duration:10}}
        className='flex shrink-0 gap-8 md:gap-17 py-5 md:py-10'>
        {imagesurls.map((url,index) =>(
          <img key={index} src={url} className='h-6 md:h-10 w-auto object-contain' />
        ))}
      </motion.div>

      <motion.div initial={{x:direction==="left"? "0":"-100%"}} 
       animate={{x:direction==="left"?"-100%":"0"}}
       transition={{repeat:Infinity,ease:'linear', duration:10}}
       className='flex shrink-0 gap-8 md:gap-17 py-5 md:py-10'>
        {imagesurls.map((url,index) =>(
          <img key={index} src={url} className='h-6 md:h-10 w-auto object-contain' />
        ))}
      </motion.div>

    </div>
  )
}

export default Marquee