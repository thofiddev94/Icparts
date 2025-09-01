import { ReactNode } from "react";

interface OrderList {
  name: string;
  ListNo: string | number;
  icon?: ReactNode;
}

interface Props {
  orderListStatus: OrderList[];
}
const JustDisplayCard: React.FC<Props> = ({ orderListStatus }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-6 py-4 px-6">
   {orderListStatus.map((order, index) => (
        <div
          key={index}
          className="rounded-2xl shadow-lg bg-white hover:shadow-xl transition-shadow duration-300"
        >
          <div className="flex justify-start  items-center rounded-2xl gap-4 bg-gradient-to-r from-rose-300 to-pink-400 p-4">
            <div className="flex items-center justify-center bg-indigo-100 rounded-full p-3 w-14 h-14">
              {order.icon}
            </div>
            <div className="flex flex-col text-right ">
              <span className="text-xl font-medium text-white">{order.name}</span>
            </div>
          </div>

       
        </div>
          ))}

    </div>


    );
}

export default JustDisplayCard;