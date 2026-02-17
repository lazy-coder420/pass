import React from 'react'
import web from '../assets/web.png'
import { MdOutlineArrowOutward } from 'react-icons/md'

const Services = () => {
    return (
        <div>
            <div className='text-center'>
                <h6 className='text-3 text-[#8750F7] font-semibold uppercase mt-31.25'>my services</h6>
                <h2 className='text-[45px] font-semibold text-white w-[567px] mx-auto mt-6.5 uppercase mb-15'>Here's how I can help!</h2>
            </div>
            <div className='flex justify-between px-73.75'>
                <div className="py-7.5 pl-7.5 pr-11.5 w-[410px]  rounded-2xl bg-black mb-7.5">
                    <img src={web} alt="" />
                    <h3 className='text-3xl font-bold text-white mt-8.75 mb-4'>Web Development</h3>
                    <p className='w-[331px] text-gray-400 mb-5.5'>Conducting qualitative and quantitative
                        research to understand user needs,
                        behaviors, and pain points. Utilizing
                        methods such as surveys, interviews, and
                        usability testing to actionable insights.</p>
                        <h5 className='text-white'>UI/UX Design</h5>
                        <h5 className='text-white'>Research</h5>
                        <h5 className='text-white'>Mobile & Web App</h5>
                </div>
                <div className="py-7.5 pl-7.5 pr-11.5 w-[410px]  rounded-2xl bg-black mb-7.5">
                    <img src={web} alt="" />
                    <h3 className='text-3xl font-bold text-white mt-8.75 mb-4'>Web Development</h3>
                    <p className='w-[331px] text-gray-400 mb-5.5'>Conducting qualitative and quantitative
                        research to understand user needs,
                        behaviors, and pain points. Utilizing
                        methods such as surveys, interviews, and
                        usability testing to actionable insights.</p>
                        <h5 className='text-white'>UI/UX Design</h5>
                        <h5 className='text-white'>Research</h5>
                        <h5 className='text-white'>Mobile & Web App</h5>
                </div>
                <div className="py-7.5 pl-7.5 pr-11.5 w-[410px]  rounded-2xl bg-black mb-7.5">
                    <img src={web} alt="" />
                    <h3 className='text-3xl font-bold text-white mt-8.75 mb-4'>Web Development</h3>
                    <p className='w-[331px] text-gray-400 mb-5.5'>Conducting qualitative and quantitative
                        research to understand user needs,
                        behaviors, and pain points. Utilizing
                        methods such as surveys, interviews, and
                        usability testing to actionable insights.</p>
                        <h5 className='text-white'>UI/UX Design</h5>
                        <h5 className='text-white'>Research</h5>
                        <h5 className='text-white'>Mobile & Web App</h5>
                </div>
            </div>
                <div>
                    <button className='bg-[#8750F7] rounded-full flex gap-1.5 font-bold text-white px-[566px] mx-auto py-6.5 mb-30' >
                            Let’s Contact with Me <MdOutlineArrowOutward/>
                    </button>
                </div>
        </div>
    )
}

export default Services
