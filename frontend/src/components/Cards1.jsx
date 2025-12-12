import React from 'react'

const Cards1 = ({ item }) => {
  return (
    <>
      <div className="flex justify-center items-center w-full hover:scale-105 duration-150   dark:bg-scale-900 dark:text-white ">

        <div className="
          bg-gray-800 shadow-sm mt-10 rounded-xl p-4
          w-72          /* small */
          md:w-80       /* medium */
          lg:h-[500px]  /* LARGE DEVICE (Laptop) height increase */
          duration-200
        ">

          {/* IMAGE */}
          <figure className="flex justify-center items-center">
            <img
              src={item.image}
              alt="image"
              className="
                rounded-lg mx-auto 
                h-40 w-32           /* small */
                md:h-48 md:w-40     /* medium */
                lg:h-60 lg:w-48     /* laptop larger image */
                object-cover
                duration-200 hover:opacity-90
              "
            />
          </figure>

          {/* CONTENT */}
          <div className="card-body text-white">
            <h2 className="card-title text-lg font-semibold">
              {item.name}
              <div className="badge badge-secondary ml-2">story</div>
            </h2>

            <p className="text-gray-300 text-sm mt-2">
              {item.title}
            </p>

            {/* PRICE + BUTTON */}
            <div className="card-actions justify-between mt-4">
              <div className="badge badge-outline text-lg font-bold">
                ${item.price}
              </div>

              <div className="badge badge-outline h-8 w-20 
                              flex justify-center items-center 
                              bg-green-300 text-black 
                              hover:bg-green-500 duration-300 
                              cursor-pointer font-semibold">
                buy now
              </div>
            </div>

          </div>
        </div>

      </div>
    </>
  );
};

export default Cards1;
