import React from 'react'

const Card = (id, name, details, im) => {
  console.log(name)
  return (
    <div className='flex flex-col  text-black  justify-between  w-[300px] opacity-80 hover:opacity-100  gap-2.5 rounded-2xl p-[15px] hover:scale-101  transition duration-300 bg-gray-300 hover:bg-gray-600 ' >
      <div className="leftaspect-square rounded-2xl  overflow-hidden ">
        <img className=' opacity-95 hover:opacity-100 ' src={id.image} alt="" />
      </div>
      <h1 className=' font-bold text-[25px] capitalize  text-black ' >{id.name} </h1>
      <p className='text-[15px] text-black '>{id.details}</p>
      <div className="boot flex  justify-between gap-3 items-center">
        <p className='text-[25px] font-extrabold text-black  '>{id.price}</p>
        <button className='bg-yellow-400 w-full hover:bg-yellow-500 text-black font-semibold
         px-4 py-2 rounded-md transition duration-200 uppercase active:scale-95 
         focus:outline-none focus:ring-2 focus:ring-yellow-500'>add to cart  </button>
      </div>

    </div>

  )
}

export default Card
