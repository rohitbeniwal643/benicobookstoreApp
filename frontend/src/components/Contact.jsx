import React from 'react'
import Navbar from './Navbar'

const Contact = () => {
  return (
   <>
<Navbar/>
 
      <div className="min-h-screen flex justify-center items-center bg-black p-6 pt-10">
        <div className="bg-gray-800 shadow-xl rounded-2xl p-8 w-full max-w-lg">
          <h1 className="text-3xl font-bold text-center mb-6">📞 Contact Us</h1>

          <div className=" space-y-2  text-lg">
            <p>
              <span className="font-semibold">Phone:</span> 8510932517
            </p>

            <p>
              <span className="font-semibold">Email:</span>{" "}
              <a
                href="mailto:yourmail@gmail.com"
                className="text-blue-700 underline"
              >
                rohit.beniwal.ug22@nsut.ac.in
              </a>
            </p>

            <p>
              <span className="font-semibold">Address:</span> New Delhi, India
            </p>
          </div>

          <form className="mt-6 space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border rounded-lg focus:outline-none"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border rounded-lg focus:outline-none"
            />
            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full p-3 border rounded-lg focus:outline-none"
            ></textarea>

            <button
              type="submit"
              className="bg-blue-600 text-white w-full p-3 rounded-lg hover:bg-blue-700"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

   </>
  )
}

export default Contact