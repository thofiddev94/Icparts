import ListCard from "@/app/components/Card/ListCard";
import FilterTable from "@/app/components/Table/FilterTable";

const page = () => {
    const orderListStatus = [
        { name: "Payment Refund",ListNo:520, href: "#" },
        { name: "Order Cancel",ListNo:520, href: "#" },
        { name: "Order Shipped",ListNo:520, href: "#" },
        { name: "Order Delivering",ListNo:520, href: "#" },
        { name: "Pending Review",ListNo:520, href: "#" },
        { name: "Pending Payment",ListNo:520, href: "#" },
        { name: "Delivered",ListNo:520, href: "#" },
        { name: "In Progress",ListNo:520, href: "#" },
      
      ];
    return (
        <div>
            <ListCard orderListStatus={orderListStatus}/>
            <FilterTable/>
        </div>
    );
}

export default page;