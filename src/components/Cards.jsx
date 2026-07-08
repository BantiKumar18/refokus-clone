

import React from 'react'
import Card from './Card'

function Cards() {
  return (
    <div className='w-full px-5 md:px-0'>
      <div className='max-w-5xl mx-auto gap-4 py-12 md:py-20 flex flex-col md:flex-row'>
        <Card width={"basis-1/3 w-full"} start={false} para={true} up={true} get={false} who={true} lets={false}/>
        <Card width={"basis-2/3 w-full"} start={true} para={false} up={false} get={true} who={false} lets={true} hover={"hover:bg-violet-700"}/>
      </div>
    </div>
  )
}

export default Cards