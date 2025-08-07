import ListCard from "@/app/components/Card/ListCard";
import FilterTable from "@/app/components/Table/FilterTable";

const page = () => {
    const orderListStatus = [
        { name: "Total Orders",ListNo:520, href: "#" },
        { name: "Order Items Over Time",ListNo:520, href: "#" },
        { name: "Return Order",ListNo:520, href: "#" },
        { name: "Fulfilled Orders Over Time",ListNo:520, href: "#" },
     
      
      ];
    return (
        <div>
            <ListCard orderListStatus={orderListStatus}/>
            <FilterTable/>
        </div>
    );
}

export default page;