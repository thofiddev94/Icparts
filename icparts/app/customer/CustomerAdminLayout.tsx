// app/ClientLayout.tsx
"use client";

import { useState } from "react";
import Navbar from "../components/navbar";
import Sidemenu from "../components/sidemenu";
import Footer from "../components/footer";
import Copyright from "../components/copyright";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-poppins",
});

export default function CustomerAdminLayout({ children }: { children: React.ReactNode }) {
  const Menu = [
    { id: 1, list: "New Arrivals" },
    {
      id: 2,
      list: "Electronic's Components",
      sublistMenu: [
        { sublistid: 1, sublist: "Integrated Circuits" },
        { sublistid: 2, sublist: "Resistor" },
        { sublistid: 3, sublist: "Capacitors" },
      ],
    },
    { id: 3, list: "DIY & Makers Kit" },
    { id: 4, list: "Drone Parts" },
    { id: 5, list: "CNC Machines" },
    { id: 6, list: "3D Printer & Parts" },
    { id: 7, list: "Batteries, Drivers, Actuators" },
  ];

  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <div className={`${poppins.variable} antialiased min-h-screen`}>
      {/* Sidebar */}
      <Sidemenu
        sideMenu={Menu}
        isSidebarOpen={!isMinimized}
        toggleSidebar={() => setIsMinimized((prev) => !prev)}
        isMinimized={isMinimized}
        setIsMinimized={setIsMinimized}
      />

      {/* Main Content + Footer */}
      <div
        className={`flex flex-col flex-1 transition-all duration-300 ${
          isMinimized ? "md:ml-20" : "md:ml-64"
        } ml-0`}
      >
        <Navbar />
        <main className="flex-1 overflow-auto px-4 sm:px-6 lg:px-8">
          {children}
        </main>
        <Footer />
        <Copyright />
      </div>
      
    </div>
  );
}
