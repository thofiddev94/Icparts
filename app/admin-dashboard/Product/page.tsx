"use client";
import {
  TabGroup,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
} from "@headlessui/react";
import { PhotoIcon } from "@heroicons/react/16/solid";
import { useState } from "react";
import AddProductStepper from "@/app/components/Stepper/AddProductStepper";
import AddProductCategory from "../../components/Stepper/AddProductCategory";
import AddProductSubCategory from "../../components/Stepper/AddProductSubCategory";
import AddProductPreview from "../../components/Stepper/AddProductPreview";
import AddProductComplete from "../../components/Stepper/AddProductComplete";
import ViewProduct from "../ViewProduct";
import EditProduct from "./EditProduct";
import DeleteProduct from "./DeleteProduct";

function AdminDashboard() {
  const steps = ["Add Product", "Add Category", "Sub Category", "Preview", "Completed"];
  const stepComponents = [AddProductStepper, AddProductCategory, AddProductSubCategory, AddProductPreview, AddProductComplete];

  const renderAddProductPhoto = () => (
    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {[...Array(3)].map((_, index) => (
        <div key={index} className="col-span-1">
          <label className="block text-sm font-medium leading-6 text-gray-900">
            Cover photo
          </label>
          <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 p-3">
            <div className="text-center">
              <PhotoIcon aria-hidden="true" className="mx-auto h-12 w-12 text-gray-300" />
              <div className="mt-4 flex text-sm leading-6 text-gray-600">
                <label htmlFor={`file-upload-${index}`} className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 hover:text-indigo-500">
                  <span>Upload a file</span>
                  <input id={`file-upload-${index}`} name="file-upload" type="file" className="sr-only" />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs leading-5 text-gray-600">PNG, JPG, GIF up to 10MB</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderAddProduct = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const ActiveStepComponent = stepComponents[currentStep];

    return (
      <div className="w-full px-2 sm:px-4 md:px-6 lg:px-10 py-6">
        <div className="bg-bl p-6 rounded-xl shadow-lg border border-indigo-100">
          <ol className="flex flex-wrap sm:flex-nowrap items-center justify-between text-xs sm:text-sm font-medium text-gray-700">
            {steps.map((step, index) => (
              <li key={index} className="relative flex-1 flex flex-col items-center text-center">
                <div
                  className={`w-10 h-10 flex items-center justify-center rounded-full border-2 transition duration-300
                    ${index < currentStep ? "bg-blue-600 text-white border-blue-600 z-10" :
                    index === currentStep ? "bg-blue-500 text-white border-blue-600 z-20" :
                      "bg-gray-100 text-gray-500 border-gray-300 z-10"}`}
                >
                  {index + 1}
                </div>
                <span className="mt-2">{step}</span>

                {index < steps.length - 1 && (
                  <span className="absolute top-5 right-[-50%] w-full h-0.5 bg-gray-200 z-0">
                    <span className={`absolute left-0 top-0 h-full transition-all duration-300 ${index < currentStep ? "w-full bg-blue-600" : "w-0"}`}></span>
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <ActiveStepComponent />
        </div>

        <div className="mt-6 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 sm:gap-0">
          <button
            onClick={() => setCurrentStep((prev) => Math.max(prev - 1, 0))}
            className={`px-5 py-2.5 text-sm font-medium rounded-lg transition
              ${currentStep === 0 ? "bg-gray-300 text-white cursor-not-allowed" : "bg-gray-500 text-white hover:bg-gray-600"}`}
            disabled={currentStep === 0}
          >
            ← Previous
          </button>

          <button
            onClick={() => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1))}
            className={`px-5 py-2.5 text-sm font-medium rounded-lg transition
              ${currentStep === steps.length - 1 ? "bg-blue-300 text-white cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"}`}
            disabled={currentStep === steps.length - 1}
          >
            Next →
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="font-sans">
      <TabGroup className="">
        <TabList className="bg-white p-2.5 shadow-md h-auto flex flex-wrap sm:flex-nowrap sm:justify-around items-center rounded-xl mb-3 overflow-x-auto scrollbar-hide">
          {["Add Product", "View Product", "Edit Product", "Delete Product"].map((label, index) => (
            <Tab
              key={index}
              className="px-6 py-2 m-1 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 ease-in-out
                data-[selected]:bg-indigo-600 data-[selected]:text-white data-[hover]:bg-indigo-500 data-[hover]:text-white text-indigo-700"
            >
              {label}
            </Tab>
          ))}
        </TabList>

        <TabPanels className="w-full bg-white rounded-xl shadow-xl p-6 border border-indigo-100">
          <TabPanel>
            
            {renderAddProduct()}</TabPanel>
          <TabPanel><ViewProduct /></TabPanel>
          <TabPanel><EditProduct /></TabPanel>
          <TabPanel><DeleteProduct /></TabPanel>
        </TabPanels>
      </TabGroup>
    </div>
  );
}

export default AdminDashboard;
