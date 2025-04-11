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
import clsx from "clsx";

function AdminDashboard() {
  type SizeType = "S" | "L" | "XL" | "XXL" | "3XL" | "4XL";
  type ColorType = "Red" | "Blue" | "Green" | "Yellow" | "Black" | "White";


  function renderDetailProductSection():
    | import("react").ReactNode
    | ((bag: {
        selected: boolean;
        focus: boolean;
      }) => import("react").ReactElement) {
    throw new Error("Function not implemented.");
  }
  const [selected, setSelected] = useState(false);


  const [checkedItems, setCheckedItems] = useState<Record<SizeType, boolean>>({
    S: false,
    L: false,
    XL: false,
    XXL: false,
    "3XL": false,
    "4XL": false,
  });

  const [selectedColors, setSelectedColors] = useState<Record<ColorType, boolean>>({
    Red: false,
    Blue: false,
    Green: false,
    Yellow: false,
    Black: false,
    White: false,
  });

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

  const handleSelectAllColor = () => {
    const allChecked = Object.values(selectedColors).every(Boolean);
    const newCheckedState: Record<ColorType, boolean> = Object.keys(selectedColors).reduce(
      (acc, key) => {
        acc[key as ColorType] = !allChecked;
        return acc;
      },
      {} as Record<ColorType, boolean>
    );
    setSelectedColors(newCheckedState);
  };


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
  const renderAddProductPhoto = () => {
    return (
      <div className="sm:col-span-3 mt-10 grid grid-cols-6 gap-4 bg-red-300">
        <div className="col-span-6">
          <label
            htmlFor="cover-photo"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            Cover photo
          </label>
          <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 p-3">
            <div className="text-center">
              <PhotoIcon
                aria-hidden="true"
                className="mx-auto h-12 w-12 text-gray-300"
              />
              <div className="mt-4 flex text-sm leading-6 text-gray-600">
                <label
                  htmlFor="file-upload"
                  className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500"
                >
                  <span>Upload a file</span>
                  <input
                    id="file-upload"
                    name="file-upload"
                    type="file"
                    className="sr-only"
                  />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs leading-5 text-gray-600">
                PNG, JPG, GIF up to 10MB
              </p>
            </div>
          </div>
        </div>
        <div className="col-span-3">
          <label
            htmlFor="cover-photo"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            Cover photo
          </label>
          <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 p-3">
            <div className="text-center">
              <PhotoIcon
                aria-hidden="true"
                className="mx-auto h-12 w-12 text-gray-300"
              />
              <div className="mt-4 flex text-sm leading-6 text-gray-600">
                <label
                  htmlFor="file-upload"
                  className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500"
                >
                  <span>Upload a file</span>
                  <input
                    id="file-upload"
                    name="file-upload"
                    type="file"
                    className="sr-only"
                  />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs leading-5 text-gray-600">
                PNG, JPG, GIF up to 10MB
              </p>
            </div>
          </div>
        </div>
        <div className="col-span-6">
          <label
            htmlFor="cover-photo"
            className="block text-sm font-medium leading-6 text-gray-900"
          >
            Cover photo
          </label>
          <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 p-3">
            <div className="text-center">
              <PhotoIcon
                aria-hidden="true"
                className="mx-auto h-12 w-12 text-gray-300"
              />
              <div className="mt-4 flex text-sm leading-6 text-gray-600">
                <label
                  htmlFor="file-upload"
                  className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500"
                >
                  <span>Upload a file</span>
                  <input
                    id="file-upload"
                    name="file-upload"
                    type="file"
                    className="sr-only"
                  />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs leading-5 text-gray-600">
                PNG, JPG, GIF up to 10MB
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderAddProduct = () => {
    function clsx(
      arg0: string,
      arg1: string | boolean,
      arg2: any,
      arg3: any,
      arg4: any
    ): string | undefined {
      throw new Error("Function not implemented.");
    }

    return (
      <form className="flex ">
        <div className=" w-full p-12">
          <div className="justify-items-center">
            <ol className="flex  items-center w-3/4 text-xs text-gray-900 font-medium sm:text-base">
              <li className="flex w-full relative text-indigo-600  after:content-['']  after:w-full after:h-0.5  after:bg-indigo-600 after:inline-block after:absolute lg:after:top-5 after:top-3 after:left-6">
                <div className="block whitespace-nowrap z-10">
                  <span className="w-6 h-6 bg-indigo-600 border-2 border-transparent rounded-full flex justify-center items-center mx-auto mb-3 text-sm text-white lg:w-10 lg:h-10">
                    1
                  </span>
                  Add Product
                </div>
              </li>
              <li className="flex w-full relative text-gray-900  after:content-['']  after:w-full after:h-0.5  after:bg-gray-200 after:inline-block after:absolute lg:after:top-5 after:top-3 after:left-6">
                <div className="block whitespace-nowrap z-10">
                  <span className="w-6 h-6 bg-indigo-50 border-2 border-indigo-600 rounded-full flex justify-center items-center mx-auto mb-3 text-sm text-indigo-600 lg:w-10 lg:h-10">
                    2
                  </span>
                  Add Category
                </div>
              </li>
              <li className="flex w-full relative text-gray-900  after:content-['']  after:w-full after:h-0.5  after:bg-gray-200 after:inline-block after:absolute lg:after:top-5  after:top-3 after:left-4">
                <div className="block whitespace-nowrap z-10">
                  <span className="w-6 h-6 bg-gray-50 border-2 border-gray-200 rounded-full flex justify-center items-center mx-auto mb-3 text-sm  lg:w-10 lg:h-10">
                    3
                  </span>{" "}
                  Sub Category
                </div>
              </li>

              <li className="flex w-full relative text-gray-900  ">
                <div className="block whitespace-nowrap z-10">
                  <span className="w-6 h-6 bg-gray-50 border-2 border-gray-200 rounded-full flex justify-center items-center mx-auto mb-3 text-sm  lg:w-10 lg:h-10">
                    5
                  </span>{" "}
                  Preview
                </div>
              </li>
            </ol>
          </div>
         

            <div className=" grid grid-cols-6 gap-3">
              <div className="sm:col-span-3 border-gray-300 rounded-xl p-4 mt-10 grid grid-cols-6 gap-4 bg-pink-300">
                <div className="sm:col-span-6">
                  <h2 className="text-2xl/7 font-bold text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
                    Product Information
                  </h2>
                </div>
                <div className="sm:col-span-6 border-t border-gray-300 my-4"></div>

                <div className="sm:col-span-6">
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
              <div className="sm:col-span-3 p-4 border-gray-300 rounded-xl mt-10 grid grid-cols-6 gap-4 bg-pink-300">
              <div className="sm:col-span-6">
                  <h2 className="text-2xl/7 font-bold text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
                    Product Information
                  </h2>
                </div>
                <div className="col-span-6 border-t border-gray-300 my-4"></div>

                <div className="col-span-6">
                  <label
                    htmlFor="cover-photo"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    Cover photo
                  </label>
                  <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 p-3">
                    <div className="text-center">
                      <PhotoIcon
                        aria-hidden="true"
                        className="mx-auto h-12 w-12 text-gray-300"
                      />
                      <div className="mt-4 flex text-sm leading-6 text-gray-600">
                        <label
                          htmlFor="file-upload"
                          className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500"
                        >
                          <span>Upload a file</span>
                          <input
                            id="file-upload"
                            name="file-upload"
                            type="file"
                            className="sr-only"
                          />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs leading-5 text-gray-600">
                        PNG, JPG, GIF up to 10MB
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-span-3">
                  <label
                    htmlFor="cover-photo"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    Cover photo
                  </label>
                  <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 p-3">
                    <div className="text-center">
                      <PhotoIcon
                        aria-hidden="true"
                        className="mx-auto h-12 w-12 text-gray-300"
                      />
                      <div className="mt-4 flex text-sm leading-6 text-gray-600">
                        <label
                          htmlFor="file-upload"
                          className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500"
                        >
                          <span>Upload a file</span>
                          <input
                            id="file-upload"
                            name="file-upload"
                            type="file"
                            className="sr-only"
                          />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs leading-5 text-gray-600">
                        PNG, JPG, GIF up to 10MB
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-span-3">
                  <label
                    htmlFor="cover-photo"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    Cover photo
                  </label>
                  <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 p-3">
                    <div className="text-center">
                      <PhotoIcon
                        aria-hidden="true"
                        className="mx-auto h-12 w-12 text-gray-300"
                      />
                      <div className="mt-4 flex text-sm leading-6 text-gray-600">
                        <label
                          htmlFor="file-upload"
                          className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500"
                        >
                          <span>Upload a file</span>
                          <input
                            id="file-upload"
                            name="file-upload"
                            type="file"
                            className="sr-only"
                          />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs leading-5 text-gray-600">
                        PNG, JPG, GIF up to 10MB
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-span-3">
                  <label
                    htmlFor="cover-photo"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    Cover photo
                  </label>
                  <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 p-3">
                    <div className="text-center">
                      <PhotoIcon
                        aria-hidden="true"
                        className="mx-auto h-12 w-12 text-gray-300"
                      />
                      <div className="mt-4 flex text-sm leading-6 text-gray-600">
                        <label
                          htmlFor="file-upload"
                          className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500"
                        >
                          <span>Upload a file</span>
                          <input
                            id="file-upload"
                            name="file-upload"
                            type="file"
                            className="sr-only"
                          />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs leading-5 text-gray-600">
                        PNG, JPG, GIF up to 10MB
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-span-3">
                  <label
                    htmlFor="cover-photo"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    Cover photo
                  </label>
                  <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 p-3">
                    <div className="text-center">
                      <PhotoIcon
                        aria-hidden="true"
                        className="mx-auto h-12 w-12 text-gray-300"
                      />
                      <div className="mt-4 flex text-sm leading-6 text-gray-600">
                        <label
                          htmlFor="file-upload"
                          className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500"
                        >
                          <span>Upload a file</span>
                          <input
                            id="file-upload"
                            name="file-upload"
                            type="file"
                            className="sr-only"
                          />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs leading-5 text-gray-600">
                        PNG, JPG, GIF up to 10MB
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="sm:col-span-6 mt-10 grid grid-cols-6 gap-4 bg-red-300 border rounded-md shadow-orange-50 p-5">

                <h2 className="col-span-6 text-2xl/7 font-bold text-gray-900 sm:truncate sm:text-3xl ">
                  Product Size
                </h2>
                <div className="sm:col-span-6 border-t border-gray-300 my-4"></div>

                <div className="col-span-6 flex justify-between gap-2">
                  {/* Select All Checkbox */}
                  <div className="flex items-center gap-2">
                    <Checkbox
                      checked={Object.values(checkedItems).every(Boolean)}
                      onChange={handleSelectAll}
                      className="group block size-4 rounded border bg-white data-[checked]:bg-blue-500"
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
                    <label>Select All</label>
                  </div>

                  {/* Individual Checkboxes */}
                  {Object.keys(checkedItems).map((size) => (
                    <div key={size} className="flex items-center gap-2">
                      <Checkbox
                        checked={checkedItems[size as SizeType]}
                        onChange={() => handleCheckboxChange(size as SizeType)}
                        className="group block size-4 rounded border bg-white data-[checked]:bg-blue-500"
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
                      <label>{size}</label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="sm:col-span-6 mt-10 grid grid-cols-6 gap-4 bg-red-300 border rounded-md shadow-orange-50 p-5">
                <h2 className="col-span-6 text-2xl/7 font-bold text-gray-900 sm:truncate sm:text-3xl ">
                Pricing Details
                </h2>
                <div className="col-span-6 border-t border-gray-300 my-4"></div>
                <div className="col-span-6 flex justify-between gap-2">
                <div>
      <label htmlFor="price" className="block text-sm font-medium text-gray-700">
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
          <span className="text-gray-500 sm:text-sm" id="price-currency">
            INR
          </span>
        </div>
      </div>
    </div>
                <div>
      <label htmlFor="price" className="block text-sm font-medium text-gray-700">
        Discount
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
          <span className="text-gray-500 sm:text-sm" id="price-currency">
            INR
          </span>
        </div>
      </div>
    </div>
                <div>
      <label htmlFor="price" className="block text-sm font-medium text-gray-700">
      Tax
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
          <span className="text-gray-500 sm:text-sm" id="price-currency">
            INR
          </span>
        </div>
      </div>
    </div>
                </div>
              </div>
              <div className="sm:col-span-6 mt-10 grid grid-cols-6 gap-4 bg-red-300 border rounded-md shadow-orange-50 p-5">
                <h2 className="col-span-6 text-2xl/7 font-bold text-gray-900 sm:truncate sm:text-3xl ">
                Product demensions
                </h2>
                <div className="col-span-6 border-t border-gray-300 my-4"></div>
                <div className="col-span-6 flex justify-between gap-2">
                <div>
      <label htmlFor="price" className="block text-sm font-medium text-gray-700">
        Width in CM
      </label>
      <div className="relative  mt-1 rounded-md shadow-sm">
        <div className="pointer-events-none absolute  inset-y-0 left-0 flex items-center pl-3">
         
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
          <span className="text-gray-500 sm:text-sm" id="price-currency">
          Width
          </span>
        </div>
      </div>
    </div>
                <div>
      <label htmlFor="price" className="block text-sm font-medium text-gray-700">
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
          <span className="text-gray-500 sm:text-sm" id="price-currency">
            Length
          </span>
        </div>
      </div>
    </div>
                <div>
      <label htmlFor="price" className="block text-sm font-medium text-gray-700">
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
          <span className="text-gray-500 sm:text-sm" id="price-currency">
            INR
          </span>
        </div>
      </div>
    </div>
                </div>
              </div>
              <div className="sm:col-span-6 mt-10 grid grid-cols-6 gap-4 bg-red-300 border rounded-md shadow-orange-50 p-5">
                <h2 className="col-span-6 text-2xl/7 font-bold text-gray-900 sm:truncate sm:text-3xl ">
                Product Color
                </h2>
                <div className="col-span-6 border-t border-gray-300 my-4"></div>
                <div className="col-span-6 flex justify-between gap-2">
                <div>
      
                <div className="col-span-6 flex flex-col gap-4">
      {/* Select All Checkbox */}
      <div className="flex items-center gap-2">
        <Checkbox
          checked={Object.values(selectedColors).every(Boolean)}
          onChange={handleSelectAllColor}
          className="group block size-6 rounded border bg-gray-300 data-[checked]:bg-gray-700"
        />
        <label className="text-gray-700 font-medium">Select All Colors</label>
      </div>

      {/* Individual Color Checkboxes */}
      <div className="flex gap-3 flex-wrap">
        {Object.keys(selectedColors).map((color) => (
          <Checkbox
            key={color}
            checked={selectedColors[color as ColorType]}
            onChange={() => handleCheckboxColorChange(color as ColorType)}
            className={`w-10 h-10 rounded cursor-pointer transition-all ${
              colorStyles[color as ColorType]
            } ${
              selectedColors[color as ColorType] ? "ring-4 ring-offset-2 ring-blue-500" : "ring-2 ring-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
    </div>
    \
  \
                </div>
              </div>
              <div className="sm:col-span-3">
                <label
                  htmlFor="last-name"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Last name
                </label>
                <div className="mt-2">
                  <input
                    id="last-name"
                    name="last-name"
                    type="text"
                    autoComplete="family-name"
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Email address
                </label>
                <div className="mt-2">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Password
                </label>
                <div className="mt-2">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="email"
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="Gender"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Gender
                </label>
                <div className="mt-2">
                  <select
                    id="gender"
                    name="gender"
                    autoComplete="Select Gender"
                    className="block w-full rounded-md border-0 p-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300  placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  >
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="Gender"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Blood Group
                </label>
                <div className="mt-2">
                  <select
                    id="blood"
                    name="blood"
                    autoComplete="Select Blood"
                    className="block w-full rounded-md border-0 p-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300  placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  >
                    <option>O +ve</option>
                    <option>O -ve</option>
                    <option>A +ve</option>
                    <option>A -ve</option>
                    <option>B +ve</option>
                    <option>B -ve</option>
                    <option>AB +ve</option>
                    <option>AB -ve</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="Religion"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Religion
                </label>
                <div className="mt-2">
                  <select
                    id="religion"
                    name="Religion"
                    autoComplete="Select Religion"
                    className="block w-full rounded-md border-0 p-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300  placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  >
                    <option>Hindu</option>
                    <option>Muslim</option>
                    <option>Christian</option>
                    <option>Others</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Mobile Number
                </label>
                <div className="mt-2">
                  <input
                    id="phoneno"
                    name="phoneno"
                    type="text"
                    autoComplete="phoneno"
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="Date of Birth"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Date Of Birth
                </label>
                <div className="mt-2">
                  <input
                    id="dob"
                    name="dob"
                    type="date"
                    placeholder="DD-MM-YYYY"
                    autoComplete="dob"
                    className="block w-full rounded-md border-0 p-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300  placeholder:text-gray-400 uppercase focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="dateofjoining"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Date Of Joining
                </label>
                <div className="mt-2">
                  <input
                    id="doj"
                    name="doj"
                    type="date"
                    autoComplete="doj"
                    className="block w-full rounded-md border-0 p-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300  placeholder:text-gray-400 uppercase focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="className"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  className
                </label>
                <div className="mt-2">
                  <select
                    id="className"
                    name="className"
                    autoComplete="Select className"
                    className="block w-full rounded-md border-0 p-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300  placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  >
                    <option>Play</option>
                    <option>L K G</option>
                    <option>U K G</option>
                    <option>1 className</option>
                    <option>2 className</option>
                    <option>3 className</option>
                    <option>4 className</option>
                    <option>5 className</option>
                    <option>6 className</option>
                    <option>7 className</option>
                    <option>8 className</option>
                    <option>9 className</option>
                    <option>10 className</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="Section"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Section
                </label>
                <div className="mt-2">
                  <select
                    id="section"
                    name="section"
                    autoComplete="Select Section"
                    className="block w-full rounded-md border-0 p-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300  placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  >
                    <option>A</option>
                    <option>B</option>
                    <option>C</option>
                    <option>D</option>
                  </select>
                </div>
              </div>

              <div className="col-span-6">
                <label
                  htmlFor="about"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Address
                </label>
                <div className="mt-2">
                  <textarea
                    id="address"
                    name="address"
                    rows={5}
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                    defaultValue={""}
                  />
                </div>
              </div>

              <div className="col-span-6">
                <label
                  htmlFor="cover-photo"
                  className="block text-sm font-medium leading-6 text-gray-900"
                >
                  Cover photo
                </label>
                <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 p-3">
                  <div className="text-center">
                    <PhotoIcon
                      aria-hidden="true"
                      className="mx-auto h-12 w-12 text-gray-300"
                    />
                    <div className="mt-4 flex text-sm leading-6 text-gray-600">
                      <label
                        htmlFor="file-upload"
                        className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500"
                      >
                        <span>Upload a file</span>
                        <input
                          id="file-upload"
                          name="file-upload"
                          type="file"
                          className="sr-only"
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs leading-5 text-gray-600">
                      PNG, JPG, GIF up to 10MB
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-span-6">
                {/* <Checkbox
                  checked={enabled}
                  onChange={setEnabled}
                  className="group block size-4 rounded border bg-white transition data-[checked]:bg-blue-500"
                >
                  <svg
                    className="stroke-white opacity-0 transition group-data-[checked]:opacity-100"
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
                </Checkbox> */}
              </div>
            </div>
          

          <div className="mt-6 flex items-center justify-end gap-x-6">
            <button
              type="button"
              className="text-sm font-semibold leading-6 text-gray-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Save
            </button>
          </div>
        </div>
        {/* <fieldset className="space-y-5">
      <legend className="sr-only">Notifications</legend>
      <div className="relative flex items-start">
        <div className="flex h-5 items-center">
          <input
            id="comments"
            aria-describedby="comments-description"
            name="comments"
            type="checkbox"
            className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
        </div>
        <div className="ml-3 text-sm">
          <label htmlFor="comments" className="font-medium text-gray-700">
            Comments
          </label>
          <p id="comments-description" className="text-gray-500">
            Get notified when someones posts a comment on a posting.
          </p>
        </div>
      </div>
      <div className="relative flex items-start">
        <div className="flex h-5 items-center">
          <input
            id="candidates"
            aria-describedby="candidates-description"
            name="candidates"
            type="checkbox"
            className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
        </div>
        <div className="ml-3 text-sm">
          <label htmlFor="candidates" className="font-medium text-gray-700">
            Candidates
          </label>
          <p id="candidates-description" className="text-gray-500">
            Get notified when a candidate applies for a job.
          </p>
        </div>
      </div>
      <div className="relative flex items-start">
        <div className="flex h-5 items-center">
          <input
            id="offers"
            aria-describedby="offers-description"
            name="offers"
            type="checkbox"
            className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
        </div>
        <div className="ml-3 text-sm">
          <label htmlFor="offers" className="font-medium text-gray-700">
            Offers
          </label>
          <p id="offers-description" className="text-gray-500">
            Get notified when a candidate accepts or rejects an offer.
          </p>
        </div>
      </div>
    </fieldset> */}
      </form>
    );
  };

  return (
    <div>
      <TabGroup>
        <TabList className="bg-red-300 h-12 flex justify-between">
          <Tab className="data-[selected]:bg-blue-500 data-[selected]:text-white data-[hover]:underline">
            Description
          </Tab>
          <Tab className="data-[selected]:bg-blue-500 data-[selected]:text-white data-[hover]:underline">
            Specification
          </Tab>
          <Tab className="data-[selected]:bg-blue-500 data-[selected]:text-white data-[hover]:underline">
            Warranty
          </Tab>

          <Tab className="data-[selected]:bg-blue-500 data-[selected]:text-white data-[hover]:underline">
            Reviews
          </Tab>
        </TabList>
        <TabPanels>
          <TabPanel> {renderAddProduct()}</TabPanel>
          <TabPanel> {}</TabPanel>
          <TabPanel>{}</TabPanel>
        </TabPanels>
      </TabGroup>
    </div>
  );
}

export default AdminDashboard;
function setCheckedItems(arg0: (prev: any) => any) {
  throw new Error("Function not implemented.");
}
