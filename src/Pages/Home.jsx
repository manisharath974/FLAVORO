import React from 'react'
import Navbar from '../components/Navbar'
import CatagoryMenu from '../components/CatagoryMenu'
import FoodItems from '../components/FoodItems'
import Cart from '../components/Cart'
import HeroSection from '../components/HeroSection'
import Footer from '../components/Footer'


const Home = () => {
  return (
    <>
      <Navbar />
      <HeroSection />
      <CatagoryMenu />
      <FoodItems />
      <Cart />
      <Footer />
      
      
    </>
  )
}

export default Home
