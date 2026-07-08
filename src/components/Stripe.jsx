import React from 'react'

function Stripe({val}) {
  return (
    <div className='w-full px-5 md:px-8 py-4 border-t border-b border-r border-zinc-600 flex items-center justify-between'>
      <img className='w-20 h-7 md:w-28 md:h-8 object-contain' src={val.url} alt="" />
      <span className='font-semibold text-sm md:text-base'>{val.number}</span>
    </div>
  )
}

export default Stripe