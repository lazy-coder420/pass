import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Nav from './Components/Nav'
import Banner from './Components/Banner'
import Slider from './Components/Slider'
import Skills from './Components/Skills'
import Pixels from './Components/Pixels'
import Services from './Components/Services'
import Work from './Components/Work'
import Achieve from './Components/Achieve'
import Feedback from './Components/Feedback'
import Blog from './Components/Blog'
import Footer from './Components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Nav/>
      <Banner/>
      <Slider/>
      <Skills/>
      <Pixels/>
      <Services/>
      <Work/>
      <Achieve/>
      <Feedback/>
      <Blog/>
      <Footer/>
    </>
  )
}

export default App
