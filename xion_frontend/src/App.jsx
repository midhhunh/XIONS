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
import Notifications from './Components/Notifications';
import MyProfile from './Components/MyProfile';
import DoctorDashboardLayout from './Components/Doctor/DoctorDashboardLayout';
import DoctorDashboard from './Components/Doctor/DoctorDashboard';
import DMyAppointments from './Components/Doctor/DMyAppointments';
import DPatientManagement from './Components/Doctor/DPatientManagement';
import DMySchedule from './Components/Doctor/DMySchedule';
import DLeaveManagement from './Components/Doctor/DLeaveManagement';
import DPrescriptions from './Components/Doctor/DPrescriptions';
import DMedicalRecords from './Components/Doctor/DMedicalRecords';
import DMyProfile from './Components/Doctor/DMyProfile';
import DNotifications from './Components/Doctor/DNotifications';
import HospitalDashboardLayout from './Components/Hospital/HospitalDashboardLayout';
import HDashboard from './Components/Hospital/HDashboard';
import HDepartments from './Components/Hospital/HDepartments';
import HDoctors from './Components/Hospital/HDoctors';
import HStaff from './Components/Hospital/HStaff';
import HPatients from './Components/Hospital/HPatients';
import HAppointments from './Components/Hospital/HAppointments';
import HSchedules from './Components/Hospital/HSchedules';
import HLeaves from './Components/Hospital/HLeaves';
import HReports from './Components/Hospital/HReports';
import HNotifications from './Components/Hospital/HNotifications';
import HProfile from './Components/Hospital/HProfile';
import StaffDashboardLayout from './Components/Staff/StaffDashboardLayout';
import StaffDashboard from './Components/Staff/StaffDashboard';
import PatientRegister from './Components/Staff/PatientRegister';
import PatientManagement from './Components/Staff/PatientManagement';
import StaffAppointments from './Components/Staff/StaffAppointments';
import StaffDoctor from './Components/Staff/StaffDoctor';
import StaffSchedules from './Components/Staff/StaffSchedules';
import StaffNotifications from './Components/Staff/StaffNotifications';
import StaffProfile from './Components/Staff/StaffProfile';
import HospitalLogin from './Components/HospitalLogin';
import HospitalForgotPassword from './Components/Hospital/HospitalForgotPassword';
import HospitalVerifyOtp from './Components/Hospital/HospitalVerifyOtp';
import HospitalResetPassword from './Components/Hospital/HospitalResetPassword';
import HospitalProtectedRoute from './Components/Hospital/HospitalProtectedRoute';
import ForgotPassword from './Components/ForgotPassword';
import ProtectedRoute from './Components/ProtectedRoute';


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
          <Route path='/forgot-password' element={<ForgotPassword />} />
          <Route path="/hospital-login" element={<HospitalLogin />} />
          <Route path="/hospital/forgot-password" element={<HospitalForgotPassword />} />
          <Route path="/hospital/verify-otp" element={<HospitalVerifyOtp />} />
          <Route path="/hospital/reset-password" element={<HospitalResetPassword />} />
          <Route element={<ProtectedRoute allowedRole="patient" />}>
            <Route path="/patient-dashboard" element={<PatientDashboardLayout />}>
              <Route index element={<PatientDashboard />} />
              <Route path="/patient-dashboard/appointments" element={<MyAppointments />} />
              <Route path="/patient-dashboard/find-doctors" element={<FindDoctors />} />
              <Route path="/patient-dashboard/medical-records" element={<MedicalRecords />} />
              <Route path="/patient-dashboard/prescriptions" element={<Prescriptions />} />
              <Route path="/patient-dashboard/book-appointment" element={<BookAppointment />} />
              <Route path="/patient-dashboard/vaccination" element={<Vaccination />} />
              <Route path="/patient-dashboard/notifications" element={<Notifications />} />
              <Route path="/patient-dashboard/my-profile" element={<MyProfile />} />
            </Route>
          </Route>
          <Route element={<ProtectedRoute allowedRole="doctor" />}>
            <Route path="/doctor-dashboard" element={<DoctorDashboardLayout />}>
              <Route index element={<DoctorDashboard />} />
              <Route path="/doctor-dashboard/appointments" element={<DMyAppointments />} />
              <Route path="/doctor-dashboard/patients" element={<DPatientManagement />} />
              <Route path="/doctor-dashboard/schedule" element={<DMySchedule />} />
              <Route path="/doctor-dashboard/leaves" element={<DLeaveManagement />} />
              <Route path="/doctor-dashboard/prescriptions" element={<DPrescriptions />} />
              <Route path="/doctor-dashboard/medical-records" element={<DMedicalRecords />} />
              <Route path="/doctor-dashboard/profile" element={<DMyProfile />} />
              <Route path="/doctor-dashboard/notifications" element={<DNotifications />} />
            </Route>
          </Route>
          <Route element={<HospitalProtectedRoute />}>
            <Route path="/hospital-dashboard" element={<HospitalDashboardLayout />}>
              <Route index element={<HDashboard />} />
              <Route path="/hospital-dashboard/departments" element={<HDepartments />} />
              <Route path="/hospital-dashboard/doctors" element={<HDoctors />} />
              <Route path="/hospital-dashboard/staff" element={<HStaff />} />
              <Route path="/hospital-dashboard/patients" element={<HPatients />} />
              <Route path="/hospital-dashboard/appointments" element={<HAppointments />} />
              <Route path="/hospital-dashboard/schedules" element={<HSchedules />} />
              <Route path="/hospital-dashboard/leaves" element={<HLeaves />} />
              <Route path="/hospital-dashboard/reports" element={<HReports />} />
              <Route path="/hospital-dashboard/notifications" element={<HNotifications />} />
              <Route path="/hospital-dashboard/profile" element={<HProfile />} />
            </Route>
          </Route>
          <Route element={<ProtectedRoute allowedRole="staff" />}>
            <Route path="staff-dashboard" element={<StaffDashboardLayout />}>
              <Route index element={<StaffDashboard />} />
              <Route path="/staff-dashboard/register-patient" element={<PatientRegister />} />
              <Route path="/staff-dashboard/patients" element={<PatientManagement />} />
              <Route path="/staff-dashboard/appointments" element={<StaffAppointments />} />
              <Route path="/staff-dashboard/doctors" element={<StaffDoctor />} />
              <Route path="/staff-dashboard/schedules" element={<StaffSchedules />} />
              <Route path="/staff-dashboard/notifications" element={<StaffNotifications />} />
              <Route path="/staff-dashboard/profile" element={<StaffProfile />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App