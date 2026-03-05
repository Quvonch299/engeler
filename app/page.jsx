import Hero from '@/components/home/hero'
import Next from '@/components/home/Next'
import Section from '@/components/home/section'
import Section1 from '@/components/home/section1'
import Section2 from '@/components/home/section2'
import Section3 from '@/components/home/section3'
import Section4 from '@/components/home/section4'
import Navbar from '@/components/Navbar'
import React from 'react'

export default function page() {
  return (
    <div className='bg-[#2C2927]'>
      <div className='relative bg-[url(/header_backgroun_img.png)] bg-cover bg-center bg-no-repeat'>
        <Navbar />
        <Hero/>
        <img className='absolute bottom-0 right-0 w-full z-1' src="/black.png" alt=""/>
      </div>
<Next/>
<Section/>
<Section1/>
<Next/>
<Section2/>
<Section3/>
<Section4/>
    </div>
  )
}
