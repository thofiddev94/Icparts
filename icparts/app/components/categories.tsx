import { PRODUCTS } from "../data/data";
import ProductCard from "./ProductCard";

const Categories = () => {
  return (
    <div className="w-full">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-10">
        {PRODUCTS.map((item, index) => (
          <ProductCard data={item} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Categories;
