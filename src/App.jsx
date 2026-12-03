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
import FindDoctors from './Components/FindDoctors';
import MedicalRecords from './Components/MedicalRecords';
import Prescriptions from './Components/Prescriptions';
import PatientDashboardLayout from './layouts/PatientDashboardLayout';
import BookAppointment from './Components/BookAppointment';
import Vaccination from './Components/Vaccination';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctor-register" element={<DoctorRegister />} />
          <Route path="/patient-register" element={<UserRegister />} />
          <Route path="/staff-register" element={<StaffRegister />} />
          <Route path="/hospital-register" element={<HospitalRegister />} />
          <Route path="/login" element={<Login />} />
          <Route path="/patient-dashboard" element={<PatientDashboardLayout />}>
            <Route index element={<PatientDashboard />} />
            <Route path="/patient-dashboard/appointments" element={<MyAppointments />} />
            <Route path="/patient-dashboard/find-doctors" element={<FindDoctors />} />
            <Route path="/patient-dashboard/medical-records" element={<MedicalRecords />} />
            <Route path="/patient-dashboard/prescriptions" element={<Prescriptions />} />
            <Route path="/patient-dashboard/book-appointment" element={<BookAppointment />}/>
            <Route path="/patient-dashboard/vaccination" element={<Vaccination />}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App