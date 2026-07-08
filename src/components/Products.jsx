
import React, { useState } from 'react'
import Product from './Product'
import {motion} from "motion/react"
import Arqitel from "../assets/vidoes/Arqitel.mp4"
import Cula from "../assets/vidoes/Cula.mp4"
import Yir from "../assets/vidoes/Yir.mp4"
import Yahoo from "../assets/vidoes/Yahoo.mp4"
import Nothing from "../assets/vidoes/Nothing.mp4"



function Products() {
  var products = [
    {title:"arqitel", description:"With a continuous 3D animation, we showcase Arqitel approach and show how migration data translates into real estate",live:true,case:false},
    {title:"ttr", description:"We've created an interactive site using generative AI to allow users to engage with thinking about Ai, industry trends and design.",live:true,case:false},
    {title:"yir 2022", description:"Our second year was filled with great events, exciting projects,awards and amazing people-so we made another showcase to celebrate",live:true,case:true},
    {title:"yahoo!", description:"We enhanced the New York Fashion Week,by creating a fully digital AR fashion experience for Yahoo and Maisie Wilen, featuring holographic 3D models and an integrated web shop ",live:true,case:false},
    {title:"Nothing", description:"Newly launched in market with a lots of features in the market,having more functionality.",live:true,case:true}
  ]

  const videos = [Arqitel, Cula, Yir, Yahoo, Nothing]

  const rowHeight = 256    // Product.jsx me md:h-64 = 256px (sirf desktop pe apply)
  const videoWidth = 280
  const videoHeight = 200

  const [index, setIndex] = useState(0);
  const mover = (val) => setIndex(val);

  return (
    <div className='mt-16 md:mt-30 relative'>
      {products.map((val,i)=>
      <Product
        key={i}
        val={val}
        mover={mover}
        count={i}
        videoSrc={videos[i]}
        isActive={index===i}
      />
      )}

      {/* desktop floating video window */}
      <div className='hidden md:block w-full h-full absolute top-0 pointer-events-none'>

        <motion.div
        style={{
          width: videoWidth,
          height: videoHeight,
          left: "35%",
          transform: "translateX(-50%)"
        }}
        animate={{ y: index * rowHeight + (rowHeight - videoHeight) / 2 }}
        transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.5 }}
        className='window absolute overflow-hidden rounded-xl'>

          <motion.div
              animate={{ y: -index * videoHeight }}
              transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.5 }}
              className="w-full"
          >
              <video src={Arqitel} autoPlay muted loop playsInline style={{ height: videoHeight }} className="w-full object-cover" />
              <video src={Cula} autoPlay muted loop playsInline style={{ height: videoHeight }} className="w-full object-cover" />
              <video src={Yir} autoPlay muted loop playsInline style={{ height: videoHeight }} className="w-full object-cover" />
              <video src={Yahoo} autoPlay muted loop playsInline style={{ height: videoHeight }} className="w-full object-cover" />
              <video src={Nothing} autoPlay muted loop playsInline style={{ height: videoHeight }} className="w-full object-cover" />
          </motion.div>

        </motion.div>

      </div>
    </div>
  )
}

export default Products