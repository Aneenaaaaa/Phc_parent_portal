import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar_parent from './components/Navbar_parent';

import Dashboard_parent from './pages/Dashboard_parent';
import BabyProfile from "./pages/BabyProfile_parent";
import VaccinationSchedule from './pages/VaccinationSchedule_parent';
import Appointments_parent from './pages/Appointment_parent';
import GrowthTracking from "./pages/GrowthTracking";
import Nutrition from "./pages/Nutrition";
import VaccinationHistory from "./pages/VaccinationHistory";
import BookAppointment from "./pages/BookAppointment";

import ParentLoginPage from "./pages/ParentLoginPage";
import ConsentPage from "./pages/ConsentPage";
import ParentProfile from "./pages/ParentProfile";
import Chat from "./pages/ParentPortalChat";
import Notification from "./pages/NotificationPage";
import Settings from "./pages/SettingsPage";


// Layout with Navbar
function ParentLayout({ children }) {
  return (
    <>
      <Navbar_parent />
      {children}
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>

        {/* Pages WITHOUT Navbar */}
        <Route path="/" element={<ParentLoginPage />} />
        <Route path="/parent-login" element={<ParentLoginPage />} />
        <Route path="/parent-consent" element={<ConsentPage />} />
        <Route path="/parent-profile" element={<ParentProfile />} />

        {/* Pages WITH Navbar */}
        <Route path="/dashboard" element={
          <ParentLayout><Dashboard_parent /></ParentLayout>
        } />

        <Route path="/baby-profile" element={
          <ParentLayout><BabyProfile /></ParentLayout>
        } />

        <Route path="/vaccinations" element={
          <ParentLayout><VaccinationSchedule /></ParentLayout>
        } />

        <Route path="/appointments" element={
          <ParentLayout><Appointments_parent /></ParentLayout>
        } />

        <Route path="/growth" element={
          <ParentLayout><GrowthTracking /></ParentLayout>
        } />

        <Route path="/nutrition" element={
          <ParentLayout><Nutrition /></ParentLayout>
        } />

        <Route path="/vaccination-history" element={
          <ParentLayout><VaccinationHistory /></ParentLayout>
        } />

        <Route path="/book-appointment" element={
          <ParentLayout><BookAppointment /></ParentLayout>
        } />

         <Route path="/chat" element={
          <ParentLayout><Chat /></ParentLayout>
        } />

         <Route path="/notifications" element={
          <ParentLayout><Notification /></ParentLayout>
        } />
        <Route path="/settings" element={
          <ParentLayout><Settings /></ParentLayout>
        } />

      </Routes>
    </Router>
  );
}

export default App;
