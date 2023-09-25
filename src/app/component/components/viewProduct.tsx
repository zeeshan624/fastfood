import Image from "next/image"
import Link from "next/link"

const ViewProduct = () => {
  return (

    <div className="mt-[20px] "><section className="text-gray-600 body-font">
    <div className="container  px-5 py-24 mx-auto border-spacing-1 ">
      <div className="flex flex-wrap -m-4  justify-center items-center   gap-4 ">
        {/* burger  */}
        
         <div className="lg:w-1/4 md:w-1/2 p-4 w-full border-b border-t border-l border-r border-spacing-0 ">
         <div>
           <Link href={"#"}> <div className="block relative h-48  rounded overflow-hidden">
        
            <Image
              alt="ecommerce"
              className="object-cover object-center w-full h-full block"
              src={require("../../../../public/hero1.jpg")}
               height={500}width={500} 
            />
          </div>
          <div className="mt-4">
            <h3 className="scroll-m-20  pb-2 text-lg text-myblack font-semibold tracking-tight transition-colors first:mt-0 line-clamp-1">
              Fast Food
            </h3>
            <h2 className="scroll-m-20 pb-2 text-lg text-myblack font-semibold tracking-tight transition-colors flex-wrap">
              Zinger Burger
            </h2>
            <p className="mt-2 scroll-m-20  pb-2 text-base 
  font-semibold text-myblack tracking-tight transition-colors first:mt-0 line-clamp-1">Rs=320</p>
          </div></Link>
        </div> </div>
      
      
      


    {/* Pizza */}
        <div className="lg:w-1/4 md:w-1/2 p-4 w-full border-b border-t border-l border-r border-spacing-0 ">
        <div>
           <Link href={"#"}> <div className="block relative h-48  rounded overflow-hidden">
        
            <Image
              alt="ecommerce"
              className="object-cover object-center w-full h-full block"
              src={require("../../../../public/pizza.jpeg")}
               height={500}width={500} 
            />
          </div>
          <div className="mt-4">
            <h3 className="scroll-m-20  pb-2 text-lg text-myblack font-semibold tracking-tight transition-colors first:mt-0 line-clamp-1">
              Fast Food
            </h3>
            <h2 className="scroll-m-20 pb-2 text-lg text-myblack font-semibold tracking-tight transition-colors flex-wrap">
              Pizza
            </h2>
            <p className="mt-2 scroll-m-20  pb-2 text-base 
  font-semibold text-myblack tracking-tight transition-colors first:mt-0 line-clamp-1">Rs=320</p>
          </div></Link>
          </div>
        </div>

{/* biryani */}
        <div className="lg:w-1/4 md:w-1/2 p-4 w-full border-b border-t border-l border-r border-spacing-0 ">
        <div>
           <Link href={"#"}> <div className="block relative h-48  rounded overflow-hidden">
        
            <Image
              alt="ecommerce"
              className="object-cover object-center w-full h-full block"
              src={require("../../../../public/biryani.jpeg")}
               height={500}width={500} 
            />
          </div>
          <div className="mt-4">
            <h3 className="scroll-m-20  pb-2 text-lg text-myblack font-semibold tracking-tight transition-colors first:mt-0 line-clamp-1">
              Asian Food
            </h3>
            <h2 className="scroll-m-20 pb-2 text-lg text-myblack font-semibold tracking-tight transition-colors flex-wrap">
              Biryani
            </h2>
            <p className="mt-2 scroll-m-20  pb-2 text-base 
  font-semibold text-myblack tracking-tight transition-colors first:mt-0 line-clamp-1">Rs=320</p>
          </div></Link>
          </div>
        </div>

{/* broast */}

        <div className="lg:w-1/4 md:w-1/2 p-4 w-full border-b border-t border-l border-r border-spacing-0 ">
        <div>
           <Link href={"#"}> <div className="block relative h-48  rounded overflow-hidden">
        
            <Image
              alt="ecommerce"
              className="object-cover object-center w-full h-full block"
              src={require("../../../../public/broast.jpeg")}
               height={500}width={500} 
            />
          </div>
          <div className="mt-4">
            <h3 className="scroll-m-20  pb-2 text-lg text-myblack font-semibold tracking-tight transition-colors first:mt-0 line-clamp-1">
             Fast Food
            </h3>
            <h2 className="scroll-m-20 pb-2 text-lg text-myblack font-semibold tracking-tight transition-colors flex-wrap">
            Broast
            </h2>
            <p className="mt-2 scroll-m-20  pb-2 text-base 
  font-semibold text-myblack tracking-tight transition-colors first:mt-0 line-clamp-1">Rs=320</p>
          </div></Link>
          </div>
        </div>
        {/* grill fish */}
        <div className="lg:w-1/4 md:w-1/2 p-4 w-full border-b border-t border-l border-r border-spacing-0 ">
        <div>
           <Link href={"#"}> <div className="block relative h-48  rounded overflow-hidden">
        
            <Image
              alt="ecommerce"
              className="object-cover object-center w-full h-full block"
              src={require("../../../../public/fish.jpeg")}
               height={500}width={500} 
            />
          </div>
          <div className="mt-4">
            <h3 className="scroll-m-20  pb-2 text-lg text-myblack font-semibold tracking-tight transition-colors first:mt-0 line-clamp-1">
              Bar B Q 
            </h3>
            <h2 className="scroll-m-20 pb-2 text-lg text-myblack font-semibold tracking-tight transition-colors flex-wrap">
              Grill Fish
            </h2>
            <p className="mt-2 scroll-m-20  pb-2 text-base 
  font-semibold text-myblack tracking-tight transition-colors first:mt-0 line-clamp-1">Rs=320</p>
          </div></Link>
          </div>
        </div>
        {/* fries */}
        <div className="lg:w-1/4 md:w-1/2 p-4 w-full border-b border-t border-l border-r border-spacing-0 ">
        <div>
           <Link href={"#"}> <div className="block relative h-48  rounded overflow-hidden">
        
            <Image
              alt="ecommerce"
              className="object-cover object-center w-full h-full block"
              src={require("../../../../public/fries.jpeg")}
               height={500}width={500} 
            />
          </div>
          <div className="mt-4">
            <h3 className="scroll-m-20  pb-2 text-lg text-myblack font-semibold tracking-tight transition-colors first:mt-0 line-clamp-1">
                Fast Food
            </h3>
            <h2 className="scroll-m-20 pb-2 text-lg text-myblack font-semibold tracking-tight transition-colors flex-wrap">
              Fries
            </h2>
            <p className="mt-2 scroll-m-20  pb-2 text-base 
  font-semibold text-myblack tracking-tight transition-colors first:mt-0 line-clamp-1">Rs=320</p>
          </div></Link>
        </div>
        </div>

    

       
     
       
     
      
      </div>
    </div>
  </section>
  </div>
  )
}
export default ViewProduct