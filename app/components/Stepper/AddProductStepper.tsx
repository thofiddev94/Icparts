"use client";
import {
  TabGroup,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Checkbox,
  Field,
  Label,
  Description,
} from "@headlessui/react";
import {
  ChevronDownIcon,
  PhotoIcon,
  UserCircleIcon,
} from "@heroicons/react/16/solid";
import { useState, Fragment } from "react";

type SizeType = "S" | "L" | "XL" | "XXL" | "3XL" | "4XL";
  type ColorType = "Red" | "Blue" | "Green" | "Yellow" | "Black" | "White";
 
const AddProductStepper = () => {

  const [images, setImages] = useState<(string | undefined)[]>([]);
  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>, index: number) => {
    if (!event.target.files || event.target.files.length === 0) return;

    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      const newImages = [...images]; // Copy current images state
      newImages[index] = reader.result as string; // Update specific index with the image URL
      setImages(newImages); // Update state
    };

    reader.readAsDataURL(file);
  };

      const [checkedItems, setCheckedItems] = useState<Record<SizeType, boolean>>({
        S: false,
        L: false,
        XL: false,
        XXL: false,
        "3XL": false,
        "4XL": false,
      });


        const [selectedColors, setSelectedColors] = useState<
          Record<ColorType, boolean>
        >({
          Red: false,
          Blue: false,
          Green: false,
          Yellow: false,
          Black: false,
          White: false,
        });

        const handleCheckboxChange = (size: SizeType) => {
            setCheckedItems((prev) => ({
              ...prev,
              [size]: !prev[size],
            }));
          };
          const handleSelectAll = () => {
            const allChecked = Object.values(checkedItems).every(Boolean);
            const newCheckedState: Record<SizeType, boolean> = Object.keys(
              checkedItems
            ).reduce((acc, key) => {
              acc[key as SizeType] = !allChecked;
              return acc;
            }, {} as Record<SizeType, boolean>);
            setCheckedItems(newCheckedState);
          };

          const handleSelectAllColor = () => {
            const allChecked = Object.values(selectedColors).every(Boolean);
            const newCheckedState: Record<ColorType, boolean> = Object.keys(
              selectedColors
            ).reduce((acc, key) => {
              acc[key as ColorType] = !allChecked;
              return acc;
            }, {} as Record<ColorType, boolean>);
            setSelectedColors(newCheckedState);
          };

          const colorStyles: Record<ColorType, string> = {
            Red: "bg-red-500",
            Blue: "bg-blue-500",
            Green: "bg-green-500",
            Yellow: "bg-yellow-500",
            Black: "bg-black",
            White: "bg-white border border-gray-400",
          };
        
          const handleCheckboxColorChange = (color: ColorType) => {
            setSelectedColors((prev) => ({
              ...prev,
              [color]: !prev[color],
            }));
          };
                        // <div className="col-span-6 flex justify-between gap-2">//

        
    return (
<div className="grid grid-flow-row auto-rows-max grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
<div className="sm:col-span-3 mt-3  bg-slate-400 backdrop-blur-md border border-slate-200 rounded-xl shadow-md p-6">
            <div className="sm:col-span-6">
                <h2 className="text-2xl/7 font-bold text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
    Product Images
  </h2>
</div> 
              <div className="sm:col-span-6 border-t border-gray-300 my-4"></div>

  {/* Main Image */}
              <div className="sm:col-span-6 p-5 bg-white rounded-lg ">
    <div className="relative group w-full max-w-3xl aspect-[4/3] rounded-xl border-2 border-solid border-zinc-300 hover:border-indigo-400 hover:bg-indigo-50 transition-all overflow-hidden">
      {images[0] ? (
        <img
          src={images[0]}
          alt="Main"
          className="w-full h-full object-cover "
        />
      ) : (
        <div className="flex flex-col items-center justify-center h-full text-center">
          <PhotoIcon className="h-12 w-12 text-zinc-400 group-hover:text-indigo-500" />
          <label
            htmlFor="file-upload-0"
            className="mt-2 block cursor-pointer text-sm font-medium text-indigo-600 hover:underline"
          >
            Upload Main Image
            <input
              id="file-upload-0"
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => handleImageChange(e, 0)}
            />
          </label>
          <p className="text-xs text-zinc-500">PNG, JPG, or GIF (max 10MB)</p>
        </div>
      )}
    </div>
  </div>

  {/* Sub Images */}
  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4 bg-white p-2 rounded-lg">
    {["Second", "Third", "Fourth"].map((label, index) => (
      <div key={index + 1} className="flex flex-col items-center gap-2 ">
        <label className="text-xs text-zinc-600">{label}</label>
        <div className="relative group w-full p-4 aspect-square rounded-lg border-2 border-solid border-grey-300 hover:border-indigo-400 hover:bg-indigo-50 transition-all overflow-hidden">
          {images[index + 1] ? (
            <img
              src={images[index + 1]}
              alt={`${label} Preview`}
              className="w-full h-full object-cover "
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center p-2">
              <PhotoIcon className="h-6 w-6 text-zinc-400 group-hover:text-indigo-500" />
              <label
                htmlFor={`file-upload-${index + 1}`}
                className="mt-1 block cursor-pointer text-xs font-medium text-indigo-600 hover:underline"
              >
                Upload
                <input
                  id={`file-upload-${index + 1}`}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => handleImageChange(e, index + 1)}
                />
              </label>
            </div>
          )}
        </div>
      </div>
    ))}
  </div>
</div>


            <div className="sm:col-span-3 border-gray-300 rounded-xl p-4 mt-3 grid grid-cols-6 gap-4  bg-slate-400 shadow-xl">
             
              <div className="sm:col-span-6">
                <h2 className="text-2xl/7 font-bold text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
                  Product Information
                </h2>
              </div>
              <div className="sm:col-span-6 border-t border-gray-300 my-4"></div>

              <div className="sm:col-span-6 ">
                <label
                  htmlFor="first-name"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Product Name
                </label>
                <div className="mt-2">
                  <input
                    id="first-name"
                    name="first-name"
                    type="text"
                    autoComplete="given-name"
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>
              <div className="sm:col-span-6">
                <label
                  htmlFor="first-name"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Brand Name
                </label>
                <div className="mt-2">
                  <input
                    id="first-name"
                    name="first-name"
                    type="text"
                    autoComplete="given-name"
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="country"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Gender
                </label>
                <div className="mt-2 grid grid-cols-1">
                  <select
                    id="country"
                    name="country"
                    autoComplete="country-name"
                    className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                  >
                    <option>Women</option>
                    <option>Men</option>
                    <option>Kids</option>
                  </select>
                  <ChevronDownIcon
                    aria-hidden="true"
                    className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
                  />
                </div>
              </div>
              <div className="sm:col-span-3">
                <label
                  htmlFor="country"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Category
                </label>
                <div className="mt-2 grid grid-cols-1">
                  <select
                    id="country"
                    name="country"
                    autoComplete="country-name"
                    className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                  >
                    <option>United States</option>
                    <option>Canada</option>
                    <option>Mexico</option>
                  </select>
                  <ChevronDownIcon
                    aria-hidden="true"
                    className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="country"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Category
                </label>
                <div className="mt-2 grid grid-cols-1">
                  <select
                    id="country"
                    name="country"
                    autoComplete="country-name"
                    className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                  >
                    <option>United States</option>
                    <option>Canada</option>
                    <option>Mexico</option>
                  </select>
                  <ChevronDownIcon
                    aria-hidden="true"
                    className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
                  />
                </div>
              </div>
              <div className="sm:col-span-6">
                <label
                  htmlFor="first-name"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Brand Name
                </label>
                <div className="mt-2">
                  <input
                    id="first-name"
                    name="first-name"
                    type="text"
                    autoComplete="given-name"
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>
              
            </div>
            <div className="sm:col-span-3 h-fit border-gray-300 rounded-xl p-4 mt-3 grid grid-cols-6 gap-4  bg-slate-400 shadow-xl">    <h2 className="col-span-6 text-2xl/7 font-bold text-gray-900 sm:truncate sm:text-3xl">
      Pricing Details
    </h2>
    <div className="col-span-6 border-t border-gray-300 my-2"></div>

    <div className="col-span-6 flex flex-col gap-2 ">
      {/* Price */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Price
        </label>
        <div className="relative mt-1 rounded-md shadow-sm">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <span className="text-gray-500 sm:text-sm">₹</span>
          </div>
          <input
            type="text"
            className="block w-full rounded-md py-2 border-gray-300 pl-7 pr-12 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            placeholder="0.00"
          />
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <span className="text-gray-500 sm:text-sm">INR</span>
          </div>
        </div>
      </div>

      {/* Discount */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Discount
        </label>
        <div className="relative mt-1 rounded-md shadow-sm">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <span className="text-gray-500 sm:text-sm">₹</span>
          </div>
          <input
            type="text"
            className="block w-full rounded-md py-2 border-gray-300 pl-7 pr-12 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            placeholder="0.00"
          />
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <span className="text-gray-500 sm:text-sm">INR</span>
          </div>
        </div>
      </div>

      {/* Tax */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Tax
        </label>
        <div className="relative mt-1 rounded-md shadow-sm">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <span className="text-gray-500 sm:text-sm">₹</span>
          </div>
          <input
            type="text"
            className="block w-full rounded-md py-2 border-gray-300 pl-7 pr-12 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            placeholder="0.00"
          />
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <span className="text-gray-500 sm:text-sm">INR</span>
          </div>
        </div>
      </div>
    </div>
    </div>
    <div className="sm:col-span-3 h-fit border-gray-300 rounded-xl p-4 mt-3 grid grid-cols-6 gap-4  bg-slate-400 shadow-xl">              <h2 className="col-span-6 text-2xl/7 font-bold text-gray-900 sm:truncate sm:text-3xl ">
                Product Color
              </h2>
              <div className="col-span-6 border-t border-gray-300 my-2"></div>
              <div className="col-span-6 flex justify-between gap-2 p-4 rounded-xl bg-white">
                <div className="">
                  <div className="col-span-6 flex flex-col gap-4  ">
                    {/* Select All Checkbox */}
                    <div className="flex items-center gap-2">
                      <Checkbox
                        checked={Object.values(selectedColors).every(Boolean)}
                        onChange={handleSelectAllColor}
                        className="group block size-6 rounded border bg-gray-300 data-[checked]:bg-gray-700"
                      />
                      <label className="text-gray-700 font-medium">
                        Select All Colors
                      </label>
                    </div>

                    {/* Individual Color Checkboxes */}
                    <div className="flex gap-3 flex-wrap">
                      {Object.keys(selectedColors).map((color) => (
                        <Checkbox
                          key={color}
                          checked={selectedColors[color as ColorType]}
                          onChange={() =>
                            handleCheckboxColorChange(color as ColorType)
                          }
                          className={`w-10 h-10 rounded cursor-pointer transition-all ${
                            colorStyles[color as ColorType]
                          } ${
                            selectedColors[color as ColorType]
                              ? "ring-4 ring-offset-2 ring-blue-500"
                              : "ring-2 ring-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                
              </div>
            </div>

         
              
            
 <div className="sm:col-span-3 h-fit border-gray-300 rounded-xl p-4 mt-3 grid grid-cols-6 gap-4  bg-slate-400 shadow-xl">  
  <h2 className="col-span-6 text-2xl/7 font-bold text-gray-900 sm:truncate sm:text-3xl">
    Product Size
  </h2>
  <div className="col-span-6 border-t border-gray-300 my-2"></div>

              <div className="col-span-6 flex justify-between gap-2 p-6 rounded-xl bg-white">
    {/* Select All Checkbox */}
    <div className="flex flex-col gap-4">
    <div className="col-span-6 flex flex-col gap-4  ">
                          <div className="flex items-center gap-2">

      <Checkbox
        checked={Object.values(checkedItems).every(Boolean)}
        onChange={handleSelectAll}
 className="group block size-6 rounded border bg-gray-300 data-[checked]:bg-gray-700"      >
        <svg
          className="stroke-white opacity-0 group-data-[checked]:opacity-100"
          viewBox="0 0 14 14"
          fill="none"
        >
          <path
            d="M3 8L6 11L11 3.5"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Checkbox>
                            <label className="text-gray-700 font-medium">
Select All Sizes</label>
    </div>
    </div>

    {/* Individual Size Checkboxes */}
                    <div className="flex gap-3 flex-wrap">
      {Object.keys(checkedItems).map((size) => (
        <div key={size} className="flex items-center gap-2">
          <Checkbox
            checked={checkedItems[size as SizeType]}
            onChange={() => handleCheckboxChange(size as SizeType)}
 className="group block size-6 rounded border bg-gray-300 data-[checked]:bg-gray-700"      
          >
            <svg
              className="stroke-white opacity-0 group-data-[checked]:opacity-100"
              viewBox="0 0 14 14"
              fill="none"
            >
              <path
                d="M3 8L6 11L11 3.5"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Checkbox>
          <label className="text-sm text-gray-700">{size}</label>
        </div>
      ))}
    </div>
    </div>
  </div>
</div>

       <div className="sm:col-span-3 h-fit border-gray-300 rounded-xl p-4 mt-10 grid grid-cols-6 gap-4 bg-slate-400 shadow-xl">
  <h2 className="col-span-6 text-2xl/7 font-bold text-gray-900 sm:truncate sm:text-3xl">
    Pricing Details
  </h2>
  <div className="col-span-6 border-t border-gray-300 my-2"></div>

  <div className="col-span-6 flex justify-between gap-4 p-4 rounded-xl bg-white">
    {/* Price */}
    <div className="w-full ">
      <label htmlFor="price" className="block p-1 text-sm font-medium text-gray-700">
        Price
      </label>
      <div className="relative mt-1 rounded-md shadow-sm border-gray-300">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <span className="text-gray-500 sm:text-sm">₹</span>
        </div>
        <input
          type="text"
          name="price"
          id="price"
          className="block w-full rounded-md py-1.5 border-gray-300 pl-7 pr-12 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          placeholder="0.00"
          aria-describedby="price-currency"
        />
        <div className="pointer-events-none  absolute inset-y-0 right-0 flex items-center pr-3">
          <span className="text-gray-500 sm:text-sm" id="price-currency">
            INR
          </span>
        </div>
      </div>
    </div>

    {/* Discount */}
    <div className="w-full">
      <label htmlFor="discount" className="block text-sm font-medium text-gray-700">
        Discount
      </label>
      <div className="relative mt-1 rounded-md shadow-sm">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <span className="text-gray-500 sm:text-sm">₹</span>
        </div>
        <input
          type="text"
          name="discount"
          id="discount"
          className="block w-full rounded-md py-1.5 border-gray-300 pl-7 pr-12 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          placeholder="0.00"
          aria-describedby="discount-currency"
        />
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
          <span className="text-gray-500 sm:text-sm" id="discount-currency">
            INR
          </span>
        </div>
      </div>
    </div>

    {/* Tax */}
    <div className="w-full">
      <label htmlFor="tax" className="block text-sm font-medium text-gray-700">
        Tax
      </label>
      <div className="relative mt-1 rounded-md shadow-sm">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <span className="text-gray-500 sm:text-sm">₹</span>
        </div>
        <input
          type="text"
          name="tax"
          id="tax"
          className="block w-full rounded-md py-1.5 border-gray-300 pl-7 pr-12 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          placeholder="0.00"
          aria-describedby="tax-currency"
        />
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
          <span className="text-gray-500 sm:text-sm" id="tax-currency">
            INR
          </span>
        </div>
      </div>
    </div>
  </div>
</div>

       <div className="sm:col-span-3 h-fit border-gray-300 rounded-xl p-4 mt-10 grid grid-cols-6 gap-4 bg-slate-400 shadow-xl">
              <h2 className="col-span-6 text-2xl/7 font-bold text-gray-900 sm:truncate sm:text-3xl ">
                Product demensions
              </h2>
              <div className="col-span-6 border-t border-gray-300 my-4"></div>
  <div className="col-span-6 flex justify-between gap-4 p-3 rounded-xl bg-white">
                <div>
                  <label
                    htmlFor="price"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Width in CM
                  </label>
                  <div className="relative  mt-1 rounded-md shadow-sm">
                    <div className="pointer-events-none absolute  inset-y-0 left-0 flex items-center pl-3"></div>
                    <input
                      type="text"
                      name="price"
                      id="price"
                      className="block w-full rounded-md py-1.5 border-gray-300 pl-7 pr-12 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                      placeholder="0.00"
                      aria-describedby="price-currency"
                    />
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                      <span
                        className="text-gray-500 sm:text-sm"
                        id="price-currency"
                      >
                        Width
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="price"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Price
                  </label>
                  <div className="relative  mt-1 rounded-md shadow-sm">
                    <div className="pointer-events-none absolute  inset-y-0 left-0 flex items-center pl-3">
                      <span className="text-gray-500 sm:text-sm">₹</span>
                    </div>
                    <input
                      type="text"
                      name="price"
                      id="price"
                      className="block w-full rounded-md py-1.5 border-gray-300 pl-7 pr-12 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                      placeholder="0.00"
                      aria-describedby="price-currency"
                    />
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                      <span
                        className="text-gray-500 sm:text-sm"
                        id="price-currency"
                      >
                        Length
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="price"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Heigth
                  </label>
                  <div className="relative  mt-1 rounded-md shadow-sm">
                    <div className="pointer-events-none absolute  inset-y-0 left-0 flex items-center pl-3">
                      <span className="text-gray-500 sm:text-sm">₹</span>
                    </div>
                    <input
                      type="text"
                      name="price"
                      id="price"
                      className="block w-full rounded-md py-1.5 border-gray-300 pl-7 pr-12 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                      placeholder="0.00"
                      aria-describedby="price-currency"
                    />
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                      <span
                        className="text-gray-500 sm:text-sm"
                        id="price-currency"
                      >
                        INR
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
         

       

         

        

        
    
          </div>
          
    );
}

export default AddProductStepper;