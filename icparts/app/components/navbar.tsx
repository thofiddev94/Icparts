"use client";

import {
  Heart,
  ShoppingCart,
  User
} from "lucide-react";
import { Popover, Transition } from "@headlessui/react";
import Link from "next/link";
import Image from "next/image";
import ButtonPrimary from "./Button/ButtonPrimary";
import { Product, PRODUCTS } from "../data/data";
import ButtonSecondary from "./Button/ButtonSecondary";
import { Fragment, useEffect, useState } from "react";
import Prices from "./Prices";
import { BorderBeam } from "@/components/magicui/border-beam";

export default function Header() {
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
  const renderProduct = (item: Product, index: number, close: () => void) => {
    const { name, price, image } = item;

    return (
      <div key={index} className="flex py-5 last:pb-0">
        <div className="relative h-24 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-slate-100">
          <Image
            fill
            src={image}
            alt={name}
            className="h-full w-full object-contain object-center"
          />
          <Link
            onClick={close}
            className="absolute inset-0"
            href={"/product-detail"}
          />
        </div>

        <div className="ml-4 flex flex-1 flex-col">
          <div className="flex justify-between">
            <div>
              <h3 className="text-base font-medium">
                <Link onClick={close} href={"/product-detail"}>
                  {name}
                </Link>
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                <span>{`Natural`}</span>
                <span className="mx-2 border-l border-slate-200 dark:border-slate-700 h-4"></span>
                <span>{"XL"}</span>
              </p>
            </div>
            <Prices price={price} className="mt-0.5" />
          </div>

          <div className="flex items-end justify-between text-sm">
            <p className="text-gray-500 dark:text-slate-400">{`Qty 1`}</p>
            <button
              type="button"
              className="font-medium text-primary-6000 dark:text-primary-500"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <header className="flex items-center w-full justify-between px-4 py-2 bg-white shadow dark:bg-slate-900">
      {/* LEFT: Customer Care */}
      <div className="flex items-center">
        <Link href="/customer/CustomerCare" passHref>
          <button className="h-8 px-4 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            Customer Care
          </button>
        </Link>
      </div>

      {/* CENTER: Search Bar */}
      <div className="flex-1 px-6">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full h-10 px-4 text-sm text-slate-800 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-white dark:border-slate-600"
        />
      </div>

      {/* RIGHT: Icons */}
      <div className="flex items-center gap-3 pr-2 text-slate-700 dark:text-slate-300">
        {/* Wishlist */}
        <Link
          href="/customer/WishList"
          className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full"
        >
          <Heart size={16} />
        </Link>

        {/* Cart Popover */}
        <Popover className="relative">
          {({ open, close }) => (
            <>
              <Popover.Button className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800">
                <div className="absolute top-1.5 right-1.5 bg-primary-500 w-3.5 h-3.5 rounded-full text-white text-[10px] flex items-center justify-center font-medium">
                  3
                </div>
                <ShoppingCart size={16} />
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
                <Popover.Panel className="absolute z-10 w-screen max-w-xs sm:max-w-md px-4 mt-3.5 -right-28 sm:right-0 sm:px-0">
                  <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-black/5 dark:ring-white/10 bg-white dark:bg-neutral-800">
                    <div className="max-h-[60vh] p-5 overflow-y-auto hiddenScrollbar">
                      <h3 className="text-xl font-semibold">Shopping cart</h3>
                      <div className="divide-y divide-slate-100 dark:divide-slate-700">
                        {[PRODUCTS[0], PRODUCTS[1], PRODUCTS[2]].map(
                          (item, index) => renderProduct(item, index, close)
                        )}
                      </div>
                    </div>
                    <div className="bg-neutral-50 dark:bg-slate-900 p-5">
                      <p className="flex justify-between font-semibold text-slate-900 dark:text-slate-100">
                        <span>
                          Subtotal
                          <span className="block text-sm text-slate-500 dark:text-slate-400 font-normal">
                            Shipping and taxes calculated at checkout.
                          </span>
                        </span>
                        <span>$299.00</span>
                      </p>
                      <div className="flex space-x-2 mt-5">
                        <ButtonSecondary
                          href="/cart"
                          className="flex-1 border border-slate-200 dark:border-slate-700"
                          onClick={close}
                        >
                          View cart
                        </ButtonSecondary>
                        <ButtonPrimary href="/checkout" onClick={close} className="flex-1">
                          Check out
                        </ButtonPrimary>
                      </div>
                    </div>
                  </div>
                </Popover.Panel>
              </Transition>
            </>
          )}
        </Popover>

        {/* User Popover */}
        <Popover className="relative">
          {({ open, close }) => (
            <>
              <Popover.Button className="w-8 h-8 flex items-center justify-center rounded-full text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
                <User size={16} />
              </Popover.Button>
              <Popover.Panel className="absolute right-0 z-20 mt-2 w-48 rounded-md shadow-lg bg-white dark:bg-slate-800 ring-1 ring-black ring-opacity-5">
                <div className="py-1">
                  {[
                    ["Profile", "/customer/Myprofile"],
                    ["My Orders", "/customer/Orders"],
                    ["Wishlist", "/customer/WishList"],
                    ["My Account", "/customer/Orders"],
                    ["Settings", "/customer/CutomerSetting"],
                    ["Sign out", "#"],
                  ].map(([label, href], idx) => (
                    <Link
                      key={idx}
                      href={href}
                      onClick={() => close()}
                      className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </Popover.Panel>
            </>
          )}
        </Popover>
      </div>
      {showButton && (
        <button
          className="fixed h-14 w-14 bottom-4 right-4 z-20 bg-blue-500 text-white p-3 rounded-full shadow-lg hover:bg-blue-600 transition-all animate-bounce"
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
    </header>
    
  );
}
