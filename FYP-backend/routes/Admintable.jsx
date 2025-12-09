import React, { useEffect, useState } from 'react'
import UserAuth from '../../src/assets/component/UserAuth';

function Admintable() {
    const [data, setdata] = useState([]);
    const [loading, setLoading] = useState(false);
    
  const {http} = UserAuth();
  useEffect(()=>{
      http.get('tabledata').then((res)=>{
        setdata(res.data)
        setLoading(false)
      })
  })
         
  
     if (loading)
    return <p className="text-center mt-4 text-gray-500">Loading donors...</p>;
  return (
  <>
  {data.map((item) => (
  <div
    key={item.id}
    className="bg-white p-4 rounded shadow hover:shadow-lg transition"
  >
    {/* Request Card */}
    {item.city && (
      <>
        <h2 className="font-bold text-lg">{item.patientname}</h2>
        <p>Hospital: {item.hospitalname}</p>
        <p>Blood Group: {item.bloodgroup}</p>
        <p>City: {item.city}</p>
        <p>Status: {item.status}</p>
      </>
    )}

    {/* Donor Card */}
    {/* {item.notes && (
      <>
        <h2 className="font-bold text-lg">{item.patientname}</h2>
        <p>Hospital: {item.hospitalname}</p>
        <p>Blood Group: {item.bloodgroup}</p>
        <p>Date: {item.date}</p>
        <p>Status: {item.status}</p>
        <p>Notes: {item.notes}</p>
      </>
    )} */}
  </div>
))}


  </>
  )
}

export default Admintable