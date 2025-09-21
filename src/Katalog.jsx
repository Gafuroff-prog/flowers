import React from 'react'
import img1 from './assets/01.jpg'
import img2 from './assets/02.jpg'
import img3 from './assets/03.jpg'
import img4 from './assets/04.jpg'
import img6 from './assets/06.jpg'
import img7 from './assets/07.jpg'

const Katalog = () => {
  return (
    <div className="relative bg-[#3B181E] h-240">
    <h1 className="relative z-10 text-white p-5 uppercase text-center top-7">Каталог услуг</h1>
    <p className='text-white text-center'>_________</p>

    <div className="text-white border-1 border-gray-600 w-64 h-78 relative left-20 top-10 ">
        <img src={img1} alt="" className='w-60 relative left-2 top-2 '/>
        <h1 className='uppercase ml-2 mt-5'>букет невесты и свадебное оформление</h1>
        <h1 className='uppercase mt-9 ml-2 text-[12px] cursor-pointer'>смотреть работы</h1>
    </div>
    <div className="text-white border-1 border-gray-600 w-64 h-150 relative left-90 bottom-68">
        <img src={img2} alt="" className='w-60 relative left-2 top-2'/>
        <h1 className='uppercase ml-2 mt-10'>букеты на торжества</h1>
        <h1 className='uppercase mt-9 ml-2 text-[12px] cursor-pointer'>смотреть работы</h1>
    </div>
    <div className="text-white border-1 border-gray-600 w-64 h-78 relative left-20 bottom-130">
        <img src={img1} alt="" className='w-60 relative left-2 top-2'/>
        <h1 className='uppercase ml-2 mt-10'>доставка цветов</h1>
        <h1 className='uppercase mt-9 ml-2 text-[12px] cursor-pointer'>смотреть работы</h1>
    </div>
    <div className="text-white border-1 border-gray-600 w-64 h-100 relative left-163 bottom-296">
        <img src={img3} alt="" className='w-60 relative left-2 top-2'/>
        <h1 className='uppercase ml-2 mt-10'>доставка цветов</h1>
        <h1 className='uppercase mt-9 ml-2 text-[12px] cursor-pointer'>смотреть работы</h1>
    </div>
    <div className="text-white border-1 border-gray-600 w-64 h-60 relative left-163 bottom-290">
        <img src={img6} alt="" className='w-60 relative left-2 top-2'/>
        <h1 className='uppercase ml-2 mt-5'>фотосессии в нашей оранжерее</h1>
        <h1 className='uppercase mt-9 ml-2 text-[12px] cursor-pointer'>смотреть работы</h1>
    </div>
    <div className="text-white border-1 border-gray-600 w-64 h-55 relative left-240 bottom-456">
        <img src={img4} alt="" className='w-60 relative left-2 top-2'/>
        <h1 className='uppercase ml-2 mt-5'>оформление мероприятий  </h1>
        <h1 className='uppercase mt-9 ml-2 text-[12px] cursor-pointer'>смотреть работы</h1>
    </div>
    <div className="text-white border-1 border-gray-600 w-64 h-100 relative left-240 bottom-446">
        <img src={img7} alt="" className='w-60 relative left-2 top-2'/>
        <h1 className='uppercase ml-2 mt-10'>курсы по флористике</h1>
        <h1 className='uppercase mt-9 ml-2 text-[12px] cursor-pointer'>смотреть работы</h1>
    </div>
  </div>
  )
}

export default Katalog
