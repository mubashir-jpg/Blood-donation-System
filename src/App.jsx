import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './assets/Login';
import Register from './assets/component/Register';

import Admin from './assets/component/Role/Admin';
import RequestDashborad from './assets/component/Role/RequestDashborad';
import DonorDashborad from './assets/component/DonorDashborad';



function App() {


  return (
    <>
  
 <Routes>

  <Route path='/register' element={<Register/>}/>
  <Route path="/login" element={<Login />} />


  <Route path="/admin" element={
  
      <Admin />
 
  } />

  <Route path="/requestdashborad" element={
    
      <RequestDashborad  title="Donor penal"/>
    
  } />

  <Route path="/donordashborad" element={
  
      <DonorDashborad />
 
  } />
</Routes>

</>
  )
}

export default App;
