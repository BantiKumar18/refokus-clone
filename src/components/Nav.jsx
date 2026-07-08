

import React, { useState } from 'react'
import Buttom from './Buttom'
import { IoMenu, IoClose } from "react-icons/io5"

function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <div className='fixed top-0 left-0 w-full z-50 bg-zinc-900 border-b border-zinc-500'>

      <div className='max-w-6xl mx-auto px-5 py-4 md:py-6 flex items-center justify-between'>

        <div className='flex items-center w-full md:w-auto justify-between'>

          <img
            className='w-28 md:w-36'
            src="https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg"
            alt=""
          />

          <button
            className='md:hidden text-2xl text-white'
            onClick={() => setOpen(!open)}
          >
            {open ? <IoClose /> : <IoMenu />}
          </button>

          <div className='links hidden md:flex ml-20 gap-10'>
            {["Home", "Work", "Culture", "", "News"].map((elem, index) => (
              elem.length === 0 ? (
                <span key={index} className='w-0.5 h-7 bg-zinc-700'></span>
              ) : (
                <a key={index} className='text-sm flex items-center gap-1' href='#'>
                  {index === 1 && (
                    <span
                      style={{ boxShadow: "0 0 0.75em #00FF19" }}
                      className='inline-block w-1 h-1 rounded-full bg-green-600'
                    ></span>
                  )}
                  {elem}
                </a>
              )
            ))}
          </div>

        </div>

        <div className='hidden md:block'>
          <Buttom />
        </div>

      </div>

      {open && (
        <div className='md:hidden flex flex-col gap-4 px-5 pb-6'>
          {["Home", "Work", "Culture", "News"].map((elem, index) => (
            <a key={index} className='text-sm' href='#'>{elem}</a>
          ))}
          <Buttom />
        </div>
      )}

    </div>
  )
}

export default Nav