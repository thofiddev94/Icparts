import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/navbar";
import Sidemenu from "./components/sidemenu";
import Categories from "./components/categories";
import Hero from "./components/hero";
import Product from "./product/page";
import ProductDetailPage from "./components/productdetails/page";


export default function Home() {
  return (
    
  <>
  <div className="pl-4">
  <Hero/>
 <Categories/>
 <ProductDetailPage/>
  </div>


  </>
 
  );
}
