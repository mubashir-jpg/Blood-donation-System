import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserAuth from "../UserAuth";
import RequestForm from "./RequestForm";

export default function RequestDashborad({ title }) {
  const [donors, setDonors] = useState([]);
  const [showDonors, setShowDonors] = useState(false);
  const [loading, setLoading] = useState(true);

  const { http } = UserAuth();
  const navigate = useNavigate();

  // Fetch donors
  useEffect(() => {
    http
      .get("http://127.0.0.1:8000/api/donatores")
      .then((res) => {
        const data = Array.isArray(res.data[0]) ? res.data[0] : res.data;
        setDonors(data);
      })
      .catch((err) => console.log("Error fetching donors:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = async () => {
    await http.post("http://127.0.0.1:8000/api/logout");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("role");
    alert("Logged out successfully!");
    navigate("/login");
  };

  const toggleDonors = () => {
    setShowDonors(!showDonors);
  };

  if (loading) return <p className="text-center mt-4 text-gray-500">Loading requests...</p>;

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-red-500 text-white p-6 flex flex-col md:flex-shrink-0">
        <h1 className="text-2xl font-bold mb-6">Request Panel</h1>
        <nav className="flex-1">
          <ul className="space-y-3">
            <li>
              <button
                onClick={toggleDonors}
                className="cursor-pointer bg-white text-red-500 py-2 rounded hover:bg-gray"
              >
                {showDonors ? "Hide Available Donors" : "Show Available Donors"}
              </button>
            </li>
          </ul>
        </nav>
        <button
          onClick={handleLogout}
          className="mt-6 md:mt-auto cursor-pointer bg-white text-red-500 py-2 rounded hover:bg-gray-200 transition"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 space-y-8">
        <h1 className="text-3xl font-bold text-gray-700 text-center">{title}</h1>

        {/* Available Donors */}
        {showDonors && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {donors.length > 0 ? (
              donors.map((donor) => (
                <div
                  key={donor.id}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 duration-300 border-l-8 border-red-500 p-5 flex flex-col justify-between"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-3 flex-wrap">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800">
                      {donor.PatientName}
                    </h3>
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold mt-2 sm:mt-0">
                      {donor.bloodgroup}
                    </span>
                  </div>

                  {/* Hospital and Date */}
                  <p className="text-gray-600 mb-1">
                    <span className="font-semibold">Hospital:</span> {donor.hospitalname}
                  </p>
                  <p className="text-gray-600 mb-1">
                    <span className="font-semibold">Date:</span> {donor.date}
                  </p>

                  {/* Status */}
                  <p
                    className={`mb-2 font-semibold ${
                      donor.status === "Available"
                        ? "text-green-600"
                        : "text-gray-500"
                    }`}
                  >
                    Status: {donor.status}
                  </p>

                  {/* Optional Notes */}
                  {donor.notes && (
                    <p className="text-gray-700 mt-2 break-words">
                      <span className="font-semibold">Notes:</span> {donor.notes}
                    </p>
                  )}
                </div>
              ))
            ) : (
              <p className="text-gray-500 col-span-full text-center">
                No donors available.
              </p>
            )}
          </div>
        )}

        {/* Blood Request Form */}
        {!showDonors && <RequestForm title="Request Form" />}
      </main>
    </div>
  );
}
