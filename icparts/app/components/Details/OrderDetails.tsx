interface dataList {
    header: string;
    width:number; // Adjust type based on actual data
  }
  
  interface Props {
    data: dataList[];
  }

const OrderDetails: React.FC<Props> = ({ data }) => {
    return (
        <div className="grid grid-cols-2 gap-5 h-24 py-2 ">
{data.map((datalist,index)=>(
    <div key={index} className="h-12">
        <h4 className="sr-only">Status</h4>
      <p className="text-sm font-medium text-gray-900">{datalist.header}</p>
      <div className="mt-6" aria-hidden="true">
        <div className="overflow-hidden rounded-full bg-gray-200">
          <div className="h-4 rounded-full bg-indigo-600" style={{ width: `${datalist.width}%` }} />
        </div>
     
      </div>
      </div>
))}
      
      </div>
    );
}

export default OrderDetails;