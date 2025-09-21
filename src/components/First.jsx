import React from 'react'
import main from '../assets/mainPage.jpg'
import logo from '../assets/logo.svg'
import insta from '../assets/insta.svg'
import facebook from '../assets/fb.svg'
import vk from '../assets/vk.svg'
import whatsapp from '../assets/whatsapp.svg'

const First = () => {
  return (
    <div className="h-screen bg-cover bg-center"
    style={{ backgroundImage: `url(${main})` }}>
      <nav>
        <img src={logo} alt="" className='relative left-[50px] top-[50px]'/>
        <ul className='text-white flex gap-[30px] ml-[340px] mt-[20px] cursor-pointer '>
            <li className='hover:text-[17px] duration-300'>УСЛУГИ</li>
            <li className='hover:text-[17px] duration-300'>АКЦИИ</li>
            <li className='hover:text-[17px] duration-300'>КОМПОЗИЦИИ</li>
            <li className='hover:text-[17px] duration-300'>ПОДАРОЧНЫЕ КАРТЫ</li>
            <li className='hover:text-[17px] duration-300'>НАШИ ПАРТНЕРЫ</li>
            <li className='ml-40'>+7 (916) 392 17 77</li>
        </ul>
      </nav>
      <h1 className='uppercase text-white text-6xl text-center tracking-widest mt-30'>флористика<br /> с душой</h1>
      <button className="uppercase text-white border p-4 text-xs w-40 relative top-10 left-150 cursor-pointer overflow-hidden group duration-300 hover:text-black">
    <span className="relative z-10">Смотреть работы</span>
    <span className="absolute left-0 top-0 h-full w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
</button>

    <div className="socialM ml-15 flex flex-col w-5 gap-5 mt-25">
        <img src={insta} alt="" className='cursor-pointer hover:scale-110 duration-300'/>
        <img src={facebook} alt="" className='cursor-pointer hover:scale-110 duration-300'/>
        <img src={vk} alt="" className='cursor-pointer hover:scale-110 duration-300'/>
        <img src={whatsapp} alt="" className='cursor-pointer hover:scale-110 duration-300'/>
    </div>

    <p className="text-white text-sm ml-320 relative bottom-30" style={{ writingMode: "vertical-rl" }}>
  Смотреть каталог →
    </p>

    </div>
  )
}

export default First
