import React from 'react'
import { IoIosReturnRight } from "react-icons/io";

function Buttom({title="Get Started"}) {
  return (
    <div className='w-30 px-3 py-1 bg-zinc-200 text-black rounded-full flex items-center justify-between'>
        <span className=' text-sm font-small '>{title}</span> 

        <IoIosReturnRight/>

    </div>
  )
}

export default Buttom