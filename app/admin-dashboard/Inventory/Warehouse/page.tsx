import ListCard from "@/app/components/Card/ListCard";
import FilterTable from "@/app/components/Table/FilterTable";

const page = () => {
    const WarehouseListStatus = [
        { name: "Total Product Items",ListNo:520, href: "#" },
        { name: "In Stock Product",ListNo:520, href: "#" },
        { name: "Out Of Stock Product",ListNo:520, href: "#" },
        { name: "Total Visited Customer",ListNo:520, href: "#" },
     
      
      ];
    return (
        <><ListCard orderListStatus={WarehouseListStatus} /><FilterTable /></>

    );
}

export default page;