import React from 'react'
import insta from './assets/insta.svg'
import facebook from './assets/fb.svg'
import vk from './assets/vk.svg'
import whatsapp from './assets/whatsapp.svg'

const Footer = () => {
  return (
    <div className='bg-[#3B181E] h-30 text-white '>
      <hr  className='w-320 relative left-10 bottom-10 border-gray-600'/>
      <ul className='flex gap-10 text-gray-500 ml-48 relative bottom-3'>
        <li>Cвадебная флористика</li>
        <li>Букеты на любые мероприятия</li>
        <li>Букеты невесты</li>
        <li>Композиции</li>
        <li>Оформление мероприятий</li>
      </ul>
        <div className='flex relative ml-157 top-10 gap-4'>
            <img src={insta} alt="Instagram" />
            <img src={facebook} alt="Facebook" />
            <img src={vk} alt="VK" />
            <img src={whatsapp} alt="WhatsApp" />
        </div>
    </div>
  )
}

export default Footer
