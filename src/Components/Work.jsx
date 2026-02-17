import React from 'react'
import left from '../assets/left.png'
import right from '../assets/right.png'
import delo from '../assets/delo.png'
import seba from '../assets/seba.png'
import bigg from '../assets/bigg.png'
import mot from '../assets/mot.png'

const Work = () => {
  return (
    <>
    <div className='px-73.75'>
        <h6 className='text-3 text-[#8750F7] font-semibold uppercase'>My Recent Work</h6>
      <div className='flex gap-[722px] items-center mb-15'>
        <h2 className='text-[45px] font-semibold text-white w-[509px] mt-6.5 uppercase'>My Mastering Video Editing Skills</h2>
        <div className='flex gap-4'>
        <img src={left} alt="" />
        <img src={right} alt="" />
        </div>
      </div>
    </div>
      <div className='flex justify-between px-6.25 mb-[180px]'>
        <img src={delo} alt="" />
        <img src={seba} alt="" />
        <img src={bigg} alt="" />
      </div>
      <img className='mb-[125px]' src={mot} alt="" />
    </>
  )
}

export default Work
