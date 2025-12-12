import React from 'react'
import list from '../../public/list.json'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Cards1 from './Cards1';

const Cards = () => {
    const filterData = list.filter((data) => data.category === "free");

    var settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 3,
        initialSlide: 0,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };

    return (
        <>
            <div className='font-semibold  max-w-screen-2xl container mx-auto md:px-20 px-4  '>
                <h1 className='text-2xl font-semibold'>Free Offered Courses </h1>
                <p><h1 className='text-xl'>A student-friendly bookstore offering affordable textbooks, reference guides, competitive exam materials, and stationery. The store provides helpful staff, organized sections, quiet reading corners, and regular discounts. It’s a reliable place for academic resources, study guides, novels, and essential learning tools, making it perfect for students of all levels.</h1></p>

                <div className="card bg-base-100 w-96 shadow-sm"></div>

            </div>  
            <div className='text-center   '>
               <Slider {...settings}>
      {filterData.map((item)=>(
        <Cards1 item={item} key={item.id}/>
      ))}
      </Slider>
            </div>
        </>
    )
}

export default Cards
