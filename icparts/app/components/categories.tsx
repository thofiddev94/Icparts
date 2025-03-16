import { PRODUCTS } from "../data/data";
import ProductCard from "./ProductCard";

const Categories = () => {
    return (
        // <div className="grid xl:grid-cols-6 sm:grid-cols-2 gap-6">
        // <div className="bg-transparent rounded-md shadow-lg border border-default-100 hover:border-primary transition-all duration-200">
        //     <div className="p-6">
        //         <div className="mb-6">
        //             <img src="assets/images/icons/cup.png" className=""/>
        //         </div>
        //         <h3 className="text-xl font-medium text-default-900 mb-6">Fast Foods</h3>
        //         <p className="text-base text-default-500">Healthy Foods are nutrient-Dense Foods</p>
        //     </div>
        // </div>
      
        // <div className="bg-transparent rounded-md shadow-lg border border-default-100 hover:border-primary transition-all duration-200">
        //     <div className="p-6">
        //         <div className="mb-6">
        //             <img src="assets/images/icons/cup.png" className=""/>
        //         </div>
        //         <h3 className="text-xl font-medium text-default-900 mb-6">Fast Foods</h3>
        //         <p className="text-base text-default-500">Healthy Foods are nutrient-Dense Foods</p>
        //     </div>
        // </div>
        // <div className="bg-transparent rounded-md shadow-lg border border-default-100 hover:border-primary transition-all duration-200">
        //     <div className="p-6">
        //         <div className="mb-6">
        //             <img src="assets/images/icons/cup.png" className=""/>
        //         </div>
        //         <h3 className="text-xl font-medium text-default-900 mb-6">Fast Foods</h3>
        //         <p className="text-base text-default-500">Healthy Foods are nutrient-Dense Foods</p>
        //     </div>
        // </div>
        // <div className="bg-transparent rounded-md shadow-lg border border-default-100 hover:border-primary transition-all duration-200">
        //     <div className="p-6">
        //         <div className="mb-6">
        //             <img src="assets/images/icons/cup.png" className=""/>
        //         </div>
        //         <h3 className="text-xl font-medium text-default-900 mb-6">Fast Foods</h3>
        //         <p className="text-base text-default-500">Healthy Foods are nutrient-Dense Foods</p>
        //     </div>
        // </div>
        // <div className="relative rounded-lg overflow-hidden divide-y divide-default-200">
        //                             <div className="mb-4 mx-auto">
        //                                 <img src="assets/images/dishes/garlic-herb-bread.png" className="w-full h-full"/>
        //                             </div>

        //                             <div className="pt-2">
        //                                 <h4 className="text-default-800 text-xl font-semibold line-clamp-1 mb-2">Indian Food</h4>
        //                                 <h6 className="font-semibold text-lg text-default-500">$25.14</h6>
        //                             </div>
        //                         </div>

        // </div>
        <div>
                   {/* <div className="grid lg:grid-cols-6 grid-cols-2 gap-6 ">
                <div className="lg:col-span-1">
                    <div className="p-6 rounded-lg border border-default-200">
                        <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" alt="" className="w-24 rounded-full p-1 border border-gray-200 bg-gray-100 dark:bg-gray-700 dark:border-gray-600"/>
                        <h4 className="mb-1 mt-3 text-lg">Kaiya Botosh</h4>

                        <div className="text-start mt-6">
                            <h4 className="text-sm uppercase mb-2.5">About Me :</h4>
                            <p className="text-gray-400 mb-6">
                                Hi I'm Kaiya Botosh,has been the industry's standard dummy text ever since the
                                1500s, when an unknown printer took a galley of type.
                            </p>
                            <p className="text-zinc-400 mb-3"><strong>Full Name :</strong> <span className="ms-2">Kaiya Botosh</span></p>

                            <p className="text-zinc-400 mb-3"><strong>Mobile :</strong><span className="ms-2">(123) 123 1234</span></p>

                            <p className="text-zinc-400 mb-3"><strong>Email :</strong> <span className="ms-2 ">user@email.domain</span></p>

                            <p className="text-zinc-400 mb-1.5"><strong>Location :</strong> <span className="ms-2">USA</span></p>
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-1">
                    <div className="p-6 rounded-lg border border-default-200">
                     Class Sy Progress
                     
                    </div></div>
                    <div className="lg:col-span-1">
                    <div className="p-6 rounded-lg border border-default-200">
                      Calender
                    </div></div>
            </div> */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-10 mt-8 lg:mt-10">
              {PRODUCTS.map((item, index) => (
                <ProductCard data={item} key={index} />
              ))}
            </div>
        </div>
    
    );
}

export default Categories;