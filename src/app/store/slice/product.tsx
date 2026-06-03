import { createSlice } from '@reduxjs/toolkit'
import { StaticImageData } from "next/image";
import type { PayloadAction } from '@reduxjs/toolkit'

import { products } from '@/app/utils/mock';
import { Product } from '@/app/utils/types';
// import type { RootState } from '../../app/store'

// create interface to define types


const initialState:Product[]=products

const productSlice =createSlice({ //create slice by default fuction define hai 
    name:"product",                 //is me jo parameter pass kye hai ye object me defice varialble ap change kr sakte hai but define paramteer ye rkne hai
    initialState,   // yha apna data provide krege {}object ke ander jo apko sare project pe rander krna hai
    reducers:{                  //jo be apki pure page project pe fuction defince krna wo reducer me define dena hoga 
 
    }
})

export const  { }=productSlice.actions //ye reduccer fucntion is lye export kr rahe take tmam page isko import kr sake 
// productSlice.actin by default is tarh likha documetns me
export default productSlice.reducer // productSlice.reducer doumentation ke mtabiq is trah likha hai  