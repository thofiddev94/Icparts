"use client";
import BasicFilter from "@/app/components/Filter/BasicFilter";
import CheckedTable from "@/app/components/Table/CheckedTable";

const page = () => {
    return (
        <div>
            <BasicFilter/>
            <CheckedTable/>
        </div>
    );
}

export default page;