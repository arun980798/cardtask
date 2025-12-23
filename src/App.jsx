import { useState } from 'react'

import './App.css'
import Card from './component/Card'

function App() {
  const [count, setCount] = useState(0)
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 2999,
      details: "Noise-cancelling wireless headphones with deep bass.",
      image: "https://picsum.photos/id/180/400/300"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 4999,
      details: "Fitness tracking smart watch with heart-rate monitor.",
      image: "https://picsum.photos/id/1062/400/300"
    },
    {
      id: 3,
      name: "Gaming Mouse",
      price: 1499,
      details: "Ergonomic gaming mouse with RGB lighting.",
      image: "https://picsum.photos/id/1080/400/300"
    },
    {
      id: 4,
      name: "Bluetooth Speaker",
      price: 2599,
      details: "Portable speaker with powerful sound and long battery life.",
      image: "https://picsum.photos/id/1084/400/300"
    },
    {
      id: 5,
      name: "Laptop Backpack",
      price: 1999,
      details: "Water-resistant backpack with laptop compartment.",
      image: "https://picsum.photos/id/1011/400/300"
    },
    {
      id: 6,
      name: "Mechanical Keyboard",
      price: 3499,
      details: "Mechanical keyboard with tactile switches.",
      image: "https://picsum.photos/id/1060/400/300"
    },
    {
      id: 7,
      name: "DSLR Camera",
      price: 45999,
      details: "High-quality DSLR camera for professional photography.",
      image: "https://picsum.photos/id/250/400/300"
    },
    {
      id: 8,
      name: "Running Shoes",
      price: 2999,
      details: "Lightweight running shoes with extra comfort.",
      image: "https://picsum.photos/id/21/400/300"
    }
  ];
  

  return (
<>
<div  className=' h-screen  overflow-auto justify-around w-screen flex flex-wrap gap-2.5 bg-black p-[1vw]  '>
 {products.map((r)=>{
  return <Card  id={r} name={r.name} details={r.details} price={r.price} image={r.image} />
 })}


</div>
</>
  )
}

export default App
