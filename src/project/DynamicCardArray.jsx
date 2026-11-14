// Create dynamic product cards from an array.

import React from 'react'

const DynamicCard = ({name,price})=>{
    return (
        <div style={{ border: "1px solid black",backgroundColor:"white", padding:"10px" }}>
            <p>{name}</p>
            <p>{price}</p>
        </div>
    )
}

const DynamicCardArray = () => {
    
    const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 2000 }
    ];


  return (
    <div>
      {
        products.map((items)=>{
            return (
                <DynamicCard key={items.id} name={items.name} price={items.price}/>
            )
        })
      }
    </div>
  )
}

export default DynamicCardArray
