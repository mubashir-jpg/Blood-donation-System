import React, { useState } from "react";
import { Link } from "react-router-dom";
import UserAuth from "./UserAuth";
import Navbar from "./Role/Navbar";

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [city, setCity] = useState('');
  const [role, setRole] = useState('user');
  const { http } = UserAuth();
  const [Error, setError] = useState('');

  const formhandle = async (e) => {
    e.preventDefault();
    try {
      const res = await http.post('/register', { name, email, password, city, role });
      console.log(res.data);

      setError('');
      alert('Account created successfully!');

      setName('');
      setEmail('');
      setPassword('');
      setCity('');
      setRole('user');
    } catch (err) {
      if (err.response?.status === 422) {
        const firstError = Object.values(err.response.data.errors)[0][0];
        setError(firstError);
      } else {
        setError('Registration failed: ' + (err.response?.data?.message || err.message));
      }
    }
  };

  return (
    <>
   

    
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

        
        <div className="w-full max-w-sm bg-white rounded-xl shadow-md p-6">

          <h2 className="text-xl font-semibold text-center text-gray-800 mb-4">
            Register Account
          </h2>

          {Error && (
            <p className="text-red-500 text-center text-sm mb-3">{Error}</p>
          )}

          <form className="space-y-3" onSubmit={formhandle}>
   
            <div>
              <label className="block text-gray-600 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                placeholder="Enter your email"
              />
            </div>

           
            <div>
              <label className="block text-gray-600 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                placeholder="Enter your password"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-1">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                placeholder="Enter your city"
              />
            </div>

           
            <div>
              <label className="block text-gray-600 mb-1">Select Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="user">User</option>
                <option value="donor">Donor</option> 
                <option value="admin">Admin</option>
              </select>
            </div>

           
            <button
              type="submit"
              className="w-full hover:font-bold bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg py-2 text-sm"
            >
              Register
            </button>

          
            <p className="text-center text-gray-600 text-sm mt-2">
              Already have an account?{" "}
              <Link to="/login" className="text-indigo-500 hover:underline">
                Login
              </Link>
            </p>

          </form>

        </div>
      </div>
    </>
  );
}


