import React from "react";
import Navbar from "../components/Navbar";

const About = () => {
  return (
    <>
<div>
    <Navbar/>
     <div className="max-w-screen-xl mx-auto px-6 md:px-20 py-20  m-10">

     
        <h1 className="text-4xl md:text-5xl font-bold text-center">
          About <span className="text-pink-500">Us</span>
        </h1>

    
        <p className="text-center mt-4 text-gray-600 md:w-3/4 mx-auto">
          We are dedicated to providing high-quality learning content, free and premium books,  
          and valuable resources for students and developers.
        </p>

     
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">

     
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-semibold mb-4">Who We Are</h2>
            <p className="text-gray-700 leading-7">
              Our platform is built to help learners explore knowledge easily.  
              We believe education should be simple, engaging, and accessible for everyone.
            </p>

            <h2 className="text-3xl font-semibold mt-8 mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-7">
              We aim to deliver high-quality books, tutorials, and interactive learning  
              experiences to help students grow and achieve their goals.
            </p>
          </div>

          {/* Right Section (Image) */}
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800"
              alt="about"
              className="rounded-xl shadow-lg w-full md:w-4/5"
            />
          </div>

        </div>

   
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold">Our Values</h2>
          <p className="mt-4 text-gray-600 md:w-2/3 mx-auto">
            Honesty, Creativity, Dedication, and Passion drive everything we do.
          </p>
        </div>

      </div>
</div>
     
    </>
  );
};

export default About;
