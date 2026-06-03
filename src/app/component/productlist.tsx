// "use client"

// import { useState } from 'react';
// import { useAppDispatch, useAppSelector } from '../store/hooks'
// import { addProduct , } from '../store/slice/product';
// import { addCart } from '../store/slice/cart';


// const ProductList = () => {
//   const dispatch = useAppDispatch()
//   const [name, setname] = useState("")
//   const [catergory, setcatergory] = useState("")
//   const [qty, setqty] = useState(0)
//   const products = useAppSelector((state) => state.productArray);

//   // jab bi data call krni hogi isi triqe cal hoga 
//   // product array hamari store ki file se ari ha or store me humne poruct array define kya hye product slice se


//   return (
//     <div>

//       <div className='grid grid-cols-4 gap-3 bg-green-500'>
//         <input type='text' 
//         placeholder='item name' 
//         className=' p-3 bg-green-300 text-lg rounded-lg'
//           value={name}
//           onChange={(e) => setname(e.target.value)}
//         />

//         <input type='text' 
//         placeholder='catergory' 
//         className=' p-3 bg-green-300 text-lg rounded-lg'
//           value={catergory}
//           onChange={(e) => setcatergory(e.target.value)}
//         />
//         <input type='number' 
//         placeholder='qty' 
//         className=' p-3 bg-green-300 text-lg rounded-lg'
//           value={qty}
//           onChange={(e: any) => setqty(e.target.value)}
//         />
//         <button onClick={() => dispatch(addProduct({
//            name: name,
//            catergory: catergory, 
//            qty: qty
//            }))}
//             >Add Item</button>
//       </div>

//       <div className='grid grid-cols-3 gap-4 mt-4'>

//         {products.map((product, i) => {
//           return (
//             <div key={i} className='w-350  rounded-md bg-slate-300  p-4 '>
//                 <h1>{product.name}</h1>
//                 <p>{product.catergory}</p>
//                 <p>{product.qty}</p>
//               <button 
//                className='bg-indigo-700 p-2 text-black hover:bg-gray-600 rounded-2xl '
//               onClick={()=>dispatch(addCart({name:product.name,catergory:product.catergory,qty:product.qty}))}
//                >Add to cart</button>

//             </div>
//           )
//         })}


//       </div>
//     </div>
//   )

// }
// export default ProductList