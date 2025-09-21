import React from 'react'
import salePhoto from './assets/salePhoto.jpg'

const Sale = () => {
  return (
    <div  className='bg-[#3B181E] h-120 text-white'>
      <h1 className='uppercase text-3xl ml-50 relative top-10'>Акционные<br /> предложения</h1>
      <p className='ml-50 relative top-10 text-2xl'>________</p>
      <p className='text-xs ml-50 relative top-15'>При заказе свадебного  предоставляется скидка на<br /> букет невесты и бутоньерку в размере 30%</p>
      <button className="uppercase text-white border p-4 text-xs w-45 relative top-40 left-50 cursor-pointer overflow-hidden group duration-300 hover:text-black">
    <span className="relative z-10">заказать оформление</span>
    <span className="absolute left-0 top-0 w-0 h-full  bg-white transition-all duration-300 group-hover:w-full"></span>
</button>
    <div className="border-1 w-100 h-60 relative left-174 bottom-36 border-gray-600"></div>
        <img src={salePhoto} alt="" className='w-100 h-60 relative left-170 bottom-100 '/>
    
    </div>
  )
}

export default Sale
