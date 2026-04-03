import React, { useEffect, useState } from "react";
import axios from "axios";

function Engineer() {
  const [engineers, setEngineers] = useState([]);

 useEffect(()=>{
  axios.get("https://jsonplaceholder.typicode.com/users")
  .then((res)=>{
    setEngineers(res.data)
    console.log(res.data)
  })
  .catch((err)=>{
    console.log(err)

  });
 },[]);
  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-6 text-center">  
        Engineers
      </h1>

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-md overflow-hiddenu">
          
          <thead >
            <tr className="bg-gray-200 text-black text-left ">
              
              <th className="p-4 ">Name</th>
              <th className="p-4 ">Email</th>
              <th className="p-4">Phone Number</th>
              
            </tr>
          </thead>  

          <tbody>
           {engineers.map((data)=>(
            <tr key={data.id} className="border-b"> 
            
              <td className="p-4">{data.name}</td>
              <td className="p-4">{data.email}</td>
              <td className="p-4">{data.phone}</td>
              
            </tr>
           ))}
            

            
          </tbody>

 

        </table>
      </div>
    </div>
  );
}

export default Engineer;



  // useEffect(() => {
  //   axios
  //     .get("https://jsonplaceholder.typicode.com/users")
  //     .then((res) => {
  //       setEngineers(res.data);
  //       console.log(res.data);
        
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //     });
  // }, []);


//  <tbody>
//     {engineers.map((data)=>(
//       <tr>
//         <td>{data.id}</td>
//         <td>{data.name}</td>
//         <td>{data.phone}</td>
//       </tr>
//     ))}
   
//   </tbody>




