import React from 'react'
import Button from './Button'
import ado from '../assets/ado.png'
import fin from '../assets/fin.png'
import imo from '../assets/imo.png'
import hit from '../assets/hit.png'

const Skills = () => {
  return (
    <div className='px-125
    '>
      <h6 className='text-3 text-[#8750F7] font-semibold uppercase'>My Recent Work</h6>
      <div className='flex items-center gap-[600px]'>
        <h2 className='text-[45px] font-semibold text-white w-127.25 mt-6.5 uppercase'>My Mastering Video Editing Skills</h2>
        <Button>Learn More</Button>
      </div>
      <div className='w-[1320px] flex justify-between mt-15 mb-30'>
        <img src={ado} alt="" />
        <img src={fin} alt="" />
        <img src={imo} alt="" />
        <img src={hit} alt="" />
      </div>
    </div>
  )
}

export default Skills
