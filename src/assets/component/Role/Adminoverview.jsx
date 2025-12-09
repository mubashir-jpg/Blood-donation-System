import React, { useState, useEffect } from "react";
import UserAuth from "../UserAuth";
import { FaUserAlt, FaHeartbeat, FaClock, FaCheckCircle, FaHourglassHalf } from "react-icons/fa";

function AdminOverview() {
  const { http } = UserAuth();

  const [donorData, setDonorData] = useState([]);
  const [requestData, setRequestData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [summary, setSummary] = useState({
    totalRequests: 0,
    totalDonors: 0,
    pending: 0,
    complete: 0,
    active: 0,
    last4Days: 0,
  });

  const calculateRequestSummary = (data) => {
    const today = new Date();
    const fourDaysAgo = new Date();
    fourDaysAgo.setDate(today.getDate() - 4);

    const pending = data.filter(r => r.status === "pending").length;
    const complete = data.filter(r => r.status === "complete").length;
    const active = data.filter(r => r.status === "active").length;
    const last4Days = data.filter(r => {
      const date = new Date(r.created_at);
      return date >= fourDaysAgo;
    }).length;

    setSummary(prev => ({
      ...prev,
      totalRequests: data.length,
      pending,
      complete,
      active,
      last4Days,
    }));
  };

  const fetchRequestData = async () => {
    setLoading(true);
    try {
      const res = await http.get("http://127.0.0.1:8000/api/requestdata");
      const data = Array.isArray(res.data[0]) ? res.data[0] : res.data;
      setRequestData(data);
      calculateRequestSummary(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const fetchDonorData = async () => {
    setLoading(true);
    try {
      const res = await http.get("http://127.0.0.1:8000/api/donationdata");
      const data = Array.isArray(res.data[0]) ? res.data[0] : res.data;
      setDonorData(data);
      setSummary(prev => ({ ...prev, totalDonors: data.length }));
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRequestData();
    fetchDonorData();
  }, []);

  if (loading) {
    return <p className="text-center mt-10 text-gray-500">Loading...</p>;
  }

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

      {/* Total Requests */}
      <div className="bg-white shadow-lg rounded-lg p-6 flex items-center hover:shadow-xl transition">
        <div className="text-red-500 text-3xl mr-4">
          <FaHeartbeat />
        </div>
        <div>
          <p className="text-gray-500 text-sm">Total Requests</p>
          <p className="text-2xl font-bold">{summary.totalRequests}</p>
        </div>
      </div>

      {/* Total Donors */}
      <div className="bg-white shadow-lg rounded-lg p-6 flex items-center hover:shadow-xl transition">
        <div className="text-green-500 text-3xl mr-4">
          <FaUserAlt />
        </div>
        <div>
          <p className="text-gray-500 text-sm">Total Donors</p>
          <p className="text-2xl font-bold">{summary.totalDonors}</p>
        </div>
      </div>

      {/* Pending */}
      <div className="bg-white shadow-lg rounded-lg p-6 flex items-center hover:shadow-xl transition">
        <div className="text-yellow-500 text-3xl mr-4">
          <FaHourglassHalf />
        </div>
        <div>
          <p className="text-gray-500 text-sm">Pending</p>
          <p className="text-2xl font-bold">{summary.pending}</p>
        </div>
      </div>

      {/* Complete */}
      <div className="bg-white shadow-lg rounded-lg p-6 flex items-center hover:shadow-xl transition">
        <div className="text-blue-500 text-3xl mr-4">
          <FaCheckCircle />
        </div>
        <div>
          <p className="text-gray-500 text-sm">Complete</p>
          <p className="text-2xl font-bold">{summary.complete}</p>
        </div>
      </div>

      {/* Active */}
      <div className="bg-white shadow-lg rounded-lg p-6 flex items-center hover:shadow-xl transition">
        <div className="text-purple-500 text-3xl mr-4">
          <FaHeartbeat />
        </div>
        <div>
          <p className="text-gray-500 text-sm">Active</p>
          <p className="text-2xl font-bold">{summary.active}</p>
        </div>
      </div>

      {/* Last 4 Days */}
      <div className="bg-white shadow-lg rounded-lg p-6 flex items-center hover:shadow-xl transition">
        <div className="text-orange-500 text-3xl mr-4">
          <FaClock />
        </div>
        <div>
          <p className="text-gray-500 text-sm">Last 4 Days</p>
          <p className="text-2xl font-bold">{summary.last4Days}</p>
        </div>
      </div>

    </div>
  );
}

export default AdminOverview;
