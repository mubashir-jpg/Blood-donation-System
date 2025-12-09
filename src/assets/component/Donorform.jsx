import React, { useState } from "react";
import UserAuth from "./UserAuth";

function Donorform() {
  const { http } = UserAuth();

  const [formData, setFormData] = useState({
    patient_name: "",
    hospital_name: "",
    blood_group: "",
    donation_date: "",
    notes: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    http
      .post("http://127.0.0.1:8000/api/donate", formData)
      .then(() => {
        alert("Donation request submitted successfully!");
        setFormData({
          patient_name: "",
          hospital_name: "",
          blood_group: "",
          donation_date: "",
          notes: "",
        });
      })
      .catch((error) => console.log("Error submitting donation:", error));
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-3xl mx-auto mt-8">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        Submit Blood Donation
      </h2>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <div>
          <label className="block text-gray-600 mb-1">Patient Name</label>
          <input
            type="text"
            name="patient_name"
            value={formData.patient_name}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-400 outline-none"
            placeholder="Enter patient name"
            required
          />
        </div>
        <div>
          <label className="block text-gray-600 mb-1">Hospital Name</label>
          <input
            type="text"
            name="hospital_name"
            value={formData.hospital_name}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-400 outline-none"
            placeholder="Enter hospital name"
            required
          />
        </div>
        <div>
          <label className="block text-gray-600 mb-1">Blood Group</label>
          <select
            name="blood_group"
            value={formData.blood_group}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-400 outline-none"
            required
          >
            <option value="">Select</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>
        </div>
        <div>
          <label className="block text-gray-600 mb-1">Donation Date</label>
          <input
            type="date"
            name="donation_date"
            value={formData.donation_date}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-400 outline-none"
            required
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-gray-600 mb-1">Additional Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-400 outline-none"
            rows="3"
            placeholder="Write any additional notes..."
          />
        </div>
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full cursor-pointer bg-red-500 hover:bg-red-600 text-white font-medium py-2 rounded-lg transition"
          >
            Submit Donation
          </button>
        </div>
      </form>
    </div>
  );
}

export default Donorform;
