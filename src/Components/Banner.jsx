import React from 'react'
import Link from '../assets/Link.png'
import Container from '../assets/Container.png'
import Plus from '../assets/Plus.png'
import { PiCalendarSlash } from 'react-icons/pi'

const Banner = () => {
  return (
    <div>
       <div className="container">
            <div className='py-11.75 px-3' >
                <div className='items-center justify-center flex gap-10 text-white container'>
                <h1 className='text-[203px] w-162 font-semibold'>HELLO</h1>
                  <img src={Link} alt="" />
                <h1 className='text-[203px]  font-semibold'>MOTION</h1>
                </div>
                <div className='flex justify-center items-center gap-33.75'>
                   <img className='mt-20' src={Container} alt="" /> 
                   <img src={Plus} alt="" />
                </div>
                <div>
                    <p className=' text-white text-center'><span className='text-[#8750F7]'>100+</span> Trusted Clients Over the world</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Banner
