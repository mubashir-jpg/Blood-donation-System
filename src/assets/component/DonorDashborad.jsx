import React, { useEffect, useState } from "react";
import UserAuth from "./UserAuth";
import Donorform from "./Donorform";
import { useNavigate } from "react-router-dom";

export default function DonorDashboard() {
  const navigate = useNavigate();
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDonors, setShowDonors] = useState(false); // start by showing donor cards

  const { http } = UserAuth();
 const toggleDonors = () => {
    // Toggle donors and hide the form when donors are shown
    setShowDonors(!showDonors);
  };
  // Fetch donors
  useEffect(() => {
    http
      .get("http://127.0.0.1:8000/api/getdata")
      .then((res) => {
        const data = Array.isArray(res.data[0]) ? res.data[0] : res.data;
        setDonors(data);
      })
      .catch((error) => console.log("Error fetching donors:", error))
      .finally(() => setLoading(false));
  }, []);

  // Logout function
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

  // Toggle between donor cards and form
  const handleToggle = () => {
    setShowDonors(!showDonors);
  };

  if (loading)
    return <p className="text-center mt-4 text-gray-500">Loading donors...</p>;

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold text-red-500 mb-6">
            Donor Portal
          </h2>
          <nav className="space-y-3">
            {/* Toggle Button */}
             <nav className="flex-1">
          <ul className="space-y-3">
            <li>
              <button
                onClick={handleToggle}
                className="w-full text-left hover:underline cursor-pointer"
              >
                {showDonors ? "Hide Available Donors" : "Show Available Donors"}
              </button>
            </li>
          </ul>
        </nav>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="w-full text-left text-white bg-red-500 hover:bg-red-600 py-2 px-4 rounded transition"
            >
              Logout
            </button>
          </nav>
        </div>
        <p className="text-gray-400 text-sm mt-auto">
          © 2025 Blood Donation System
        </p>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 space-y-8">
        <h1 className="text-3xl font-bold text-gray-700 mb-4">
          Blood Request
        </h1>

       {showDonors && (
          // Donor Cards Section
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {donors.length === 0 && (
              <p className="text-gray-500 col-span-full">No donors found.</p>
            )}

            {donors.slice(0, 7).map((donor) => (
              <div
                key={donor.id}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 duration-300"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-800">
                    {donor.patientname}
                  </h3>
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {donor.bloodgroup}
                  </span>
                </div>

                {/* Hospital & City */}
                <p className="text-gray-600 mb-2">
                  <span className="font-semibold">Hospital:</span>{" "}
                  {donor.hospitalname}
                </p>
                <p className="text-gray-600 mb-2">
                  <span className="font-semibold">City:</span> {donor.city}
                </p>

                {/* Notes */}
                {donor.notes && (
                  <p className="text-gray-700 mb-4">
                    <span className="font-semibold">Notes:</span> {donor.notes}
                  </p>
                )}

                {/* Blood Requests List */}
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    Blood Requests:
                  </h4>
                  <ul className="list-disc list-inside text-gray-700">
                    {(donor.bloodrequest || []).length > 0 ? (
                      donor.bloodrequest.map((donation) => (
                        <li key={donation.id}>
                          {donation.patientname} ({donation.bloodgroup}) -{" "}
                          {donation.city}
                        </li>
                      ))
                    ) : (
                      <li>No donations yet</li>
                    )}
                  </ul>
                </div>
              </div>
            ))}
          </section>
        ) }
          {!showDonors&&  <Donorform/>}
        
      </main>
    </div>
  );
}
