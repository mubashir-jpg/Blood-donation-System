import axios from "axios";
import { useState } from "react";

export default function UserAuth(){
  
   

   
    const gettoken = () =>{
        const storetoken = sessionStorage.getItem('token')
        const tokenstore = JSON.parse(storetoken)
        return tokenstore
    }

    const tokenuser = () => 
    {
        const storeuser = sessionStorage.getItem('user')
        const userstore = JSON.parse(storeuser)
        return userstore
    }
    const storerole = () => 
    {
        const userrole = sessionStorage.getItem('role')
        const storerole = JSON.parse(userrole)
        return storerole
    }
  
 const [token, settoken] = useState(gettoken());
    const [user, setuser] = useState(tokenuser());
    const [role, setrole] = useState(storerole());

      
 const savetoken = (user, token,role ) =>{
     sessionStorage.setItem('token' , JSON.stringify(token))
     sessionStorage.setItem('user', JSON.stringify(user))
         sessionStorage.setItem('role', JSON.stringify(role))

     settoken(token)
     setuser(user)
     setrole(role)

    }

const http = axios.create(
    {
        baseURL: "http://127.0.0.1:8000/api",
    headers:{
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
    }
    }
);
return{
    http,
    gettoken:savetoken,
    token,
    user,
    role
   
}

}