import Hero from "../components/hero";
import Categories from "../components/categories";
import ProductDetailPage from "../components/productdetails/page";
import ProductByShop from "../components/ProductPreview/CategoriedByShop";

export default function Home() {
  return (
    <div className="w-full ">
      <div className="max-w-7xl mx-auto space-y-10">
        <Hero />
        <Categories />
        <ProductDetailPage />
        <ProductByShop />
      </div>
    </div>
  );
}
