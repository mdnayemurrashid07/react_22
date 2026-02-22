import React from 'react'

const App = () => {
  return (
    <>
    <div className='flex justify-between items-center mx-auto max-w-[1220px] mt-5'>
      <a href='/'>
        <img src='src/assets/Logo.png' alt='Logo'/>
      </a>
      <ul className=' flex justify-between items-center gap-10'>
        <li href="#" className='text-xl font-bold hover:text-[#06C279] cursor-pointer'>Home</li>
        <li href="#"className='text-xl font-bold hover:text-[#06C279] cursor-pointer'>About</li>
        <li href="#"className='text-xl font-bold hover:text-[#06C279] cursor-pointer'>Portfolio</li>
        <li href="#"className='text-xl font-bold hover:text-[#06C279] cursor-pointer'>Service</li>
        <li href="#"className='text-xl font-bold hover:text-[#06C279] cursor-pointer'>Blog</li>
        <li href="#"className='text-xl font-bold hover:text-[#06C279] cursor-pointer'>Testimonial</li>
      </ul>
      <button className='px-10 py-3 border rounded-2xl text-xl font-bold bg-[#06C279] text-white hover:text-black hover:bg-white'>Register</button>
    </div>
    <banner className=" flex justify-between items-center px-40 py-20">
      <div className="left">
        <h1 className='text-2xl mb-20'>Empower Your Team <br/><span className='text-4xl font-bold'>With CoreWave's</span></h1>
        <p className='mb-20'>Boost Productivity and Wellness in Your Organization with <br/> CoreWave's Advanced Tools and Techniques</p>
        <div className="btn">
        <button className='px-10 py-3 border rounded-2xl text-xl font-bold bg-[#06C279] text-white hover:text-black hover:bg-white'>Explore More</button>
        <button className='px-10 py-3 border-[#06C279] border-2 rounded-2xl text-xl font-bold bg-[#06C279] text-white hover:text-black hover:bg-white'>Watch Vedio</button>
        </div>
      </div>
      <div className="right">
         <a href=''>
        <img src='src/assets/Banner_Image.png' alt=''/>
      </a>
      </div>
    </banner>
    <section className=" flex justify-between items-center px-40 py-20">
      <div className="left w-1/2">
        <h1 className='text-2xl font-bold mb-10'>Experience the power <br/>of Corewave</h1>
        <p className='mb-10'>Are you ready to take your business to the next level? Look no further than Corewave. Our innovative technology and expert team can help you unlock your business's full potential. By harnessing the power of Corewave, you can streamline your operations, improve efficiency</p>
        <div className="btn">
        <button className='px-10 py-3 text-[#06C279] bg-[#DAF6EB] rounded-2xl'>Learn More</button>
        </div>
      </div>
      <div className="right">
         <a href='/Section'>
        <img src='src/assets/Section_1_Image.png' alt=''/>
      </a>
      </div>
    </section>
    </>
  )
}

export default App
