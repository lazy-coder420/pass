import React from 'react'
import bg1 from '../assets/bg1.png'
import bg2 from '../assets/bg2.png'
import bg3 from '../assets/bg3.png'
import bg4 from '../assets/bg4.png'
import bg5 from '../assets/bg5.png'
import bg6 from '../assets/bg6.png'
import bg7 from '../assets/bg7.png'
import bg8 from '../assets/bg8.png'
import bg9 from '../assets/bg9.png'

const Slider = () => {
  return (
    <div>
       <div className='justify-between flex mt-15 mb-30'>
                        <img src={bg1} alt="" />
                        <img src={bg2} alt="" />
                        <img src={bg3} alt="" />
                        <img src={bg4} alt="" />
                        <img src={bg5} alt="" />
                        <img src={bg6} alt="" />
                        <img src={bg7} alt="" />
                        <img src={bg8} alt="" />
                        <img src={bg9} alt="" />
                    </div>
    </div>
  )
}

export default Slider
