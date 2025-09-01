import ListCard from "@/app/components/Card/ListCard";
import FilterTable from "@/app/components/Table/FilterTable";

const page = () => {
    const ListStatus = [
        { name: "PPending Review",ListNo:520, href: "#" },
        { name: "Pending Payment",ListNo:520, href: "#" },
        { name: "Delivered",ListNo:520, href: "#" },
        { name: "In Progress",ListNo:520, href: "#" },
     
      
      ];
    return (
          <><ListCard orderListStatus={ListStatus} /><FilterTable /></>
       
    );
}

export default page;