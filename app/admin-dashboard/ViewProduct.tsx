import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import BasicFilter from "../components/Filter/BasicFilter";
import StripedTable from "../components/Table/StripedTable";
const renderViewProduct = () => {
    return (
      <div>
        <BasicFilter/>
        <StripedTable/>
      </div>
      
    );};
const ViewProduct = () => {
    const students = ["View Products", "By Category", ""];
    return (
       <div className="">
            <TabGroup className="">
              <TabList className="bg-indigo-50 shadow-xl h-12 flex justify-around boarder rounded-xl">
                {students.map((tabs,index)=>(<Tab key={index} className="p-2 data-[selected]:bg-blue-500 border-amber-300 rounded-md my-1  data-[hover]:bg-blue-500">
                  {tabs}
                </Tab>))}
                
              
              </TabList>
              <TabPanels>
                <TabPanel> {renderViewProduct()}</TabPanel>
                <TabPanel> {renderViewProduct()}</TabPanel>
                <TabPanel>{}</TabPanel>
              </TabPanels>
            </TabGroup>
          </div>
    );
}

export default ViewProduct;