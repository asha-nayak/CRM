import React from "react";

function Customers() {
  const customers=[
    {
      id:1,
      name:"mayuri",
      email:"mayuri@gmail.ccom",
      contactNumber:9976541213,
    },
    {
      id:1,
      name:"maya",
      email:"maya@gmail.ccom",
      contactNumber:9876546213,
    },

    {
      id:1,
      name:"manya",
      email:"manya@gmail.ccom",
      contactNumber:9576546213,
    },
    {
      id:1,
      name:"malavika",
      email:"malavika@gmail.ccom",
      contactNumber:8976546213,
    },
  ]
  return (
    <div>

      <h1 className="text-2xl font-bold mb-4">Customers</h1>

      
      <p>Customers data will be shown here</p>

<table className="w-full bg-white rounded-lg shadow-md overflow-hiddenu">
  <thead className="bg-gray-500">
    <tr>
      <th className="p-4">Id</th>
      <th className="p-4">name</th>
      <th className="p-4">email</th>
      <th className="p-4">contactNumber</th>
    </tr>

  </thead>
  <tbody>
    {customers.map((data)=>(
      <tr key={data.id} className="text-center border-b">
        <td className="p-4">{data.id}</td>
        <td className="p-4">{data.name}</td>
        <td className="p-4">{data.email}</td>
        <td className="p-4">{data.contactNumber}</td>
      </tr>

    ))}
  </tbody>



</table>

    </div>
  );
}

export default Customers;