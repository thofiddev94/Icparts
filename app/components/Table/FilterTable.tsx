"use client";
import { Fragment, useState } from 'react'
import { Dialog, Disclosure, Menu, Popover, Transition } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
type Product = {
    id: number;
    name: string;
    category: string;
    brand: string;
    price: string;
  };
const sortOptions = [
  { name: 'Most Popular', value: 'popular' },
  { name: 'Best Rating', value: 'rating' },
  { name: 'Newest', value: 'newest' },
]

const filters = [
  {
    id: 'category',
    name: 'Category',
    options: [
      { value: 'tees', label: 'Tees' },
      { value: 'crewnecks', label: 'Crewnecks' },
      { value: 'hats', label: 'Hats' },
    ],
  },
  {
    id: 'brand',
    name: 'Brand',
    options: [
      { value: 'clothing-company', label: 'Clothing Company' },
      { value: 'fashion-inc', label: 'Fashion Inc.' },
      { value: 'shoes-n-more', label: "Shoes 'n More" },
    ],
  },
]

const initialProducts = [
  { id: 1, name: 'Cool Tee', category: 'tees', brand: 'clothing-company', price: '$20' },
  { id: 2, name: 'Warm Crewneck', category: 'crewnecks', brand: 'fashion-inc', price: '$35' },
  { id: 3, name: 'Classic Hat', category: 'hats', brand: 'shoes-n-more', price: '$15' },
]

export default function FilterTable() {
  const [open, setOpen] = useState(false)
  const [selectedFilters, setSelectedFilters] = useState<{ [key: string]: string[] }>({});
  const [products] = useState(initialProducts)

  // Function to handle filter change
  const handleFilterChange = (id: string, value: string) => {
    setSelectedFilters((prev) => {
      const updatedFilters = { ...prev };
      
      if (!updatedFilters[id]) {
        updatedFilters[id] = [];
      }
  
      if (updatedFilters[id].includes(value)) {
        updatedFilters[id] = updatedFilters[id].filter((v) => v !== value);
      } else {
        updatedFilters[id].push(value);
      }
  
      return { ...updatedFilters };
    });
  };

  // Apply filters to products
  const filteredProducts = products.filter((product) => {
    return Object.entries(selectedFilters).every(([key, values]) => {
      if (product.hasOwnProperty(key)) {
        return values.length ? values.includes(String(product[key as keyof Product])) : true;
      }
      return true;
    });
  });



  return (
    <div className="bg-slate-400 p-5 rounded-xl ">
      {/* Filter UI */}
      <section aria-labelledby="filter-heading" className="flex justify-end border-t p-1 py-6 pr-4">
        <h2 id="filter-heading" className="sr-only">Product filters</h2>
        <div className="flex items-center justify-between ">
          
          <Popover.Group className="hidden sm:flex sm:items-baseline sm:space-x-8 ">
            {filters.map((section) => (
              <Popover key={section.id} className="relative inline-block text-left">
                <Popover.Button className="group p-2 inline-flex items-center text-sm font-medium text-gray-700 hover:text-gray-900">
                  {section.name}
                  <ChevronDownIcon className="-mr-1 ml-1 h-5 w-5 text-gray-400 group-hover:text-gray-500 border-amber-300" />
                </Popover.Button>
                <Transition
                  as={Fragment}
                  enter="transition ease-out duration-100"
                  enterFrom="transform opacity-0 scale-95"
                  enterTo="transform opacity-100 scale-100"
                  leave="transition ease-in duration-75"
                  leaveFrom="transform opacity-100 scale-100"
                  leaveTo="transform opacity-0 scale-95"
                >
                  <Popover.Panel className="absolute mt-2 bg-white shadow-lg p-4 rounded-md">
                    {section.options.map((option) => (
                      <div key={option.value} className="flex items-center">
                        <input
                          type="checkbox"
                          className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
                          onChange={() => handleFilterChange(section.id, option.value)}
                        />
                        <label className="ml-2 text-sm text-gray-700">{option.label}</label>
                      </div>
                    ))}
                  </Popover.Panel>
                </Transition>
              </Popover>
            ))}
          </Popover.Group>
      
        </div>
      </section>

      {/* Table to Display Filtered Data */}
      <div className=" ">
        <table className="min-w-full bg-white shadow-2xl rounded-3xl ">
          <thead className="bg-gray-100 rounded-lg">
            <tr>
              <th className="py-2 px-4 border bg-slate-600 text-red-50 text-start">Product</th>
              <th className="py-2 px-4 border bg-slate-600 text-red-50 text-start">Category</th>
              <th className="py-2 px-4 border bg-slate-600 text-red-50 text-start">Brand</th>
              <th className="py-2 px-4 border bg-slate-600 text-red-50 text-start">Price</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id} className="border">
                <td className="py-2 px-4">{product.name}</td>
                <td className="py-2 px-4">{product.category}</td>
                <td className="py-2 px-4">{product.brand}</td>
                <td className="py-2 px-4">{product.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
