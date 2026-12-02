import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Home from './Components/Home';
import DoctorRegister from './Components/DoctorRegister';
import UserRegister from './Components/UserRegister';
import StaffRegister from './Components/StaffRegister';
import HospitalRegister from './Components/HospitalRegister';
import Login from './Components/Login';
import PatientDashboard from './Components/PatientDashboard';
import MyAppointments from './Components/MyAppointments';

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
        <Route path="/patient-dashboard" element={<PatientDashboard />}/>
        <Route path="/patient-dashboard/appointments" element={<MyAppointments />}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App