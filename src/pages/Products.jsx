import React from "react";

function Products() {
  const products=[
    {
      id:1,
      title:"Hp Laptop",
      brand:"HP",
      price:450000,
      category:"Laptop",

    },
    {
    id: 2,
    title: "OnePlus 11",
    brand: "OnePlus",
    price: 60000,
    category: "Mobile"
  },
  {
    id: 3,
    title: "Samsung Smart TV",
    brand: "Samsung",
    price: 40000,
    category: "Electronics"
  },
   {
    id: 4,
    title: "Sony LED TV",
    brand: "Sony",
    price: 50000,
    category: "Electronics"
  },
  {
    id: 5,
    title: "Lenovo ThinkPad",
    brand: "Lenovo",
    price: 75000,
    category: "Laptop"
  },
  {
    id: 6,
    title: "Asus ROG Laptop",
    brand: "Asus",
    price: 85000,
    category: "Laptop"
  }
  ]
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <p>Products list will be shown here</p>
      <table className="w-full bg-white rounded-lg shadow-md overflow-hiddenu">
        <thead>
          <tr className="bg-gray-200 text-black text-left">
            <th className="p-4">ID</th>
            <th className="p-4">Title</th>
            <th className="p-4">Brand</th>
            <th className="p-4">Price</th>
            <th className="p-4">Category</th>


          </tr>

        </thead>
        <tbody>
          {products.map((item)=>(
            <tr key={item.id} className="text-center border-t">
              <td className="p-4">{item.id}</td>
              <td className="p-4">{item.title}</td>
              <td className="p-4">{item.brand}</td>
              <td className="p-4">{item.price}</td>
              <td className="p-4">{item.category}</td>
              
            </tr>



          ))}


        </tbody>

      </table>

    </div>
  );
}

export default Products;