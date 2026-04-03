import React from 'react'

function Calls() {

    const callsData=[
        {
            id:"CALL001",
            customername:"Rahul Sharma",
            phone:9988877665,
            product:"washing machine",
            problem:"not spinning",
            status:"pending",
            engineer:"not Assigned",
            date:"30-03-2026",
        },
        {
            id:"CALL002",
            customername:"Ishitha Sharma",
            phone:9123412245,
            product:"fridge",
            problem:"compressor",
            status:"pending",
            engineer:"not Assigned",
            date:"30-03-2026",

        },


    ];
  return (
    <div>
        <h1 className="text-2xl font-bold mb-4">Calls</h1>
        <div className="flex justify-end p-4">
  <input
    type="text"
    placeholder="Search..."
    className="border p-2 rounded-md w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
  />
</div>
        <table className="w-full bg-white shadow-md rounded-lg">
            <thead className="bg-gray-200">
                
                <tr>
                    <th className="p-2">id</th>
                    <th className="p-2">customername</th>
                    <th className="p-2">phone</th>
                    <th className="p-2">product</th>
                    <th className="p-2">problem</th>
                    <th className="p-2">status</th>
                    <th className="p-2">engineer</th>
                    <th className="p-2">date</th>
                </tr>
            </thead>
            <tbody>
                {callsData.map((call)=> (
                    <tr key={call.id} className="text-center border-t">
                        <td className='p-2'>{call.id}</td>
                        <td className='p-2'>{call.customername}</td>
                        <td className='p-2'>{call.phone}</td>
                        <td className='p-2'>{call.product}</td>
                        <td className='p-2'>{call.problem}</td>
                        <td className='p-2'>{call.status}</td>
                        <td className='p-2'>{call.engineer}</td>
                        <td className='p-2'>{call.date}</td>

                    </tr>

                ))}
            </tbody>
        </table>
        </div>
  )
}

export default Calls