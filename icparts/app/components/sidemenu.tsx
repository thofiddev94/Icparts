'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { subscribe } from 'diagnostics_channel';
import { ChevronDown, ChevronDownIcon } from 'lucide-react';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'



export default function Sidemenu() {
  const [openDropdowns, setOpenDropdowns] = useState<number | null>(null);
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const router = useRouter();
    const toggleDropdown = (id: number) => {
      setOpenDropdowns((prev) => (prev === id ? null : id));
    };
  
   
    const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);
    const sideMenu = [
      {
        id:1,
        list:"New Arrivals"
      },
      {
        id:2,
        list:"Electronic's Components",
        sublistMenu:[
          {
            sublistid:1,
            sublist:"Integrated Cricuits"
          },
          {
            sublistid:2,
            sublist:"Resistor"
          },
          {
            sublistid:3,
            sublist:"Capacitors"
          },
         
        ]
      },
      {
        id:3,
        list:"DIY & Makers Kit"
      },
      {
        id:4,
        list:"Drone Parts"
      },
      {
        id:5,
        list:"CNC Machines"
      },
      {
        id:6,
        list:"3D Printer & Parts",
        
        
      },
      {
        id:7,
        list:"Batteries,Drivers,Actuators"
      },
    ]
//     return (
//         // <div className={`absolute top-28 inset-y-0 start-0 w-64 bg-white border-e border-gray-200 overflow-y-auto transition-all duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
//         <div className={`w-full bg-white border-e border-gray-200 overflow-y-auto transition-all duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
//         {/* Sidebar Header */}
//         <div className="flex items-center justify-center px-6 h-18 border-b border-dashed border-gray-200">
//           <Link href="/admin-dashboard">
//             <Image src="/assets/images/logo-dark.png" alt="logo" width={40} height={40} className="dark:hidden" />
//             <Image src="/assets/images/logo-light.png" alt="logo" width={40} height={40} className="hidden dark:flex" />
//           </Link>
//         </div>
  
//         {/* Sidebar Menu */}
       
//         <ul className=" flex flex-col h-fit  text-gray-700 px-4">
//         {sideMenu.map((sideList)=> {
//   if (!sideList.sublistMenu || sideList.sublistMenu.length === 0) {
//     return (

     
        
//           <li key={sideList.id}>
//             <Link href="/admin-dashboard" className="flex items-center py-3 text-sm text-gray-700 hover:bg-gray-100 rounded-md font-bold">
//               {sideList.list}
//             </Link>
//           </li>
//     );
//   }
//          return (
//             <li>
//             <button onClick={toggleDropdown } className="flex items-center w-full py-3 text-sm font-bold text-gray-700 hover:bg-gray-100 rounded-md">
//               {sideList.list}
//               <span className="ml-auto">▼</span>
//             </button>
//             {isDropdownOpen && (
//               <ul className="">
//                 {sideList.sublistMenu.map((newlist)=>(
//                 <li key={newlist.sublistid}><Link href="/admin-order-list" className="block py-2 px-4 text-sm text-gray-700 hover:bg-gray-100">{newlist.sublist}</Link></li>))}
//               </ul>
//             )}
//           </li>
//          );
         
//         }
//               )}
//           <li>
//             <button className="flex items-center w-full py-3  text-sm font-bold text-gray-700 hover:bg-gray-100 rounded-md" onClick={() => router.push('/auth-login')}>
//               Logout
//             </button>
//           </li>

       
//         </ul>
// <div>
// <div className="h-screen w-full pt-32">
//       <div className="mx-auto w-full max-w-lg divide-y divide-white/5 rounded-xl bg-white/5">
//         <Disclosure as="div" className="p-6" defaultOpen={true}>
//           <DisclosureButton className="group flex w-full items-center justify-between">
//             <span className="text-sm/6 font-medium group-data-[hover]:bg-black/80">
//               What is
//             </span>
//             <ChevronDownIcon className="size-5 fill-white/60 group-data-[hover]:fill-white/50 group-data-[open]:rotate-180" />
//           </DisclosureButton>
//           <DisclosurePanel className="mt-2 text-sm/5 bg-black/50">
//             If you're unhappy
//           </DisclosurePanel>
//         </Disclosure>
//         <Disclosure as="div" className="p-6">
//           <DisclosureButton className="group flex w-full items-center justify-between">
//             <span className="text-sm/6 font-medium bg-black group-data-[hover]:bg-black/80">
//               Do you offer technical support?
//             </span>
//             <ChevronDownIcon className="size-5 fill-white/60 group-data-[hover]:fill-white/50 group-data-[open]:rotate-180" />
//           </DisclosureButton>
//           <DisclosurePanel className="mt-2 text-sm/5 bg-black/50">No.</DisclosurePanel>
//         </Disclosure>
//       </div>
//     </div>
// </div>

//       </div>
    
//     );
  
return (
  <div
    className={`w-full bg-white border-e border-gray-200 overflow-y-auto transition-all duration-300 transform ${
      isSidebarOpen ? "translate-x-0" : "-translate-x-full"
    } lg:translate-x-0`}
  >
    {/* Sidebar Header */}
    <div className="flex items-center justify-center px-6 h-18 border-b border-dashed border-gray-200">
      <Link href="/admin-dashboard">
        <Image
          src="/assets/images/logo-dark.png"
          alt="logo"
          width={40}
          height={40}
          className="dark:hidden"
        />
        <Image
          src="/assets/images/logo-light.png"
          alt="logo"
          width={40}
          height={40}
          className="hidden dark:flex"
        />
      </Link>
    </div>

    {/* Sidebar Menu */}
    <ul className="flex flex-col h-fit text-gray-700 px-4">
      {sideMenu.map((sideList) => (
        <li key={sideList.id} className="mb-2">
          {/* If no submenu, show normal link */}
          {!sideList.sublistMenu ? (
            <Link
              href="/admin-dashboard"
              className="flex items-center py-3 text-sm text-gray-700 hover:bg-gray-100 rounded-md font-bold"
            >
              {sideList.list}
            </Link>
          ) : (
            <>
              {/* Dropdown Button */}
              <button
                onClick={() => toggleDropdown(sideList.id)}
                className="flex items-center w-full py-3 text-sm font-bold text-gray-700 hover:bg-gray-100 rounded-md"
              >
                {sideList.list}
                <span className="ml-auto">
                  {openDropdowns === sideList.id ? "▲" : "▼"}
                </span>
              </button>

              {/* Submenu */}
              {openDropdowns === sideList.id && (
                <ul className="ml-4 border-l border-gray-300 pl-4">
                  {sideList.sublistMenu.map((newlist) => (
                    <li key={newlist.sublistid}>
                      <Link
                        href="/admin-order-list"
                        className="block py-2 px-4 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        {newlist.sublist}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </li>
      ))}

      {/* Logout Button */}
      <li>
        <button
          className="flex items-center w-full py-3 text-sm font-bold text-gray-700 hover:bg-gray-100 rounded-md"
          onClick={() => router.push("/auth-login")}
        >
          Logout
        </button>
      </li>
    </ul>
  </div>
);
}
