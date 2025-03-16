
"use client"
import Link from "next/link";
import Image from "next/image";
// import WOW from "wowjs";

import { useState ,useEffect, Fragment} from "react";
import { Bell , Phone, ShoppingCart, Search ,Heart} from 'lucide-react';
import { Menu, MenuButton, MenuItem, MenuItems, Popover, PopoverButton, PopoverPanel, Transition } from "@headlessui/react";
import Avatar from "./shared/Avatar/Avatar";
import { avatarImgs } from "../data/FakeData";
import SwitchDarkMode2 from "./shared/SwitchDarkMode/SwitchDarkMode2";
const Navbar = () => {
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
        <div>
           {/* <div className="sticky top-0 h-10 p-4 flex flex-col justify-evenly w-full border-b border-default-200 bg-white dark:bg-default-50 lg:ps-64"> */}
           <div className="h-55 p-4 flex flex-col justify-evenly w-full border-b border-default-200 bg-white dark:bg-default-50 gap-2 drop-shadow-xl">
    <div className="h-8 flex items-center justify-between w-full text-sm font-medium  text-gray-700">
        <div className="flex gap-2 pl-3 ">
            <Phone size={20}/>
            9492628094
            <div className="border-r border-gray-300 h-auto mx-3"></div>
            <div>
            Customer Support
        </div>
        
       

        </div>
        <div className="flex">
        <div>
            My order
        </div>
        
        <div className="border-r border-gray-300 h-auto mx-3"></div>

        <div>
            Track My order
        </div>
        <div className="border-r border-gray-300 h-auto mx-3"></div>

        <div>

           My Account
        </div>
        </div>
    </div>
    <hr></hr>

    <div className="h-20 grid grid-cols-5 gap-4 w-full ">
        {/* <div className="bg-red-50 lg:flex ">
            <button type="button" className="text-default-500 hover:text-default-600" data-hs-overlay="#application-sidebar" aria-controls="application-sidebar" aria-label="Toggle navigation">
                <i data-lucide="align-justify" className="w-6 h-6">hello</i>
            </button>
        </div> */}

      
        <div className="col-span-1 ">
            <Link href="admin-dashboard.html">
                <img src="assets/images/logo-dark.png" alt="logo" className="h-10 w-full flex dark:hidden"/>
                <img src="assets/images/logo-light.png" alt="logo" className="h-10 w-full hidden dark:flex"/>
            </Link>
        </div>
        <div className="col-start-2 col-span-4 flex justify-around">
        <div className="flex items-center gap-4">
            <label htmlFor="icon" className="sr-only">Search</label>
            <div className="relative lg:flex hidden">
                <input type="search" className="ps-12 pe-4 py-2.5 block w-80 text-default-600 border-2 border-solid outline-blue-500 rounded-full text-sm " placeholder="Search for items..."/>
                <span className="absolute start-4 top-2.5">
                    <Search/>
                </span>
            </div>
        </div>

        <div className="flex items-center gap-4 ms-auto">
            <div className="lg:flex hidden">
                <div className="hs-dropdown relative inline-flex [placement:bottom-right]">
                    <button id="hs-dropdown-with-header" type="button" className="hs-dropdown-toggle inline-flex flex-shrink-0 justify-center items-center gap-2 h-10 w-10 rounded-full font-medium text-default-700 align-middle bg-default-100 hover:text-primary transition-all text-xs">
                        <Heart/>
                    </button>

                    <div className="hs-dropdown-menu mt-2 transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-[12rem] shadow-md rounded-lg border border-default-200 bg-white dark:bg-default-50 p-2">
                        <a className="flex items-center gap-x-3.5 py-2 px-3 text-sm rounded transition-all hover:bg-default-100" href="javascript:void(0)">
                            <img src="assets/images/flags/germany.jpg" alt="user-image" className="h-4"/>
                            <span className="align-middle">German</span>
                        </a>
                        <a className="flex items-center gap-x-3.5 py-2 px-3 text-sm rounded transition-all hover:bg-default-100" href="javascript:void(0)">
                            <img src="assets/images/flags/italy.jpg" alt="user-image" className="h-4"/>
                            <span className="align-middle">Italian</span>
                        </a>
                        <a className="flex items-center gap-x-3.5 py-2 px-3 text-sm rounded transition-all hover:bg-default-100" href="javascript:void(0)">
                            <img src="assets/images/flags/spain.jpg" alt="user-image" className="h-4"/>
                            <span className="align-middle">Spanish</span>
                        </a>
                        <a className="flex items-center gap-x-3.5 py-2 px-3 text-sm rounded transition-all hover:bg-default-100" href="javascript:void(0)">
                            <img src="assets/images/flags/russia.jpg" alt="user-image" className="h-4"/>
                            <span className="align-middle">Russian</span>
                        </a>
                    </div>
                </div>
            </div>

            <div className="lg:flex hidden">
                <button data-toggle="fullscreen" className="inline-flex flex-shrink-0 justify-center items-center gap-2 h-10 w-10 rounded-full font-medium text-default-700 align-middle bg-default-100 hover:text-primary transition-all text-xs">
                    <i data-lucide="maximize" className="w-6 h-6"></i>
                </button>
            </div>

            <div className="md:flex hidden">
                <a href="admin-settings.html" className="inline-flex flex-shrink-0 justify-center items-center gap-2 h-10 w-10 rounded-full font-medium text-default-700 align-middle bg-default-100 hover:text-primary transition-all text-xs">
                <Heart/>
                </a>
            </div>

            <div className="md:flex hidden">
                <div className="hs-dropdown relative inline-flex items-center [placement:bottom-right]">
                    <button id="hs-dropdown-with-header" type="button" className="inline-flex flex-shrink-0 justify-center items-center h-10 w-10 rounded-full font-medium text-default-700 align-middle bg-default-100 hover:text-primary transition-all text-xs">
                    
                     <ShoppingCart/>
                     <span className="absolute top-0 end-1 h-4 w-4 bg-yellow-500 rounded-full animate-ping">2</span>

                    
                        {/* <span className="absolute top-14 end-1 h-4 w-4 bg-yellow-500 text-xs font-medium text-white rounded-full ">2</span> */}
                    </button>

                    <div className="hs-dropdown-menu mt-2 transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-[20rem] shadow-md rounded-lg border border-default-200 bg-white dark:bg-default-50">
                        <div className="px-4 py-2 flex items-center justify-between">
                            <h6 className="text-sm font-medium"> Notification</h6>
                            <a href="javascript: void(0);" className="text-default-500">
                                <small>Clear All</small>
                            </a>
                        </div>

                        <div className="p-4 h-80 border-y border-dashed border-default-200" data-simplebar>
                            <h5 className="text-xs text-default-700 mb-2">Today</h5>

                            <a href="javascript:void(0);" className="flex items-center mb-4">
                                <img src="assets/images/avatars/avatar1.png" className="rounded-full h-10 w-10"/>
                                <div className="flex-grow truncate ms-2">
                                    <div className="flex items-center justify-between">
                                        <h5 className="text-sm font-medium text-default-800">Datacorp </h5>
                                        <small className="inline-flex text-xs text-default-500">1 min ago</small>
                                    </div>
                                    <small className="text-default-400">Caleb Flakelar commented on Admin</small>
                                </div>
                            </a>

                            <a href="javascript:void(0);" className="flex items-center mb-4">
                                <div className="flex-shrink-0">
                                    <img src="assets/images/avatars/avatar2.png" className="rounded-full h-10 w-10"/>
                                </div>
                                <div className="flex-grow truncate ms-2">
                                    <div className="flex items-center justify-between">
                                        <h5 className="text-sm font-medium text-default-800">Admin </h5>
                                        <small className="inline-flex text-xs text-default-500">1 hr ago</small>
                                    </div>
                                    <small className="text-default-400">New user registered</small>
                                </div>
                            </a>

                            <a href="javascript:void(0);" className="flex items-center mb-4">
                                <div className="flex-shrink-0">
                                    <img src="assets/images/avatars/avatar3.png" className="rounded-full h-10 w-10"/>
                                </div>
                                <div className="flex-grow truncate ms-2">
                                    <div className="flex items-center justify-between">
                                        <h5 className="text-sm font-medium text-default-800">Cristina Pride </h5>
                                        <small className="inline-flex text-xs text-default-500">1 day ago</small>
                                    </div>
                                    <small className="text-default-400">Hi, How are you? What about our next meeting</small>
                                </div>
                            </a>

                            <h5 className="text-xs text-default-700 mb-2">Yesterday</h5>

                            <a href="javascript:void(0);" className="flex items-center mb-4">
                                <div className="flex-shrink-0">
                                    <img src="assets/images/avatars/avatar4.png" className="rounded-full h-10 w-10"/>
                                </div>
                                <div className="flex-grow truncate ms-2">
                                    <h5 className="text-sm font-semibold mb-1">Datacorp</h5>
                                    <small className="text-default-400">Caleb Flakelar commented on Admin</small>
                                </div>
                            </a>

                            <a href="javascript:void(0);" className="flex">
                                <div className="flex-shrink-0">
                                    <img src="assets/images/avatars/avatar5.png" className="rounded-full h-10 w-10"/>
                                </div>
                                <div className="flex-grow truncate ms-2">
                                    <h5 className="text-sm font-semibold mb-1">Karen Robinson</h5>
                                    <small className="text-default-400">Wow ! this admin looks good and awesome design</small>
                                </div>
                            </a>
                        </div>

                        <a href="javascript:void(0);" className="px-4 py-2 block text-center text-primary font-medium text-sm">
                            View All
                        </a>
                    </div>
                </div>
            </div>

            {/* <div className="flex">
                <div className="hs-dropdown relative inline-flex ">
                    <button id="hs-dropdown-with-header" onClick={() => setIsOpen(!isOpen)} type="button" className="hs-dropdown-toggle inline-flex flex-shrink-0 justify-center items-center gap-2 rounded-full font-medium text-default-700 align-middle transition-all text-xs">
                        <img className="inline-block h-10 w-10 rounded-full" src="assets/images/avatars/avatar1.png"/>
                        <div className="lg:block text-start hidden">
                            <p className="text-sm font-medium text-default-700">Kaiya Botosh</p>
                            <p className="text-xs text-default-500 mt-1">Admin</p>
                        </div>
                    </button>
                    {isOpen && (
                    <div className="absolute right-0 top-3 mt-2 w-48 bg-white shadow-md rounded-lg opacity-100 transition duration-[1s,15s] ease-in-out">
                        <a className="flex items-center gap-x-3.5 py-2 px-3 rounded-md text-sm text-default-800 transition-all hover:bg-default-100" href="admin-settings.html">
                            <i className="w-4 h-4" data-lucide="user"></i>
                            My Profile
                        </a>
                        <a className="flex items-center gap-x-3.5 py-2 px-3 rounded-md text-sm text-default-800 transition-all hover:bg-default-100" href="home.html" target="_blank">
                            <i className="w-4 h-4" data-lucide="newspaper"></i>
                            Landing
                        </a>
                        <a className="flex items-center gap-x-3.5 py-2 px-3 rounded-md text-sm text-default-800 transition-all hover:bg-default-100" href="admin-settings.html">
                            <i className="w-4 h-4" data-lucide="settings"></i>
                            Setting
                        </a>
                        
                        <hr className="my-2 border-default-200 -mx-2"/>

                        <a className="flex items-center gap-x-3.5 py-2 px-3 rounded-md text-sm text-red-400 hover:bg-red-400/10" href="javascript:void(0)">
                            <i className="w-4 h-4" data-lucide="log-out"></i>
                            Log out
                        </a>
                    </div>
                    )}
                </div>
            </div> */}
             <Popover className="relative">
        {({ open, close }) => (
          <>
            <Popover.Button
              className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none flex items-center justify-center`}
            >
              <svg
                className=" w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M20.5899 22C20.5899 18.13 16.7399 15 11.9999 15C7.25991 15 3.40991 18.13 3.40991 22"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Popover.Button>
            <Transition
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="opacity-0 translate-y-1"
              enterTo="opacity-100 translate-y-0"
              leave="transition ease-in duration-150"
              leaveFrom="opacity-100 translate-y-0"
              leaveTo="opacity-0 translate-y-1"
            >
              <Popover.Panel className="absolute z-10 w-screen max-w-[260px] px-4 mt-3.5 -right-10 sm:right-0 sm:px-0">
                <div className="overflow-hidden rounded-3xl shadow-lg ring-1 ring-black ring-opacity-5">
                  <div className="relative grid grid-cols-1 gap-6 bg-white dark:bg-neutral-800 py-7 px-6">
                    <div className="flex items-center space-x-3">
                      <Avatar imgUrl={avatarImgs[7]} sizeClass="w-12 h-12" />

                      <div className="flex-grow">
                        <h4 className="font-semibold">Eden Smith</h4>
                        <p className="text-xs mt-0.5">Los Angeles, CA</p>
                      </div>
                    </div>

                    <div className="w-full border-b border-neutral-200 dark:border-neutral-700" />

                    {/* ------------------ 1 --------------------- */}
                    <Link
                      href={"/account"}
                      className="flex items-center p-2 -m-3 transition duration-150 ease-in-out rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 focus:outline-none focus-visible:ring focus-visible:ring-orange-500 focus-visible:ring-opacity-50"
                      onClick={() => close()}
                    >
                      <div className="flex items-center justify-center flex-shrink-0 text-neutral-500 dark:text-neutral-300">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M12.1601 10.87C12.0601 10.86 11.9401 10.86 11.8301 10.87C9.45006 10.79 7.56006 8.84 7.56006 6.44C7.56006 3.99 9.54006 2 12.0001 2C14.4501 2 16.4401 3.99 16.4401 6.44C16.4301 8.84 14.5401 10.79 12.1601 10.87Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M7.15997 14.56C4.73997 16.18 4.73997 18.82 7.15997 20.43C9.90997 22.27 14.42 22.27 17.17 20.43C19.59 18.81 19.59 16.17 17.17 14.56C14.43 12.73 9.91997 12.73 7.15997 14.56Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium ">{"My Account"}</p>
                      </div>
                    </Link>

                    {/* ------------------ 2 --------------------- */}
                    <Link
                      href={"/checkout"}
                      className="flex items-center p-2 -m-3 transition duration-150 ease-in-out rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 focus:outline-none focus-visible:ring focus-visible:ring-orange-500 focus-visible:ring-opacity-50"
                      onClick={() => close()}
                    >
                      <div className="flex items-center justify-center flex-shrink-0 text-neutral-500 dark:text-neutral-300">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M8 12.2H15"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeMiterlimit="10"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M8 16.2H12.38"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeMiterlimit="10"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M10 6H14C16 6 16 5 16 4C16 2 15 2 14 2H10C9 2 8 2 8 4C8 6 9 6 10 6Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeMiterlimit="10"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M16 4.02002C19.33 4.20002 21 5.43002 21 10V16C21 20 20 22 15 22H9C4 22 3 20 3 16V10C3 5.44002 4.67 4.20002 8 4.02002"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeMiterlimit="10"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium ">{"My Order"}</p>
                      </div>
                    </Link>

                    {/* ------------------ 2 --------------------- */}
                    <Link
                      href={"/account-savelists"}
                      className="flex items-center p-2 -m-3 transition duration-150 ease-in-out rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 focus:outline-none focus-visible:ring focus-visible:ring-orange-500 focus-visible:ring-opacity-50"
                      onClick={() => close()}
                    >
                      <div className="flex items-center justify-center flex-shrink-0 text-neutral-500 dark:text-neutral-300">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M12.62 20.81C12.28 20.93 11.72 20.93 11.38 20.81C8.48 19.82 2 15.69 2 8.68998C2 5.59998 4.49 3.09998 7.56 3.09998C9.38 3.09998 10.99 3.97998 12 5.33998C13.01 3.97998 14.63 3.09998 16.44 3.09998C19.51 3.09998 22 5.59998 22 8.68998C22 15.69 15.52 19.82 12.62 20.81Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium ">{"Wishlist"}</p>
                      </div>
                    </Link>

                    <div className="w-full border-b border-neutral-200 dark:border-neutral-700" />

                    {/* ------------------ 2 --------------------- */}
                    <div className="flex items-center justify-between p-2 -m-3 transition duration-150 ease-in-out rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 focus:outline-none focus-visible:ring focus-visible:ring-orange-500 focus-visible:ring-opacity-50">
                      <div className="flex items-center">
                        <div className="flex items-center justify-center flex-shrink-0 text-neutral-500 dark:text-neutral-300">
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M12.0001 7.88989L10.9301 9.74989C10.6901 10.1599 10.8901 10.4999 11.3601 10.4999H12.6301C13.1101 10.4999 13.3001 10.8399 13.0601 11.2499L12.0001 13.1099"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M8.30011 18.0399V16.8799C6.00011 15.4899 4.11011 12.7799 4.11011 9.89993C4.11011 4.94993 8.66011 1.06993 13.8001 2.18993C16.0601 2.68993 18.0401 4.18993 19.0701 6.25993C21.1601 10.4599 18.9601 14.9199 15.7301 16.8699V18.0299C15.7301 18.3199 15.8401 18.9899 14.7701 18.9899H9.26011C8.16011 18.9999 8.30011 18.5699 8.30011 18.0399Z"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M8.5 22C10.79 21.35 13.21 21.35 15.5 22"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-medium ">{"Dark theme"}</p>
                        </div>
                      </div>
                      <SwitchDarkMode2 />
                    </div>

                    {/* ------------------ 2 --------------------- */}
                    <Link
                      href={"/"}
                      className="flex items-center p-2 -m-3 transition duration-150 ease-in-out rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 focus:outline-none focus-visible:ring focus-visible:ring-orange-500 focus-visible:ring-opacity-50"
                      onClick={() => close()}
                    >
                      <div className="flex items-center justify-center flex-shrink-0 text-neutral-500 dark:text-neutral-300">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M11.97 22C17.4928 22 21.97 17.5228 21.97 12C21.97 6.47715 17.4928 2 11.97 2C6.44715 2 1.97 6.47715 1.97 12C1.97 17.5228 6.44715 22 11.97 22Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M12 16.5C14.4853 16.5 16.5 14.4853 16.5 12C16.5 9.51472 14.4853 7.5 12 7.5C9.51472 7.5 7.5 9.51472 7.5 12C7.5 14.4853 9.51472 16.5 12 16.5Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M4.89999 4.92993L8.43999 8.45993"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M4.89999 19.07L8.43999 15.54"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M19.05 19.07L15.51 15.54"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M19.05 4.92993L15.51 8.45993"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium ">{"Help"}</p>
                      </div>
                    </Link>

                    {/* ------------------ 2 --------------------- */}
                    <Link
                      href={"/#"}
                      className="flex items-center p-2 -m-3 transition duration-150 ease-in-out rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 focus:outline-none focus-visible:ring focus-visible:ring-orange-500 focus-visible:ring-opacity-50"
                      onClick={() => close()}
                    >
                      <div className="flex items-center justify-center flex-shrink-0 text-neutral-500 dark:text-neutral-300">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M8.90002 7.55999C9.21002 3.95999 11.06 2.48999 15.11 2.48999H15.24C19.71 2.48999 21.5 4.27999 21.5 8.74999V15.27C21.5 19.74 19.71 21.53 15.24 21.53H15.11C11.09 21.53 9.24002 20.08 8.91002 16.54"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M15 12H3.62"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M5.85 8.6499L2.5 11.9999L5.85 15.3499"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium ">{"Log out"}</p>
                      </div>
                    </Link>
                  </div>
                </div>
              </Popover.Panel>
            </Transition>
          </>
        )}
      </Popover>
        
    {/* <Menu>
      <MenuButton>My account</MenuButton>
      <MenuItems anchor="bottom">
        <MenuItem>
          <a className="block data-[focus]:bg-blue-100" href="/settings">
            Settings
          </a>
        </MenuItem>
        <MenuItem>
          <a className="block data-[focus]:bg-blue-100" href="/support">
            Support
          </a>
        </MenuItem>
        <MenuItem>
          <a className="block data-[focus]:bg-blue-100" href="/license">
            License
          </a>
        </MenuItem>
      </MenuItems>
    </Menu> */}
        </div>

        </div>

    

       
    </div>
    
</div>
{showButton && (
        <button
          className="fixed h-20 w-20 bottom-4 right-4 z-20 bg-blue-500 text-white p-3 rounded-full shadow-lg hover:bg-blue-600 transition-all"
          onClick={scrollToTop}
        >
          ↑
        </button>
      )}

        </div>

        
        
    );


  }
export default Navbar;

function componentDidMount() {
    throw new Error("Function not implemented.");
}
