import Hero from "../components/hero";
import Categories from "../components/categories";
import ProductDetailPage from "../components/productdetails/page";

export default function Home() {
  return (
    <div className="w-full px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <Hero />
        <Categories />
        <ProductDetailPage />
      </div>
    </div>
  );
}
