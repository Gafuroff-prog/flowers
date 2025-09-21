import React from 'react'
import card3000 from './assets/3000.png'
import card6000 from './assets/6000.png'
import card10000 from './assets/10000.png'

const Cards = () => {
  return (
    <div className='bg-[#3B181E] h-200 text-white'>
      <h1 className='uppercase text-center relative top-10 text-[20px]'>подарочные карты</h1>
      <p className='text-center relative top-10'>__________</p>
      <div className="">
        <img src={card3000} alt="" className='h-110 ml-60 relative top-20'/>
        <img src={card6000} alt="" className='h-130 ml-125 relative bottom-100'/>
        <img src={card10000} alt="" className='h-116 ml-201 relative bottom-224'/>
      </div>
    </div>
  )
}

export default Cards
