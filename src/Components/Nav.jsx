import React from 'react'
import logo from '../assets/logo.png'
import { FaFacebookF } from 'react-icons/fa'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { SiTorbrowser } from 'react-icons/si'
import Button from './Button'

const Nav = () => {
  return (
    <div>
      <nav className='bg-[#050709] flex justify-between items-center py-5 px-5'>
                <div>
                    <img src={logo} alt="" />
                </div>
                 <ul className='flex gap-8.75 text-gray-400'>
                    <li>Services</li>
                    <li>Works</li>
                    <li>Resume</li>
                    <li>Skills</li>
                    <li>Testimonials</li>
                    <li>Contact</li>
                 </ul>
                 <div className='text-white flex gap-4 items-center'>
                    <FaFacebookF />
                    <FaLinkedinIn />
                    <FaGithub />
                    <SiTorbrowser />
                 <Button>
                    Lets talk
                 </Button>
                 </div>

      </nav>
    </div>
  )
}

export default Nav
