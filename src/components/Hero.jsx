import React from 'react'

function Hero() {

   

  return (
     <div className='h-screen
     bg-[url("https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-bg.jpg")]
     flex
     flex-col
     bg-center
     bg-cover
    relative
     '>
       <div className='absolute inset-0 bg-black/50'></div>
         <nav className= "flex justify-between items-center py-5 px-5 relative z-10">
        <div>
            <img src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/site-logo-white.svg" alt="logo" />
        </div>
        <div>
            <ul className="flex space-x-5 text-white
           ">
                <li className='text-green-400'>Home</li>
                <li className=' hover:text-green-400'>About</li>
                <li className=' hover:text-green-400'>Our work</li>
                <li className=' hover:text-green-400'>Stories</li>
                <li className=' hover:text-green-400'>Contact</li>
            </ul>
        </div>
        <div>
            <button className="bg-white text-2xl text-black px-2 py-3 rounded-2xl hover:bg-green-500 animate-bounce
            ">Donate</button>
        </div>
     </nav>
       <div className='w-300 mx-auto
       flex 
       flex-col
       text-center
       items-center
       mt-20
       bg-cover
       gap-3.5
       text-white
       relative
       z-10'
       
       >
        <div className='flex gap-'> 
       <h1 className='text-8xl'>Empowering Change, One Step at a Time</h1>
        <div className='flex flex-col fixed gap-2
        right-0
        '>
        <button  className='
          bg-blue-500
          py-2
          text-lg
          w-30
          rounded-md
          '>Buy Now</button>
          <button className=' bg-white
          text-black
          py-2
          text-lg
          w-30
          rounded-md'>Customize</button> 
        </div>
          
       </div>
       <div className='mx-auto
       w-200'>
       <p className='text-3xl'>Every small act of kindness creates a ripple of positive change. Join us in making a
         difference lives together.</p> </div>
         <button className=' bg-green-400
         px-2
          py-4
          text-lg
          w-40
          rounded-md'>DONATE</button> </div>
     </div>
   
  )
}

export default Hero