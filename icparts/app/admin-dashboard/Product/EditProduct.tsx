import { useState } from "react";
import { FilterIcon } from "lucide-react";
import Button from "@/app/components/Button/Button";
import Input from "@/app/components/shared/Input/Input";

const products = [
  { id: 1, name: "Product One", price: "$29.99", image: "/sample1.jpg" },
  { id: 2, name: "Product Two", price: "$45.00", image: "/sample2.jpg" },
  { id: 3, name: "Product Three", price: "$19.99", image: "/sample3.jpg" },
  { id: 4, name: "Product Four", price: "$99.99", image: "/sample4.jpg" },
];
const EditProduct = () => {
    
        const [search, setSearch] = useState("");

        const filteredProducts = products.filter((product) =>
          product.name.toLowerCase().includes(search.toLowerCase())
        );
      
        const handleProductClick = (product: { id?: number; name: any; price?: string; image?: string; }) => {
          // Replace this with navigation to your product detail page
          alert(`Selected product: ${product.name}`);
        };
      
        return (
        <>
            {/* Header */}
            <div className="text-2xl font-bold text-zinc-800">Edit Product</div>
      
            {/* Search + Filter */}
            <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
              <Input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full sm:w-[300px] border-gray-300"
              />
              <Button className="flex items-center gap-2 w-full sm:w-auto">
                <FilterIcon className="w-4 h-4" />
                Filter
              </Button>
            </div>
      
            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleProductClick(product)}
                  className="cursor-pointer group rounded-xl border border-zinc-200 p-4 shadow-sm hover:shadow-md transition"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-40 object-cover rounded-md mb-3"
                  />
                  <h3 className="text-md font-semibold text-zinc-800 group-hover:text-indigo-600">
                    {product.name}
                  </h3>
                  <p className="text-sm text-zinc-500">{product.price}</p>
                </div>
              ))}
            </div>
      
            {filteredProducts.length === 0 && (
              <p className="text-sm text-zinc-500 mt-6">No products found.</p>
            )}
      </>
        );
      }

export default EditProduct;