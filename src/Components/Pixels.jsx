import React from 'react'
import Images from '../assets/Images.png'
import Numb from '../assets/numb.png'
import Button from './Button'

const Pixels = () => {
  return (
    <div className='px-73.75 bg-black py-30 w-[1880px] rounded-3xl m-auto'>
      <div className='flex justify-between '>
        <div>
            <img src={Images} alt="" />
        </div>
        <div>
            <h6 className='text-3 text-[#8750F7] font-semibold uppercase'>Behind the Pixels</h6>
            <h2 className='text-[45px] font-semibold text-white w-[567px] mt-6.5 uppercase mb-7.5'>Passionate On Digital Marketer Focused on Driving Results.</h2>
            <p className='w-[481px] text-gray-400'>This encompasses a variety of strategies, including search engine optimization (SEO), content marketing, social media marketing, email marketing,.</p>
            <img className='mt-8 mb-8' src={Numb} alt="" />
            <Button>Learn More</Button>
        </div>
      </div>
    </div>
  )
}

export default Pixels
