import React from 'react'
import logo from '../assets/logo.png'
import but from '../assets/but.png'
import { SiTorbrowser } from 'react-icons/si'
import { FaFacebookF, FaGithub, FaLinkedinIn } from 'react-icons/fa'

const Footer = () => {
  return (
    <div>
      <footer className='px-[310px] pt-[120px] pb-[30px]  bg-[#8750F7] rounded-t-[100px]'>
        <div className='flex justify-between'>
        <div>
            <img src={logo} alt="" />
            <p className='text-white w-[340px] mt-8 mb-4.5'>I break down complex user the experience
problems the create integrity focused to
solutions that’s connect.</p>
             <div className='text-white flex gap-4 items-center'>
                    <FaFacebookF />
                    <FaLinkedinIn />
                    <FaGithub />
                    <SiTorbrowser />
                 </div>
        </div>
        <div className='text-white'>
                    <h3 className='font-semibold mb-9'>Legal Details</h3>
                    <p>Policy Privacy</p>
                    <p className='mt-4 mb-4'>Term & Conditions</p>
                    <p>Refund and Cancellation</p>
                    <p className='mt-4'>Disclaimer</p>
                    
                </div> 
        <div className='text-white'>
                    <h3 className='font-semibold mb-9'>Contact</h3>
                    <p>Policy Privacy</p>
                    <p className='mt-4 mb-4'>Term & Conditions</p>
                    <p>Refund and Cancellation</p>
                    <p className='mt-4'>Disclaimer</p>
                    
                </div> 
                <div className='mb-[131px]'>
                    <h3 className='font-semibold mb-9 text-xl text-white w-[188px]' > Subscribe to My Newsletter! </h3>
                    <div className='flex gap-2'>
                    <form action="">
                        <input className='w-[237px] h-[57px] bg-white rounded-full border-black' type="text" />
                    </form>
                    <img src={but} alt="" />
                    </div>
                </div>
        </div>
        <div className='w-[1290px] text-gray-800 mb-10 border-1 mx-auto mt-12.5'></div>
        <div className='flex justify-between'>
        <div>
            <h5 className='text-white text-[14px]'>AVAILABLE FOR FREELANCE</h5>
        </div>
        <div className='flex gap-9'>
            <h6 className='text-white text-[14px]'>Work.</h6>
            <h6 className='text-white text-[14px]'>Services</h6>
            <h6 className='text-white text-[14px]'>About</h6>
            <h6 className='text-white text-[14px]'>Contact</h6>
        </div>
        <div>
            <h5 className='text-white text-[14px]'>©All rights reserved by ThemeJunction</h5>
        </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer
