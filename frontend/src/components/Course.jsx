import React from 'react'
import Navbar from './Navbar'
import Footer from './footer'
import Course1 from '../components/Course1'


const Course = () => {
 
  return (
  <>
  <Navbar/>
  <div className='min-h-screen'>
  <Course1/>
  </div>
  <Footer/>
  </>
  )
}

export default Course