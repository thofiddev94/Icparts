"use client";

import Bread from "@/app/components/Breadcrum/Bread";
import { Menu, MenuItem, Transition } from "@headlessui/react";
import { Bars3BottomLeftIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { BellIcon } from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { BorderBeam } from "@/components/magicui/border-beam";


// Utility function for conditional class merging
function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

const SideBarNav = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const userNavigation = [
    { name: "Your Profile", href: "#" },
    { name: "Settings", href: "#" },
    { name: "Sign out", href: "#" },
  ];
   const [isOpen, setIsOpen] = useState(false);
      const [showButton, setshowButton] = useState(false);
  
      useEffect(() => {
          // new WOW.WOW().init();
  
          const handleScroll = () => {
            if (window.scrollY > 200) {
              setshowButton(true);
            } else {
              setshowButton(false);
            }
          };
         
      
          window.addEventListener("scroll", handleScroll);
          return () => window.removeEventListener("scroll", handleScroll);
        }, []);
        const scrollToTop = () => {
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          });
        };

  return (
    <div className="sticky top-0 z-10 flex h-16 flex-shrink-0 bg-white shadow mx-4 rounded-xl">
      
      {/* Sidebar Toggle Button (Mobile) */}
      <button
        type="button"
        className="border-r border-gray-200 px-4 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 md:hidden"
        onClick={() => setSidebarOpen(true)}
      >
        <span className="sr-only">Open sidebar1</span>
        <Bars3BottomLeftIcon className="h-6 w-6" aria-hidden="true" />
      </button>

      {/* Main Navigation Bar */}
      <div className="flex flex-1 justify-between px-4 mx-4">
        {/* Search Bar */}
        <div className="flex flex-1">
          <form className="flex w-full md:ml-0" action="#" method="GET">
            <label htmlFor="search-field" className="sr-only">
              Search
            </label>
            <div className="relative w-full text-gray-400 focus-within:text-gray-600">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center">
                <MagnifyingGlassIcon className="h-5 w-5" aria-hidden="true" />
              </div>
              <input
                id="search-field"
                className="block h-full w-full border-transparent py-2 pl-8 pr-3 text-gray-900 placeholder-gray-500 focus:border-transparent focus:placeholder-gray-400 focus:outline-none focus:ring-0 sm:text-sm"
                placeholder="Search"
                type="search"
                name="search"
              />
            </div>
          </form>
        </div>

        {/* Right Side - Notifications & User Menu */}
        <div className="ml-4 flex items-center md:ml-6">
          {/* Notifications */}
          <button
            type="button"
            className="rounded-full bg-white p-1 text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            <span className="sr-only">View notifications</span>
            <BellIcon className="h-6 w-6" aria-hidden="true" />
          </button>

          {/* User Profile Dropdown */}
          <Menu as="div" className="relative ml-3">
            <div>
              <Menu.Button className="flex max-w-xs items-center rounded-full bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
                <span className="sr-only">Open user menu</span>
                <img
                  className="h-8 w-8 rounded-full"
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                  alt="User profile"
                />
              </Menu.Button>
            </div>
            <Transition
              as={Fragment}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <Menu.Items className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                {userNavigation.map((item) => (
                  <MenuItem key={item.name}>
                    {({ active }) => (
                      <a
                        href={item.href}
                        className={classNames(
                          active ? "bg-gray-100" : "",
                          "block px-4 py-2 text-sm text-gray-700"
                        )}
                      >
                        {item.name}
                      </a>
                    )}
                  </MenuItem>
                ))}
              </Menu.Items>
            </Transition>
          </Menu>
        </div>
      </div>
{showButton && (
  <button
    className="fixed  h-20 w-14 bottom-4 right-4 z-20 bg-blue-500 text-white p-1 rounded-full shadow-lg hover:bg-blue-600 transition-all animate-bounce"
    onClick={scrollToTop}
  >
    ↑
<BorderBeam
  size={40}
  initialOffset={15}
  className="from-indigo-400 via-purple-500 to-pink-500"
/>
  </button>
)}


    </div>
  );
};

export default SideBarNav;
