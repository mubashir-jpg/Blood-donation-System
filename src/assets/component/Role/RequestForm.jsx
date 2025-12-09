import React, { useState } from 'react';
import UserAuth from '../UserAuth';

function RequestForm() {
  const [data, setData] = useState(null);
  const [patientname, setPatientName] = useState("");
  const [hospitalname, setHospitalName] = useState("");
  const [bloodgroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");

  const { http } = UserAuth();

  const handleSubmit = (e) => {
    e.preventDefault();

    http
      .post("http://127.0.0.1:8000/api/bloodrequest", {
        patientname,
        hospitalname,
        bloodgroup,
        city,
        notes,
      })
      .then((res) => {
        alert('Request submitted');
        setData(res.data);
        setPatientName("");
        setHospitalName("");
        setBloodGroup("");
        setCity("");
        setNotes("");
      })
      .catch((err) => {
        console.log("Error:", err.response?.data || err);
      });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-3xl mx-auto mt-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center md:text-left">
        Request Blood
      </h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          name="patient_name"
          value={patientname}
          onChange={(e) => setPatientName(e.target.value)}
          placeholder="Patient Name"
          className="border p-2 rounded w-full focus:ring-2 focus:ring-red-400 outline-none"
          required
        />

        <input
          type="text"
          name="hospital_name"
          value={hospitalname}
          onChange={(e) => setHospitalName(e.target.value)}
          placeholder="Hospital Name"
          className="border p-2 rounded w-full focus:ring-2 focus:ring-red-400 outline-none"
          required
        />

        <select
          name="blood_group"
          value={bloodgroup}
          onChange={(e) => setBloodGroup(e.target.value)}
          className="border p-2 rounded w-full focus:ring-2 focus:ring-red-400 outline-none"
          required
        >
          <option value="">Select Blood Group</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
        </select>

        <input
          type="text"
          name="city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="City"
          className="border p-2 rounded w-full focus:ring-2 focus:ring-red-400 outline-none"
          required
        />

        <textarea
          name="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Additional Notes"
          className="border p-2 rounded w-full sm:col-span-2 focus:ring-2 focus:ring-red-400 outline-none"
          rows="3"
        />

        <button
          type="submit"
          className="bg-red-500 text-white py-2 rounded w-full sm:col-span-2 hover:bg-red-600 transition"
        >
          Submit Request
        </button>
      </form>
    </div>
  );
}

export default RequestForm;
