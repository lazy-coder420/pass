import React from 'react'
import bus from '../assets/bus.png'
import dev from '../assets/dev.png'
import por from '../assets/por.png'

const Blog = () => {
  return (
    <div>
      <div className='text-center'>
                <h6 className='text-3 text-[#8750F7] font-semibold uppercase'>behind the pixels</h6>
                <h2 className='text-[45px] font-semibold text-white w-[567px] mx-auto mt-6.5 uppercase mb-15'>Read My Recent Blog</h2>
            </div>
            <div className='flex px-[310px] justify-between mb-30'>
                <img src={bus} alt="" />
                <img src={dev} alt="" />
                <img src={por} alt="" />
            </div>
    </div>
  )
}

export default Blog
