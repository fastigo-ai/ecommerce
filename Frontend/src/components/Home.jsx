import React from 'react'
import Banner from './Banner'
import ProductCard from '../pages/product Page/Card'
// import cardScroll from '../pages/product Page/cardScroll'
import ProductHighlight from './ProductBanner'
const Home = () => {
  return (
    <div>
      <Banner/>
      <ProductCard  sectionName="New Arrivals" />
      <ProductCard sectionName="Top Picks for You" />
      <ProductCard sectionName="Trending Now" />
      <ProductHighlight/>
     
    </div>
  )
}

export default Home




// {/* <ProductCard data={} sectionName="New Arrivals" /> */}  data ke throught section name or data pass hoga yaha se