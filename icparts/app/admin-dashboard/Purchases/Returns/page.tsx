import ListCard from "@/app/components/Card/ListCard";
import FilterTable from "@/app/components/Table/FilterTable";

const page = () => {
    const orderListStatus = [
        { name: "Return Order",ListNo:520, href: "#" },
        { name: "Pending Return Order",ListNo:520, href: "#" },
        { name: "Total Customer",ListNo:520, href: "#" },
        { name: "Return Order Received",ListNo:520, href: "#" },
        
      
      ];
    return (
        <div>
            <ListCard orderListStatus={orderListStatus}/>
            <FilterTable/>
        </div>
    );
}

export default page;