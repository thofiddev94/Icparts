"use client";
import { useState } from "react";
import IconCard from "../components/Card/IconCard";
import YearlyPerformanceChart from "../components/Charts/YearlyPerformanceChart";
import CheckedTable from "../components/Table/CheckedTable";

const page = () => {
    const orders = [
        {
          name: 'Order A',
          ListNo: 2000,
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              fill="#1f1f1f"
            >
              <path d="m480-560-56-56 63-64H320v-80h167l-64-64 57-56 160 160-160 160ZM280-80q-33 0-56.5-23.5T200-160q0-33 23.5-56.5T280-240q33 0 56.5 23.5T360-160q0 33-23.5 56.5T280-80Zm400 0q-33 0-56.5-23.5T600-160q0-33 23.5-56.5T680-240q33 0 56.5 23.5T760-160q0 33-23.5 56.5T680-80ZM40-800v-80h131l170 360h280l156-280h91L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68.5-39t-1.5-79l54-98-144-304H40Z" />
            </svg>
          ),
        },
        {
          name: 'Order A',
          ListNo: 2000,
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              fill="#1f1f1f"
            >
              <path d="m480-560-56-56 63-64H320v-80h167l-64-64 57-56 160 160-160 160ZM280-80q-33 0-56.5-23.5T200-160q0-33 23.5-56.5T280-240q33 0 56.5 23.5T360-160q0 33-23.5 56.5T280-80Zm400 0q-33 0-56.5-23.5T600-160q0-33 23.5-56.5T680-240q33 0 56.5 23.5T760-160q0 33-23.5 56.5T680-80ZM40-800v-80h131l170 360h280l156-280h91L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68.5-39t-1.5-79l54-98-144-304H40Z" />
            </svg>
          ),
        },
        {
          name: 'Order A',
          ListNo: 2000,
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              fill="#1f1f1f"
            >
              <path d="m480-560-56-56 63-64H320v-80h167l-64-64 57-56 160 160-160 160ZM280-80q-33 0-56.5-23.5T200-160q0-33 23.5-56.5T280-240q33 0 56.5 23.5T360-160q0 33-23.5 56.5T280-80Zm400 0q-33 0-56.5-23.5T600-160q0-33 23.5-56.5T680-240q33 0 56.5 23.5T760-160q0 33-23.5 56.5T680-80ZM40-800v-80h131l170 360h280l156-280h91L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68.5-39t-1.5-79l54-98-144-304H40Z" />
            </svg>
          ),
        },
        {
          name: 'Order A',
          ListNo: 2000,
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              fill="#1f1f1f"
            >
              <path d="m480-560-56-56 63-64H320v-80h167l-64-64 57-56 160 160-160 160ZM280-80q-33 0-56.5-23.5T200-160q0-33 23.5-56.5T280-240q33 0 56.5 23.5T360-160q0 33-23.5 56.5T280-80Zm400 0q-33 0-56.5-23.5T600-160q0-33 23.5-56.5T680-240q33 0 56.5 23.5T760-160q0 33-23.5 56.5T680-80ZM40-800v-80h131l170 360h280l156-280h91L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68.5-39t-1.5-79l54-98-144-304H40Z" />
            </svg>
          ),
        },
     
      ];
      const monthlyLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const monthlyData = [100, 120, 150, 130, 160, 200, 250, 300, 280, 270, 230, 220];
      
      const quarterlyLabels = ['Q1', 'Q2', 'Q3', 'Q4'];
      const quarterlyData = [
        monthlyData.slice(0, 3).reduce((a, b) => a + b, 0),   // Q1
        monthlyData.slice(3, 6).reduce((a, b) => a + b, 0),   // Q2
        monthlyData.slice(6, 9).reduce((a, b) => a + b, 0),   // Q3
        monthlyData.slice(9, 12).reduce((a, b) => a + b, 0),  // Q4
      ];
      const [view, setView] = useState<'year' | 'quarter'>('year');

      const isYearView = view === 'year';
      const chartData = isYearView ? monthlyData : quarterlyData;
      const chartLabels = isYearView ? monthlyLabels : quarterlyLabels;
      const chartTitle = isYearView ? '2025 Yearly Performance' : '2025 Quarterly Performance';
      
    return (
        <div>
           <IconCard orderListStatus={orders} />
           <div className="p-4 bg-slate-400 rounded-2xl shadow-md">
      <div className="flex items-center justify-between mb-4 ">
        {/* Card Title */}
        <h2 className="text-2xl font-bold font-poppins">Performance Overview</h2>

        {/* Toggle Buttons */}
        <div className="flex space-x-2 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setView('year')}
            className={`px-4 py-1 rounded-md font-medium transition-all ${
              isYearView ? 'bg-indigo-500 text-white' : 'text-gray-700 hover:bg-gray-200'
            }`}
          >
            Yearly
          </button>
          <button
            onClick={() => setView('quarter')}
            className={`px-4 py-1 rounded-md font-medium transition-all ${
              !isYearView ? 'bg-indigo-500 text-white' : 'text-gray-700 hover:bg-gray-200'
            }`}
          >
            Quarterly
          </button>
        </div>
      </div>

      {/* Chart Card */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <YearlyPerformanceChart
          type="bar" // you can dynamically change to 'line' if needed
          data={chartData}
          labels={chartLabels}
          title={chartTitle}
        />
      </div>
    </div>


<CheckedTable/>
        </div>
    );
}

export default page;