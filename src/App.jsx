import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Home from './Components/Home';
import DoctorRegister from './Components/DoctorRegister';
import UserRegister from './Components/UserRegister';
import StaffRegister from './Components/StaffRegister';
import HospitalRegister from './Components/HospitalRegister';
import Login from './Components/Login';

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/doctor-register" element={<DoctorRegister />}/>
        <Route path="/patient-register" element={<UserRegister />}/>
        <Route path="/staff-register" element={<StaffRegister />}/>
        <Route path="/hospital-register" element={<HospitalRegister />}/>
        <Route path="/login" element={<Login />}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App