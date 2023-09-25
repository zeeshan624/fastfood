"use client"

import * as React from "react"
import Link from "next/link"
import  bg from  "../../../../public/bg.jpg"
import  broast from  "../../../../public/broast.jpg"
import  pizza from  "../../../../public/pizza.jpg"
import  roll from  "../../../../public/roll.jpg"
import  tikkab from  "../../../../public/tikkab.jpg"
import  fries from  "../../../../public/fries.jpg"
import  fish from  "../../../../public/fish.jpg"
import  biryani from  "../../../../public/biryani.jpg"

import { cn } from "@/lib/utils"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import Image from "next/image"


const components: {  href: string; title:any }[] = [
  {
    title: <div className="flex"><Image src={require("../../../../public/bg.jpeg")} alt="pic" width={100} height={100} className="h-8 w-10"/>
     <h1 className=" flex items-center justify-center ml-4 scroll-m-20 border-b pb-2 text-lg font-semibold tracking-tight transition-colors first:mt-0">Burger</h1>  </div>,
   
    href: "/docs/primitives/alert-dialog",
    
  },
  {
    title: <div className="flex"><Image  src={require("../../../../public/broast.jpeg")} alt="pic" width={100} height={100} className="h-8 w-10"/>
     <h1 className=" rounded-3xl flex items-center justify-center ml-4 scroll-m-20 border-b pb-2 text-lg font-semibold tracking-tight transition-colors first:mt-0">Broast</h1>  </div>,
   
    href: "/docs/primitives/alert-dialog",
    
  },
  {
    title: <div className="flex"><Image  src={require("../../../../public/tikkab.jpeg")} alt="pic" width={100} height={100} className="h-8 w-10"/>
     <h1 className=" flex items-center justify-center ml-4 scroll-m-20 border-b pb-2 text-lg font-semibold tracking-tight transition-colors first:mt-0">Tikka Boti</h1>  </div>,
   
    href: "/docs/primitives/alert-dialog",
    
  },
  {
    title: <div className="flex"><Image src={require("../../../../public/fries.jpeg")} alt="pic" width={100} height={100} className="h-8 w-10"/>
     <h1 className=" flex items-center justify-center ml-4 scroll-m-20 border-b pb-2 text-lg font-semibold tracking-tight transition-colors first:mt-0">Fries</h1>  </div>,
   
    href: "/docs/primitives/alert-dialog",
    
  },
  {
    title: <div className="flex"><Image  src={require("../../../../public/fries.jpeg")} alt="pic" width={100} height={100} className="h-8 w-10"/>
     <h1 className=" flex items-center justify-center ml-4 scroll-m-20 border-b pb-2 text-lg font-semibold tracking-tight transition-colors first:mt-0">Grill Fish</h1>  </div>,
   
    href: "/docs/primitives/alert-dialog",
    
  },
  {
    title: <div className="flex"><Image  src={require("../../../../public/pizza.jpeg")} alt="pic" width={100} height={100} className="h-8 w-10"/>
     <h1 className=" flex items-center justify-center ml-4 scroll-m-20 border-b pb-2 text-lg font-semibold tracking-tight transition-colors first:mt-0">Pizza</h1>  </div>,
   
    href: "/docs/primitives/alert-dialog",
    
  },
  {
    title: <div className="flex"><Image  src={require("../../../../public/roll.jpeg")} alt="pic" width={100} height={100} className="h-8 w-10"/>
     <h1 className=" flex items-center justify-center ml-4 scroll-m-20 border-b pb-2 text-lg font-semibold tracking-tight transition-colors first:mt-0">Roll</h1>  </div>,
   
    href: "/docs/primitives/alert-dialog",
    
  },
  {
    title: <div className="flex"><Image  src={require("../../../../public/biryani.jpeg")}alt="pic" width={100} height={100} className="h-8 w-10"/>
     <h1 className=" flex items-center justify-center ml-4 scroll-m-20 border-b pb-2 text-lg font-semibold tracking-tight transition-colors first:mt-0">Biryani</h1>  </div>,
   
    href: "/docs/primitives/alert-dialog",
    
  },
  
]

export function NavigationMenuDemo() {
  return (
    <div >
   
    <NavigationMenu>
    
      <NavigationMenuList className="ml-12">
        <NavigationMenuItem>
        <NavigationMenuLink className= {navigationMenuTriggerStyle()}>
             Home
            </NavigationMenuLink>
          <NavigationMenuTrigger className="text-base font-semibold tracking-tight text-black hover:text-orange-500 ">Our Deals</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className=" bg-yellow-400 grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
              {components.map((component) => (
                <ListItem
                  key={component.title}
                  title={component.title}
                  href={component.href}
                >
                 
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
       
        <NavigationMenuItem>
          <Link href="/docs" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Trending Now
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        
        <NavigationMenuItem>
          <Link href="/docs" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              About our Food
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
    
    </div>
  )
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"
