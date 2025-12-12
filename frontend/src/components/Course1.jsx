import React from 'react'
 
import list from '../../public/list.json';
import Cards from '../components/Cards';
import {Link} from "react-router-dom"

const Course1 = () => {
  return (
    <>
      <div className='max-w-screen-2xl container mx-auto md:px-20 px-4' >
        
        <div className='mt-40 text-center'>
          <h1 className='text-2xl font-semibold md:text-4xl'>
            we're delighted to <span className='text-pink-300'>have you :)</span>
          </h1>

          <h1 className='mt-3 text-xl'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo sequi aperiam nostrum molestias id ullam alias aliquam culpa, fugit eos, consequuntur dolores. Iusto dignissimos nihil autem dolor, eius dolorem sequi sunt aliquid, voluptate quibusdam velit ducimus maxime perferendis nam voluptatibus amet libero illo, assumenda commodi quas deserunt cupiditate quisquam adipisci.
          </h1>
<Link to='/'>
<button className='bg-pink-300 text-xl w-20 rounded-md mt-5 hover:bg-pink-600 duration-300'>
            Back
          </button>
</Link>
       
        </div>
<div>
<div  className='mt-12 grid grid-cols-6 md:grid-cols-1 '>
{
  list.slice(0, 1).map((item) => (
    <Cards key={item.id} item={item} />
  ))
}

</div>

</div>
       

      </div>
    </>
  )
}

export default Course1;
