import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";

import AppointmentCalendar from "../pages/appointments/AppointmentCalendar";
import AppointmentList from "../pages/appointments/AppointmentList";
import Login from "../pages/auth/Login";
import BillsForm from "../pages/bills/BillsForm";
import BillsList from "../pages/bills/BillsList";
import BranchesForm from "../pages/branches/BranchesForm";
import BranchesList from "../pages/branches/BranchesList";
import AdminDashboard from "../pages/dashboard/AdminDashboard";
import DoctorDashboard from "../pages/dashboard/DoctorDashboard";
import DoctorFormPage from "../pages/doctors/DoctorFormPage";
import DoctorProfilePage from "../pages/doctors/DoctorProfile";
import DoctorsPage from "../pages/doctors/DoctorsPage";
import NotificationsPage from "../pages/notifications/NotificationsPage";
import PatientForm from "../pages/patients/PatientFormPage";
import PatientProfilePage from "../pages/patients/PatientProfilePage";
import PatientsPage from "../pages/patients/PatientsPage";
import RolesForm from "../pages/roles/RolesForm";
import RolesList from "../pages/roles/RolesList";
import ProfileSettings from "../pages/settings/ProfileSettings";
import StaffList from "../pages/staff/SatffList";
import StaffForm from "../pages/staff/StaffForm";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth/login" element={<Login />} />

        <Route element={<MainLayout />}>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route path="/dashboard/doctor" element={<DoctorDashboard />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/doctors/create" element={<DoctorFormPage />} />
          <Route path="/doctors/:id/edit" element={<DoctorFormPage />} />
          <Route path="/doctors/:id" element={<DoctorProfilePage />} />
          <Route path="/patients" element={<PatientsPage />} />
          <Route path="/patients/create" element={<PatientForm />} />
          <Route path="/patients/:id" element={<PatientProfilePage />} />
          <Route path="/patients/:id/edit" element={<PatientForm />} />
          <Route path="/appointments" element={<AppointmentList />} />
          <Route
            path="/appointments/calendar"
            element={<AppointmentCalendar />}
          />
          <Route path="/staff" element={<StaffList />} />
          <Route path="/staff/create" element={<StaffForm />} />
          <Route path="/staff/:id/edit" element={<StaffForm />} />
          <Route path="/roles" element={<RolesList />} />
          <Route path="/roles/create" element={<RolesForm />} />
          <Route path="/roles/:id/edit" element={<RolesForm />} />
          <Route path="/bills" element={<BillsList />} />{" "}
          <Route path="/bills/create" element={<BillsForm />} />
          <Route path="/bills/:id/edit" element={<BillsForm />} />{" "}
          <Route path="/branches" element={<BranchesList />} />
          <Route path="/branches/create" element={<BranchesForm />} />
          <Route path="/branches/:id/edit" element={<BranchesForm />} />
          <Route path="/settings/profile" element={<ProfileSettings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
