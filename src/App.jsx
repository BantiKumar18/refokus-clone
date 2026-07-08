import React, { useEffect } from 'react'
import Nav from './components/Nav'
import Work from './components/Work'
import Stripes from './components/Stripes'
import Products from './components/Products'
import Marquees from './components/Marquees'
import Cards from './components/Cards'
import Footer from './components/Footer'
import LocomotiveScroll from 'locomotive-scroll';



function App() {

  useEffect(() => {
    const scroll = new LocomotiveScroll();
    return () => {
      if (scroll) scroll.destroy();
    }
  }, []);

  return (
    <div className='w-full bg-zinc-900 text-white overflow-x-hidden'>
      
      <Nav/>
      <Work/>
      <Stripes/>
      <Products/>
      <Marquees/> 
      <Cards/>
      <Footer/>

    </div>
  )
}

export default App