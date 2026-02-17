import React from 'react'
import { MdOutlineArrowOutward } from 'react-icons/md'

const Button = ({className,children}) => {
  return (
    <div>
      <button className={`${className} bg-[#8750F7] px-8.75 py-3.75 rounded-full flex gap-1.5 font-bold text-white`}>
        {children} <MdOutlineArrowOutward />
       </button>
    </div>
  )
}

export default Button
