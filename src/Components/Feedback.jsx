import React from 'react'
import Button from '../Components/Button'
import rate from '../assets/rate.png'

const Feedback = () => {
  return (
    <div className='px-73.75 mt-31'>
        <div className='flex gap-[109px]'>
        <div>
       <h6 className='text-3 text-[#8750F7] font-semibold uppercase'>Clients feedback</h6>
       <h2 className='text-[45px] font-semibold text-white  mt-6.5 uppercase mb-10 w-[396px]'>Let’s Hear From Dear Clients.</h2>
       <Button>Contact Me</Button>
        </div>
        <img className='mb-30' src={rate} alt="" />
        </div>
    </div>
  )
}

export default Feedback
