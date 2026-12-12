import Banner from "@/components/Banner"
import BestSelles from "@/components/BestSelles"
import ExploreProducts from "@/components/ExploreProducts"
import Featured from "@/components/Featured"
import FlashSales from "@/components/FlashSales"
import PromoBanner from "@/components/PromoBanner"

const Home = () => {
  return (
 <>
 <Banner />
 <FlashSales />
 <BestSelles />
 <PromoBanner />
 <ExploreProducts />
 <Featured />
 </>
  )
}

export default Home