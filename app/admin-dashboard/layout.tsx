"use client"
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Navbar from "../components/navbar";
import Sidemenu from "../components/sidemenu";
import Footer from "../components/footer";
import Copyright from "../components/copyright";
import { Inter, Poppins } from "next/font/google";

import {
  Bars3BottomLeftIcon,
  BellIcon,
  CalendarIcon,
  ChartBarIcon,
  ChevronRightIcon,
  FolderIcon,
  HomeIcon,
  InboxIcon,
  UsersIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { MagnifyingGlassIcon } from "@heroicons/react/20/solid";
import { ChevronDownIcon } from "@heroicons/react/20/solid";

import { Fragment, useState } from "react";
import {
  Dialog,
  DialogPanel,
  Disclosure,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import Link from "next/link";
import SideBarNav from "./SideBar/SideBarNav";
import SideBar from "./SideBar/SideBar";
import Bread from "../components/Breadcrum/Bread";
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-inter",
});
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-poppins",
});

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {  



const [isMinimized, setIsMinimized] = useState(false);



  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} antialiased`}>
        <div className="w-full">
<SideBar isMinimized={isMinimized} setIsMinimized={setIsMinimized} />

          {/* Static sidebar for desktop */}
         
<div className={`flex flex-1 flex-col transition-all duration-300 ${isMinimized ? "md:pl-20" : "md:pl-64"}`}>
  <SideBarNav />
  <main className="flex flex-col flex-1 overflow-auto">
    <div className="py-6 w-full max-w-7xl mx-auto px-4 sm:px-6 ">
      <Bread />
      <div className="py-4">
        {children}
      </div>
    </div>
  </main>
</div>

        </div>
      </body>
    </html>
  );
}
