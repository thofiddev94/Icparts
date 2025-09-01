import { ReactNode } from "react";

interface OrderList {
  name: string;
  ListNo: string | number;
  icon?: ReactNode;
}

interface Props {
  orderListStatus: OrderList[];
}

const IconCard: React.FC<Props> = ({ orderListStatus }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-6 py-4">
      {orderListStatus.map((order, index) => (
        <div
          key={index}
          className="rounded-2xl shadow-lg bg-white hover:shadow-xl transition-shadow duration-300"
        >
          <div className="flex justify-between  items-center gap-4 bg-gradient-to-r from-rose-300 to-pink-400 p-4">
            <div className="flex items-center justify-center bg-indigo-100 rounded-full p-3 w-14 h-14">
              {order.icon}
            </div>
            <div className="flex flex-col text-right ">
              <span className="text-sm font-medium text-white">{order.name}</span>
              <span className="text-2xl  font-bold text-white">{order.ListNo}</span>
            </div>
          </div>

          <div className="flex justify-between items-center px-4 py-2 bg-gray-100 rounded-b-2xl">
            <span className="text-sm text-gray-500">Last Week</span>
            <button className="text-sm font-semibold text-indigo-600 hover:underline">
              View More
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default IconCard;