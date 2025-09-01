import { Listbox } from "@/app/headlessui";
import { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";

type Category = { id: number; name: string };



const AddProductSubCategory = () => {
   
    const subCategories = [
        { id: 1, name: "Science" },
        { id: 2, name: "Math" },
        { id: 3, name: "History" },
        { id: 4, name: "English" },
        { id: 5, name: "Art" },
      ];
      const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);

 
      function toggleSelection(category: Category) {
        setSelectedCategories((prev) =>
          prev.some((item) => item.id === category.id)
            ? prev.filter((item) => item.id !== category.id) // Remove if already selected
            : [...prev, category] // Add if not selected
        );
      }

      function handleSelection(updatedSelection: Category[]) {
        setSelectedCategories(updatedSelection);
      }
    return (
        <div className="w-72">
        <Listbox value={selectedCategories} onChange={handleSelection} multiple>
          <div className="relative mt-1">
            <Listbox.Button className="relative w-full cursor-pointer rounded-lg bg-white py-2 pl-3 pr-10 text-left shadow-md focus:outline-none border border-gray-300">
              <span className="block truncate">
                {selectedCategories.length > 0
                  ? selectedCategories.map((cat) => cat.name).join(", ")
                  : "Select subcategories"}
              </span>
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                <ChevronsUpDown className="w-5 h-5 text-gray-500" />
              </span>
            </Listbox.Button>
  
            <Listbox.Options className="absolute z-10 mt-1 w-full max-h-60 overflow-auto bg-white border border-gray-300 rounded-md shadow-lg focus:outline-none">
              {subCategories.map((category) => (
                <Listbox.Option
                  key={category.id}
                  value={category}
                  onClick={() => toggleSelection(category)}
                  className={({ active }) =>
                    `relative cursor-pointer select-none py-2 pl-10 pr-4 ${
                      active ? "bg-blue-100 text-blue-900" : "text-gray-900"
                    }`
                  }
                >
                  {({ selected }) => (
                    <>
                      <span
                        className={`block truncate ${
                          selectedCategories.includes(category)
                            ? "font-medium"
                            : "font-normal"
                        }`}
                      >
                        {category.name}
                      </span>
                      {selectedCategories.includes(category) && (
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
                          <Check className="w-5 h-5" />
                        </span>
                      )}
                    </>
                  )}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </div>
        </Listbox>
      </div>
    );
  
}

export default AddProductSubCategory;