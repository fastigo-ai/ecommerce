import React from 'react'
import { BrowserRouter, Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import Header from './components/Header'
import Home from './components/Home'
import Footer from './components/Footer'
import ProductCard from './pages/product Page/Card'
import ProductDetail from './pages/product Page/CardDetails'
import ScrollToTop from './components/TopScrollBar'
import Product from './pages/CategoryProduct.jsx/Product'
import ProductDetailsDropdown from './pages/CardDescription'
import Checkout from './pages/CheckOut'
import OrderTracking from './pages/OrderTracking'
import ContactUs from './components/Contact'


const App = () => {
  return (
    
    <Router>
      <ScrollToTop/>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        {/* <Route path='/login' element={<MobileNumberModal/>}/> */}
        <Route path='/contact' element={<ContactUs/>}/>
        <Route path='/check-out' element={<Checkout/>}/>
        <Route path='/my-account' element={<Checkout/>}/>
        <Route path='/order' element={<OrderTracking/>}/>
         <Route path='/product' element={<Product/>}/>
        <Route path='/product/:id' element={<ProductDetail/>}/>  
        <Route/>
        <Route/>
      </Routes>
      <Footer/>
    </Router>
    
  )
}

export default App
