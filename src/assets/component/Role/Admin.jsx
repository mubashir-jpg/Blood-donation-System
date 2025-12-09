import React, { useState, useEffect } from "react";
import UserAuth from "../UserAuth";
import Adminoverview from "./Adminoverview";
import { useNavigate } from "react-router-dom";

function Admin() {
  const { http } = UserAuth();

  const [donorData, setDonorData] = useState([]);
  const [requestData, setRequestData] = useState([]);
  const [show, setShow] = useState(""); // '', 'request', 'donor', 'view', 'donorview'
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState(null); // selected request
  const [donorview, setDonorview] = useState(null); // selected donor

  const [compatibleDonors, setCompatibleDonors] = useState([]);
  const [selectedDonor, setSelectedDonor] = useState(null);
const  navigate = useNavigate()
  // Fetch all requests
  const fetchRequestData = async () => {
    setLoading(true);
    setView(null);
    setDonorview(null);
    try {
      const res = await http.get("http://127.0.0.1:8000/api/requestdata");
      const data = Array.isArray(res.data[0]) ? res.data[0] : res.data;
      setRequestData(data);
      setShow("request");
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  // Fetch all donors
  const fetchDonorData = async () => {
    setLoading(true);
    setView(null);
    setDonorview(null);
    try {
      const res = await http.get("http://127.0.0.1:8000/api/donationdata");
      const data = Array.isArray(res.data[0]) ? res.data[0] : res.data;
      setDonorData(data);
      setShow("donor");
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  // Fetch single request
  const openview = async (id) => {
    try {
      const res = await http.get(`http://127.0.0.1:8000/api/singledata/${id}`);
      setView(res.data);
      setShow("view");
      setCompatibleDonors([]);
      setSelectedDonor(null);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch single donor
  const donationview = async (id) => {
    try {
      const res = await http.get(`http://127.0.0.1:8000/api/donorget/${id}`);
      setDonorview(res.data);
      setShow("donorview");
    } catch (err) {
      console.error(err);
    }
  };
    const handleLogout = async () => {
    try {
      await http.post("http://127.0.0.1:8000/api/logout");
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");
      sessionStorage.removeItem("role");
      alert("Logged out successfully!");
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  // // Fetch compatible donors for a request
  // const fetchCompatibleDonors = async (bloodgroup) => {
  //   try {
  //     const res = await http.get(`http://127.0.0.1:8000/api/compatible-donors/${bloodgroup}`);
  //     setCompatibleDonors(res.data);
  //     setSelectedDonor(null);
      
  //   } catch (err) {
  //     console.error(err);
  //   }
  // };

  // // Assign donor to a request
  // const assignDonor = async (requestId) => {
    
  //    console.log("Request ID:", requestId),
  //         console.log("Selected Donor:", selectedDonor)
  //   if (!selectedDonor) {
  //     alert("Select a donor first");
  //     return;
  //   }
  //   try {
  //     await http.post("http://127.0.0.1:8000/api/assign-donor", {
  //       request_id: requestId,
  //       donor_id: selectedDonor.id,
         
  //     });
  //     alert("Donor assigned successfully!");
  //     setCompatibleDonors([]);
  //     setSelectedDonor(null);
  //     setView(null);
  //     fetchRequestData();
  //     fetchDonorData();
  
  //   } catch (err) {
  //     console.error(err);
  //     alert("Error assigning donor");
        
  //   }
  // };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-red-900 text-white p-6 flex flex-col">
        <h1 className="text-2xl font-bold mb-6">Admin Panel</h1>

        <nav className="flex-1">
          <button
            onClick={fetchRequestData}
            className="mt-4 w-full py-2 bg-white text-red-500 rounded hover:bg-gray-200 hover:text-black transition"
          >
            Blood Requests
          </button>

          <button
            onClick={fetchDonorData}
            className="mt-4 w-full py-2 bg-white text-red-500 rounded hover:bg-gray-200 hover:text-black transition"
          >
            Donor Requests
          </button>
        </nav>
 
        <button 
        onClick={handleLogout}
        className="mt-6 w-full py-2 bg-white text-red-500 rounded hover:bg-gray-200 transition">
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {loading && <p className="text-center text-gray-500 mt-10">Loading...</p>}

        {/* Overview */}
        {!loading && show === "" && <Adminoverview />}

        {/* Blood Requests Table */}
        {!loading && show === "request" && (
          <div>
            <h1 className="text-2xl font-bold text-center mb-4 text-red-700">
              Blood Request Table
            </h1>
            <table className="w-full bg-white rounded shadow">
              <thead className="bg-red-600 text-white">
                <tr>
                  <th className="p-2">ID</th>
                  <th className="p-2">Patient</th>
                  <th className="p-2">Hospital</th>
                  <th className="p-2">Blood Group</th>
                  <th className="p-2">City</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {requestData.map((req) => (
                  <tr key={req.id} className="border-b text-center">
                    <td className="p-2">{req.id}</td>
                    <td className="p-2">{req.patientname}</td>
                    <td className="p-2">{req.hospitalname}</td>
                    <td className="p-2">{req.bloodgroup}</td>
                    <td className="p-2">{req.city}</td>
                    <td className="p-2">{req.status}</td>
                    <td className="p-2">
                      <button
                        onClick={() => openview(req.id)}
                        className="bg-blue-400 cursor-pointer hover:bg-blue-600 text-white font-semibold py-1 px-3 rounded-md shadow transition duration-200"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Single Request Card */}
        {!loading && show === "view" && view && (
          <div className="mt-6 p-6 bg-white rounded shadow-md max-w-md mx-auto">
            <h1 className="text-2xl font-bold text-center mb-4 text-red-700">
              {view.patientname}
            </h1>
            <p><strong>Hospital:</strong> {view.hospitalname}</p>
            <p><strong>Blood Group:</strong> {view.bloodgroup}</p>
            <p><strong>City:</strong> {view.city}</p>
            <p><strong>Status:</strong> {view.status}</p>

            <div className="flex justify-center mt-4 gap-2">
              <button
                onClick={() => { setView(null); setShow("request"); }}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Back
              </button>
              <button
                // onClick={() => fetchCompatibleDonors(view.bloodgroup)}
                className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
              >
                Assign Donor
              </button>
            </div>

            {/* Compatible Donors Dropdown */}
            {compatibleDonors.length > 0 && (
              <div className="mt-4">
                <select
                  className="border p-2 rounded w-full"
                  onChange={(e) => setSelectedDonor(JSON.parse(e.target.value))}
                >
                  <option value="">-- Select Donor --</option>
                  {compatibleDonors.map(donor => (
                    <option key={donor.id} value={JSON.stringify(donor)}>
                      {donor.PatientName} ({donor.bloodgroup})
                    </option>
                  ))}
                </select>
                <button
                  // onClick={() => assignDonor(view.id)}
                  disabled={!selectedDonor}
                  className="mt-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Assign
                </button>
              </div>
            )}
          </div>
        )}

        {/* Donor Table */}
        {!loading && show === "donor" && (
          <div>
            <h1 className="text-2xl text-center font-bold mb-4 text-green-700">Blood Donor Table</h1>
            <table className="w-full bg-white rounded shadow">
              <thead className="bg-red-600 text-white">
                <tr>
                  <th className="p-2">ID</th>
                  <th className="p-2">Patient</th>
                  <th className="p-2">Hospital</th>
                  <th className="p-2">Blood Group</th>
                  <th className="p-2">Date</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Notes</th>
                  <th className="p-2">View</th>
                </tr>
              </thead>
              <tbody>
                {donorData.map((donor) => (
                  <tr key={donor.id} className="border-b text-center">
                    <td className="p-2">{donor.id}</td>
                    <td className="p-2">{donor.PatientName}</td>
                    <td className="p-2">{donor.hospitalname}</td>
                    <td className="p-2">{donor.bloodgroup}</td>
                    <td className="p-2">{donor.date}</td>
                    <td className="p-2">{donor.status}</td>
                    <td className="p-2">{donor.notes || "N/A"}</td>
                    <td>
                      <button
                        onClick={() => donationview(donor.id)}
                        className="bg-blue-400 cursor-pointer hover:bg-blue-600 text-white font-semibold py-1 px-3 rounded-md shadow transition duration-200"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Single Donor Card */}
        {!loading && show === "donorview" && donorview && (
          <div className="mt-6 p-6 bg-white rounded shadow-md max-w-md mx-auto">
            <h1 className="text-2xl font-bold text-center mb-4 text-green-700">
              {donorview.PatientName}
            </h1>
            <p><strong>Hospital:</strong> {donorview.hospitalname}</p>
            <p><strong>Blood Group:</strong> {donorview.bloodgroup}</p>
            <p><strong>Date:</strong> {donorview.date}</p>
            <p><strong>Status:</strong> {donorview.status}</p>
            <p><strong>Notes:</strong> {donorview.notes || "N/A"}</p>
            <button
              onClick={() => { setDonorview(null); setShow("donor"); }}
              className="mt-4 bg-blue-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Back to Table
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default Admin;
