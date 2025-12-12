import React from 'react'


const Banner = () => {
  return (
   <>
    <div  className='max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10'>
    <div className='space-y-8'>
           <div className ='w-full  md:w-1/2  order-1 text-4xl  mt-12 md:mt-32 '><h1>
        </h1>Hello, welcomes here to learn something <span className='text-pink-500'> new everyday !!!</span></div>
        <p className='text-xl font-semibold w-70'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque 
            incidunt, officia eveniet nobis nemo necessitatibus architecto fugit pariatur iure libero.</p>
              <label className="input input-bordered flex items-center gap-2 order-3">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    className="h-4 w-4 opacity-70">
    <path
      d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
    <path
      d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
  </svg>
  <input type="text" className="grow" placeholder="Email" />
</label>
<button className="btn btn-secondary w-18 p-2 bg-pink-500">Secondary</button>
    </div>
 
       <div className =' order-1 w-full mt-20 md:w-1/2 '>
       <img  className=" rounded-lg w-80 h-90 pt-5 mt-14  pl-3  md:h-90 order-2 w-70 pl-3 ml-5 pr-1 mr-5 " src="image3.jpg" alt="" />
       </div>

    </div>
  
   </>
  ) 
}

export default Banner