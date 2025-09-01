import OrderDetails from "@/app/components/Details/OrderDetails";

const page = () => {
    const ProgressHeaders = [
        { header:"Order Confirming",width:50},
        { header:"Payment Pending",width:55.25},
        { header:"Processing",width:70.25},
        { header:"Shipping",width:25},
        { header:"Delivered",width:25},

    ]
    return (
        <div className="w-full h-24">
            <OrderDetails data={ProgressHeaders}/>
        </div>
    );
}

export default page;