"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Button,
  Dialog,
  Disclosure,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import {
  Bars3BottomLeftIcon,
  XMarkIcon,
  ChevronDownIcon,
  HomeIcon,
  UsersIcon,
  ChartBarIcon,
  InboxIcon,
} from "@heroicons/react/24/outline";

type SublistItem = {
  sublistid: number;
  sublist: string;
};

type MenuItemType = {
  id: number;
  list: string;
  sublistMenu?: SublistItem[];
};

interface SidemenuProps {
  sideMenu: MenuItemType[];
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  isMinimized: boolean;
  setIsMinimized: (value: boolean) => void;
}

const navigation = [
  {
    name: "Sarees",
    href: "/admin-dashboard",
    icon: HomeIcon,
    current: true,
       children: [
      { name: "All Sarees", href: "/admin-dashboard/Purchases/PurchaseList" },
      { name: "Silk Sarees", href: "/admin-dashboard/Purchases/PurchaseOrders" },
      { name: "Banarasi Silk", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Cotton Sarees", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Georgette Sarees", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Chiffon Sarees", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Heavy Work Sarees", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Net Sarees", href: "/admin-dashboard/Purchases/Returns" },
    ],
  },
    {
    name: "Kurtis",
    href: "/admin-dashboard",
    icon: HomeIcon,
    current: true,
       children: [
      { name: "All Kurtis", href: "/admin-dashboard/Purchases/PurchaseList" },
      { name: "Anarkali Kurtis", href: "/admin-dashboard/Purchases/PurchaseOrders" },
      { name: "Rayon Kurtis", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Cotton Kurtis", href: "/admin-dashboard/Purchases/Returns" },
   
    ],
  },
   {
    name: "Kurta Sets",
    href: "/admin-dashboard",
    icon: HomeIcon,
    current: true,
       children: [
      { name: "All Kurta Sets", href: "/admin-dashboard/Purchases/PurchaseList" },
      { name: "Kurta Palazzo Sets", href: "/admin-dashboard/Purchases/PurchaseOrders" },
      { name: "Rayon Kurta Sets", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Kurta Pant Sets", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Cotton Kurta Sets", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Sharara Sets", href: "/admin-dashboard/Purchases/Returns" },
   
    ],
  },
  {
    name: "Dupatta Sets",
    href: "/admin-dashboard",
    icon: HomeIcon,
    current: true,
       children: [
      { name: "All Dupatta Sets", href: "/admin-dashboard/Purchases/PurchaseList" },
      { name: "Cotton Sets", href: "/admin-dashboard/Purchases/PurchaseOrders" },
      { name: "Rayon Sets", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Printed Sets", href: "/admin-dashboard/Purchases/Returns" },
 
   
    ],
  },
   {
    name: "Dress Material",
    href: "/admin-dashboard",
    icon: HomeIcon,
    current: true,
       children: [
      { name: "All Dress Material", href: "/admin-dashboard/Purchases/PurchaseList" },
      { name: "Cotton Suits", href: "/admin-dashboard/Purchases/PurchaseOrders" },
      { name: "Embroidered Suits", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Crepe Suits", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Silk Suits", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Patiala Suits", href: "/admin-dashboard/Purchases/Returns" },
 
   
    ],
  },
  {
    name: "Lehengas",
    href: "/admin-dashboard",
    icon: HomeIcon,
    current: true,
       children: [
      { name: "All Lehengas", href: "/admin-dashboard/Purchases/PurchaseList" },
      { name: "Bridal Lehenga", href: "/admin-dashboard/Purchases/PurchaseOrders" },
      { name: "Lehenga Cholis", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Net Lehenga", href: "/admin-dashboard/Purchases/Returns" },

 
   
    ],
  },
    {
    name: "Islamic Fashion",
    href: "/admin-dashboard",
    icon: HomeIcon,
    current: true,
       children: [
      { name: "All Lehengas", href: "/admin-dashboard/Purchases/PurchaseList" },
      { name: "Bridal Lehenga", href: "/admin-dashboard/Purchases/PurchaseOrders" },
      { name: "Lehenga Cholis", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Net Lehenga", href: "/admin-dashboard/Purchases/Returns" },

 
   
    ],
  },
    {
    name: "Blouses",
    href: "/admin-dashboard",
    icon: HomeIcon,
    current: true,
       children: [
      { name: "All Lehengas", href: "/admin-dashboard/Purchases/PurchaseList" },
      { name: "Bridal Lehenga", href: "/admin-dashboard/Purchases/PurchaseOrders" },
      { name: "Lehenga Cholis", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Net Lehenga", href: "/admin-dashboard/Purchases/Returns" },

 
   
    ],
  },
    {
    name: "Gowns",
    href: "/admin-dashboard",
    icon: HomeIcon,
    current: true,
       children: [
      { name: "All Lehengas", href: "/admin-dashboard/Purchases/PurchaseList" },
      { name: "Bridal Lehenga", href: "/admin-dashboard/Purchases/PurchaseOrders" },
      { name: "Lehenga Cholis", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Net Lehenga", href: "/admin-dashboard/Purchases/Returns" },

 
   
    ],
  },
    {
    name: "Lehengas",
    href: "/admin-dashboard",
    icon: HomeIcon,
    current: true,
       children: [
      { name: "All Lehengas", href: "/admin-dashboard/Purchases/PurchaseList" },
      { name: "Bridal Lehenga", href: "/admin-dashboard/Purchases/PurchaseOrders" },
      { name: "Lehenga Cholis", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Net Lehenga", href: "/admin-dashboard/Purchases/Returns" },

 
   
    ],
  },
    {
    name: "Lehengas",
    href: "/admin-dashboard",
    icon: HomeIcon,
    current: true,
       children: [
      { name: "All Lehengas", href: "/admin-dashboard/Purchases/PurchaseList" },
      { name: "Bridal Lehenga", href: "/admin-dashboard/Purchases/PurchaseOrders" },
      { name: "Lehenga Cholis", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Net Lehenga", href: "/admin-dashboard/Purchases/Returns" },

 
   
    ],
  },
    {
    name: "Lehengas",
    href: "/admin-dashboard",
    icon: HomeIcon,
    current: true,
       children: [
      { name: "All Lehengas", href: "/admin-dashboard/Purchases/PurchaseList" },
      { name: "Bridal Lehenga", href: "/admin-dashboard/Purchases/PurchaseOrders" },
      { name: "Lehenga Cholis", href: "/admin-dashboard/Purchases/Returns" },
      { name: "Net Lehenga", href: "/admin-dashboard/Purchases/Returns" },

 
   
    ],
  },
  {
    name: "Product",
    href: "/admin-dashboard/Product",
    icon: UsersIcon,
    current: true,
  },
  {
    name: "Order",
    icon: ChartBarIcon,
    current: true,
    children: [
      { name: "List", href: "/admin-dashboard/Orders/List" },
      { name: "Details", href: "/admin-dashboard/Orders/Details" },
      { name: "Cart", href: "/admin-dashboard/Orders/Cart" },
      { name: "Check Out", href: "/admin-dashboard/Orders/CheckOut" },
    ],
  },
  {
    name: "Purchase",
    icon: ChartBarIcon,
    current: true,
    children: [
      { name: "List", href: "/admin-dashboard/Purchases/PurchaseList" },
      { name: "Orders", href: "/admin-dashboard/Purchases/PurchaseOrders" },
      { name: "Returns", href: "/admin-dashboard/Purchases/Returns" },
    ],
  },
  {
    name: "Inventory",
    icon: ChartBarIcon,
    current: true,
    children: [
      { name: "Warehouse", href: "/admin-dashboard/Inventory/Warehouse" },
      { name: "Received Orders", href: "/admin-dashboard/Inventory/ReceivedOrders" },
    ],
  },
  {
    name: "Category",
    icon: ChartBarIcon,
    current: true,
    children: [
      { name: "List", href: "/admin-dashboard/Category/CategoryList" },
      { name: "Edit", href: "/admin-dashboard/Category/CategoryEdit" },
      { name: "Create", href: "/admin-dashboard/Category/CategoryCreate" },
    ],
  },
  {
    name: "Invoice",
    icon: InboxIcon,
    current: false,
    children: [
      { name: "Invoice List", href: "/admin-dashboard/Invoice/InvoiceList" },
      { name: "Invoice Edit", href: "/admin-dashboard/Invoice/InvoiceEdit" },
      { name: "Invoice Create", href: "/admin-dashboard/Invoice/InvoiceCreate" },
    ],
  },
  {
    name: "Reports",
    icon: ChartBarIcon,
    current: true,
    children: [
      { name: "Student Reports", href: "/admin-dashboard" },
      { name: "Finance Reports", href: "/admin-dashboard" },
      { name: "Attendance Reports", href: "/admin-dashboard" },
    ],
  },
];

export default function Sidemenu({
  sideMenu,
  isSidebarOpen,
  toggleSidebar,
  isMinimized,
  setIsMinimized,
}: SidemenuProps) {
  const [openDropdowns, setOpenDropdowns] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false); // For mobile sidebar
  const router = useRouter();
  
  const toggleDropdown = (name: string) => {
    setOpenDropdowns((prev) => (prev === name ? null : name));
  };

  return (
    <>
      {/* Mobile Top Navbar */}
      <div className="sticky top-0 z-50 bg-white shadow md:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <img
            className="h-8 w-auto"
            src="https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=500"
            alt="Logo"
          />
          <button
            onClick={() => setSidebarOpen(true)}
            className="inline-flex items-center justify-center rounded-md bg-indigo-600 p-2 text-white hover:bg-indigo-700 focus:outline-none"
          >
            <Bars3BottomLeftIcon className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <Transition show={sidebarOpen} as={Fragment}>
        <Dialog as="div" className="relative z-40 md:hidden" onClose={setSidebarOpen}>
          <TransitionChild
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-gray-600 bg-opacity-75" />
          </TransitionChild>

          <div className="fixed inset-0 z-40 flex">
            <TransitionChild
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel className="relative flex w-full max-w-xs flex-col bg-white pt-5 pb-4 shadow-xl">
                <div className="absolute top-0 right-0 -mr-12 pt-2">
                  <button
                    className="ml-1 flex h-10 w-10 items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                    onClick={() => setSidebarOpen(false)}
                  >
                    <XMarkIcon className="h-6 w-6 text-gray-600" />
                    <span className="sr-only">Close sidebar</span>
                  </button>
                </div>
                <div className="flex items-center px-4 mb-4">
                  <img
                    className="h-8 w-auto"
                    src="https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=300"
                    alt="Your Company"
                  />
                </div>
                <nav className="flex-1 px-2 space-y-1">
                  {navigation.map((item) => (
                    <div key={item.name}>
                      {item.children ? (
                        <>
                          <button
                            onClick={() => toggleDropdown(item.name)}
                            className="flex w-full items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 hover:bg-indigo-100 hover:text-indigo-800 transition rounded-lg"
                          >
                            <div className="flex items-center">
                              <item.icon className="mr-3 h-5 w-5 text-indigo-400" />
                              {item.name}
                            </div>
                            <ChevronDownIcon
                              className={`h-4 w-4 text-gray-500 transition-transform ${
                                openDropdowns === item.name ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          {openDropdowns === item.name && (
                            <div className="ml-8 space-y-1 mt-1">
                              {item.children.map((child) => (
                                <a
                                  key={child.name}
                                  href={child.href}
                                  className="block px-3 py-1.5 text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 transition rounded-lg"
                                >
                                  {child.name}
                                </a>
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <a
                          href={item.href}
                          className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:bg-indigo-100 hover:text-indigo-800 transition rounded-lg"
                        >
                          <item.icon className="mr-3 h-5 w-5 text-indigo-400" />
                          {item.name}
                        </a>
                      )}
                    </div>
                  ))}
                </nav>
              </Dialog.Panel>
            </TransitionChild>
            <div className="w-14 flex-shrink-0" aria-hidden="true" />
          </div>
        </Dialog>
      </Transition>

      {/* Static Sidebar for Desktop */}
    
<div className={`hidden md:fixed md:inset-y-0 md:flex ${isMinimized ? "md:w-20" : "md:w-64"} md:flex-col transition-all duration-300`}>
  <div className="flex flex-grow flex-col bg-gray-50 border-r border-gray-200 shadow-sm rounded-r-2xl">
    
    {/* Logo */}
    <div className="flex items-center justify-center bg-indigo-100 p-6 shadow-inner rounded-2xl m-4">
      <img
        className="h-8 w-auto"
        src="https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=300"
        alt="Company Logo"
      />


    </div>
  <div className="p-4 border-t border-gray-200">
 
      <button
        onClick={() => setIsMinimized(!isMinimized)}
        className="w-full flex  items-center justify-around py-2 px-3 text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
      >   
        {isMinimized ? (
          <span>➕</span> // You can use an icon instead of text if needed
        ) : (
          <span className="flex w-full justify-between"><div>Menu</div> <div>➖</div>  </span>
        )}
      </button>
    </div>

    {/* Navigation */}
    <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
      {navigation.map((item) =>
        item.children ? (
          <Disclosure key={item.name} as="div" className="space-y-1">
            {({ open }) => (
              <>
                <Disclosure.Button className="flex w-full items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 hover:bg-indigo-100 hover:text-indigo-800 transition rounded-lg">
                  <div className="flex items-center">
                    <item.icon className="h-5 w-5 text-indigo-400" />
                    {!isMinimized && <span className="ml-3">{item.name}</span>}
                  </div>
                  {!isMinimized && (
                    <ChevronDownIcon
                      className={`h-4 w-4 text-gray-500 transition-transform ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </Disclosure.Button>
                {!isMinimized && (
                  <Disclosure.Panel className="ml-8 space-y-1">
                    {item.children.map((child) => (
                      <a
                        key={child.name}
                        href={child.href}
                        className="block px-3 py-1.5 text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 transition rounded-lg"
                      >
                        {child.name}
                      </a>
                    ))}
                  </Disclosure.Panel>
                )}
              </>
            )}
          </Disclosure>
        ) : (
          <a
            key={item.name}
            href={item.href}
            className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:bg-indigo-100 hover:text-indigo-800 transition rounded-lg"
          >
            <item.icon className="h-5 w-5 text-indigo-400" />
            {!isMinimized && <span className="ml-3">{item.name}</span>}
          </a>
        )
      )}
    </nav>

    {/* Minimize/Maximize Button */}
  
  </div>
</div>

    </>
  );
}
