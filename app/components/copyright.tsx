import Link from "next/link";

const Copyright = () => {
    return (
       
            // <div className=" flex h-5 px-5 lg:flex-row flex-col justify-between justify-items-center lg:items-center pt-7.5 pb-8 border-t border-t-white border-opacity-20">
            //     <p className="" data-wow-delay=".3s">© <Link href="#">Yoursitename</Link> 2024 | All Rights Reserved</p>
            //     <ul className="flex items-center gap-7.5 wow fadeInRight" data-wow-delay=".3s">
            //         <li><Link href="#" className="">Trams & Condition</Link></li>
            //         <li><Link href="#" className="">Privacy Policy</Link></li>
            //         <li><Link href="#" className="">Contact Us</Link></li>
            //     </ul>
            // </div>
       
            <div className="flex h-12 justify-between place-items-center bg-slate-700 text-lg">
                  <p className="" data-wow-delay=".3s">© <Link href="#">IC Parts</Link> 2025 | All Rights Reserved</p>
                 <ul className="flex wow fadeInRight" data-wow-delay=".3s">
                     <li><Link href="#" className="">Trams & Condition</Link></li>
                     <li><Link href="#" className="">Privacy Policy</Link></li>
                     <li><Link href="#" className="">Contact Us</Link></li>
            /    </ul>
            </div>
    )
}

export default Copyright;