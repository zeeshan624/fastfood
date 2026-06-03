import { NavigationMenuDemo } from "./navbar"

import Image from "next/image"
import Link from "next/link"
const Navlink = () => {
  return (
    <div><div className="navbar bg-base-100">
    <div className="navbar-start">
      <div className="dropdown">
        <label tabIndex={0} className="btn btn-ghost lg:hidden">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
        </label>
        <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
        <li><div>Item 1</div></li>
        <li tabIndex={0}>
          <details>
            <summary>Parent</summary>
            <ul className="p-2">
              <li><Link href={"#"}> <div className="flex"><Image src={require("../../../../public/biryani.jpeg")} alt="pic" width={100} height={100} className="h-8 w-10"/>
     <h1 className=" flex items-center justify-center ml-4 scroll-m-20 border-b pb-2 text-lg font-semibold tracking-tight transition-colors first:mt-0">Biryani</h1>  </div>
     </Link>
    </li>
              <li><Link href={"#"}> <div className="flex"><Image src={require("../../../../public/broast.jpeg")}alt="pic" width={100} height={100} className="h-8 w-10"/>
     <h1 className=" flex items-center justify-center ml-4 scroll-m-20 border-b pb-2 text-lg font-semibold tracking-tight transition-colors first:mt-0">broast</h1>  </div>
     </Link>
    </li>
              <li><Link href={"#"}> <div className="flex"><Image src={require("../../../../public/bg.jpeg")} alt="pic" width={100} height={100} className="h-8 w-10"/>
     <h1 className=" flex items-center justify-center ml-4 scroll-m-20 border-b pb-2 text-lg font-semibold tracking-tight transition-colors first:mt-0">Burger</h1>  </div>
     </Link>
    </li>
              <li><Link href={"#"}> <div className="flex"><Image src={require("../../../../public/pizza.jpeg")} alt="pic" width={100} height={100} className="h-8 w-10"/>
     <h1 className=" flex items-center justify-center ml-4 scroll-m-20 border-b pb-2 text-lg font-semibold tracking-tight transition-colors first:mt-0">Pizza</h1>  </div>
     </Link>
    </li>
              <li><Link href={"#"}> <div className="flex"><Image src={require("../../../../public/roll.jpeg")} alt="pic" width={100} height={100} className="h-8 w-10"/>
     <h1 className=" flex items-center justify-center ml-4 scroll-m-20 border-b pb-2 text-lg font-semibold tracking-tight transition-colors first:mt-0">Zinger Roll</h1>  </div>
     </Link>
    </li>
              <li><Link href={"#"}> <div className="flex"><Image src={require("../../../../public/tikkab.jpeg")} alt="pic" width={100} height={100} className="h-8 w-10"/>
     <h1 className=" flex items-center justify-center ml-4 scroll-m-20 border-b pb-2 text-lg font-semibold tracking-tight transition-colors first:mt-0">Tikkab</h1>  </div>
     </Link>
    </li>
              <li><Link href={"#"}> <div className="flex"><Image src={require("../../../../public/fries.jpeg")} alt="pic" width={100} height={100} className="h-8 w-10"/>
     <h1 className=" flex items-center justify-center ml-4 scroll-m-20 border-b pb-2 text-lg font-semibold tracking-tight transition-colors first:mt-0">Fries</h1>  </div>
     </Link>
    </li>
              <li><Link href={"#"}> <div className="flex"><Image src={require("../../../../public/fish.jpeg")} alt="pic" width={100} height={100} className="h-8 w-10"/>
     <h1 className=" flex items-center justify-center ml-4 scroll-m-20 border-b pb-2 text-lg font-semibold tracking-tight transition-colors first:mt-0">Grill Fish</h1>  </div>
     </Link>
    </li>
             
            </ul>
          </details>
        </li>
        <li><div>Item 3</div></li>
        </ul>
      </div>
      <div className="btn btn-ghost normal-case text-xl">daisyUI</div>
    </div>
    <div className="navbar-center hidden lg:flex">
     
      <NavigationMenuDemo/> 
     
    </div>
    <div className="navbar-end">
      <div className="btn">Button</div>
    </div>
  </div></div>
  )
}
export default Navlink