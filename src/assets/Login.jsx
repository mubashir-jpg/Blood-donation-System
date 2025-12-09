import React, {  useState } from "react";
import UserAuth from "./component/UserAuth";
import { useNavigate } from "react-router-dom";
import Navbar from "./component/Role/Navbar";




export default function Login() {
  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');
 

  const {http,gettoken, } = UserAuth();
 const navigator = useNavigate();
   const formhandle = async (e) => {
    e.preventDefault();

 
   http.post('/login', {email, password}).then((res)=>{

         gettoken(res.data.user, res.data.token, res.data.role)
         const role =res.data.role
         console.log(res.data.role)
         
  
         if( role=== 'user') {
   return navigator('/requestdashborad')
         }
         else 
          if(role === 'donor'){
            return navigator('/donordashborad')
          }

          else{
            return navigator('/admin')
          }
   })
   
  
     
  }


  
  return (
    <>  
    <Navbar/>
      <div className="min-h-11/12  flex items-center justify-center bg-gray-100">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 mt-5">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">Login Account</h2>

        <form  onSubmit={formhandle} className="space-y-4">
          <div>
            <label className="block text-gray-600 mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e)=>setemail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e)=>setpassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="Enter your password"
            />
          </div>

          {/* <div>
            <label className="block text-gray-600 mb-1">Select Role</label>
            <select
            value={role}
            onChange={(e)=>setrole(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="user">User</option>
              <option value="donor">Donor</option>
              <option value="admin">Admin</option>
            </select>
          </div> */}

          <button
            type="submit"
           
            className="w-full cursor-pointer hover:font-bold bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg py-2 transition duration-200"
          >
            Login
          </button>
        </form>
      </div>
    </div>
    </>

  );
}
