import React from 'react'
import glad from './assets/gladious.jpg'
import euro from './assets/european.jpg'
import firstR from './assets/firstR.jpg'
import sakura from './assets/sakura.jpg'
import rose from './assets/rose.jpg'
import cvetochniy from './assets/cvetochniy.jpg'
import worldFlow from './assets/worldflowers.jpg'
import logist from './assets/logist.jpg'
import study from './assets/study.jpg'

const Postavwik = () => {
  return (
    <div className='bg-[#3B181E] h-screen text-white'>
      <h1 className='uppercase text-center text-xl'>наши поставщики</h1>
      <p className='text-center'>_________</p>
      <div className="">
        <img src={glad} alt="" className='w-60 relative left-75 top-10'/>
        <img src={euro} alt="" className='w-60 relative left-140 bottom-10'/>
        <img src={firstR} alt="" className='w-60 relative left-205 bottom-30'/>
        <img src={sakura} alt="" className='w-91 relative left-75 bottom-25'/>
        <img src={rose} alt="" className='w-91 relative left-175 bottom-55'/>
        <img src={cvetochniy} alt="" className='w-45 relative left-75 bottom-50'/>
        <img src={worldFlow} alt="" className='w-45 relative left-123 bottom-65'/>
        <img src={logist} alt="" className='w-45 relative left-172 bottom-80'/>
        <img src={study} alt="" className='w-45 relative left-221 bottom-95'/>
      </div>
    </div>
  )
}

export default Postavwik
