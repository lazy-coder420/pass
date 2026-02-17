import React from 'react'
import vir from '../assets/vir.png'
import sem from '../assets/sem.png'
import cal from '../assets/cal.png'
import aut from '../assets/aut.png'


const Achieve = () => {
  return (
    <div>
      <div className='text-center'>
                <h6 className='text-3 text-[#8750F7] font-semibold uppercase'>behind the pixels</h6>
                <h2 className='text-[45px] font-semibold text-white w-[567px] mx-auto mt-6.5 uppercase mb-15'>MY Background and Achievements</h2>
            </div>
            <div className='flex bg-[#8750F7] rounded-full  gap-12 font-bold text-white w-[393px] mx-auto py-6.5 mb-30'>
                <h4 className='ml-9'>Experiences</h4>
                <h4>Education</h4>
                <h4>Awards</h4>
            </div>
            <div>
              <div className='flex justify-between px-[372px] items-center gap-6'>
                <div className='flex gap-10'>
                <img src={vir} alt="" />
                <div>
                  <h3 className='text-xl text-white'>Senior Product Designer</h3>
                  <h5 className='text-white mt-4'>VirtusLab</h5>
                </div>
                </div>
                <div className='flex gap-2.5'>
                <img src={cal} alt="" />
                <h6 className='text-xl text-white'>2022 - 2023</h6>
                </div>
              </div>
              <div>
                <p className='text-white w-[623px] ml-[472px] mt-6.25'>I'm winner of the world's most prestigious web designthat has more- or-less normal awards in the fields.
                </p>
                <div className='w-[1166px] text-gray-800 mb-10 border-1 mx-auto mt-12.5'></div>
              </div>
            </div>
            <div>
              <div className='flex justify-between px-[372px] items-center gap-6'>
                <div className='flex gap-10'>
                <img src={sem} alt="" />
                <div>
                  <h3 className='text-xl text-white'>Senior Product Designer</h3>
                  <h5 className='text-white mt-4'>VirtusLab</h5>
                </div>
                </div>
                <div className='flex gap-2.5'>
                <img src={cal} alt="" />
                <h6 className='text-xl text-white'>2022 - 2023</h6>
                </div>
              </div>
              <div>
                <p className='text-white w-[623px] ml-[472px] mt-6.25'>I'm winner of the world's most prestigious web designthat has more- or-less normal awards in the fields.
                </p>
                <div className='w-[1166px] text-gray-800 mb-10 border-1 mx-auto mt-12.5'></div>
              </div>
            </div>
            <div>
              <div className='flex justify-between px-[372px] items-center gap-6'>
                <div className='flex gap-10'>
                <img src={aut} alt="" />
                <div>
                  <h3 className='text-xl text-white'>Senior Product Designer</h3>
                  <h5 className='text-white mt-4'>VirtusLab</h5>
                </div>
                </div>
                <div className='flex gap-2.5'>
                <img src={cal} alt="" />
                <h6 className='text-xl text-white'>2022 - 2023</h6>
                </div>
              </div>
              <div>
                <p className='text-white w-[623px] ml-[472px] mt-6.25'>I'm winner of the world's most prestigious web designthat has more- or-less normal awards in the fields.
                </p>
              </div>
            </div>
    </div>
  )
}

export default Achieve
