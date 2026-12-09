import { HospitalProvider, useHospital } from './context/HospitalContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingControls } from './components/FloatingControls';
import { HomePage } from './pages/public/HomePage';
import { AboutPage } from './pages/public/AboutPage';
import { DoctorsPage } from './pages/public/DoctorsPage';
import { DoctorProfilePage } from './pages/public/DoctorProfilePage';
import { TreatmentsPage } from './pages/public/TreatmentsPage';
import { AcupuncturePage } from './pages/public/AcupuncturePage';
import { AyurvedaPage } from './pages/public/AyurvedaPage';
import { FaqsPage } from './pages/public/FaqsPage';
import { RequestAppointmentPage } from './pages/public/RequestAppointmentPage';
import { NewsPage } from './pages/public/NewsPage';
import { NewsUploadPage } from './pages/public/NewsUploadPage';
import { NewsDetailPage } from './pages/public/NewsDetailPage';
import { ContactPoliciesPage } from './pages/public/ContactPoliciesPage';
import { PatientSignInPage } from './pages/patient/PatientSignInPage';
import { BookAppointmentPage } from './pages/patient/BookAppointmentPage';
import { MyAppointmentsPage } from './pages/patient/MyAppointmentsPage';
import { MyReportsPage } from './pages/patient/MyReportsPage';
import { ReceptionQueuePage } from './pages/reception/ReceptionQueuePage';
import { DoctorTodayPage } from './pages/doctor/DoctorTodayPage';
import { DoctorConsultationPage } from './pages/doctor/DoctorConsultationPage';
import { MedicalStorePage } from './pages/store/MedicalStorePage';
import { AdminSetupPage } from './pages/admin/AdminSetupPage';

function ScreenRouter() {
  const { role, screen } = useHospital();

  if (screen === 'news') return <NewsPage />;
  if (screen === 'news-upload') return <NewsUploadPage />;
  if (screen === 'news-detail') return <NewsDetailPage />;

  if (role === 'public') {
    if (screen === 'about') return <AboutPage />;
    if (screen === 'doctors') return <DoctorsPage />;
    if (screen === 'doctor-profile') return <DoctorProfilePage />;
    if (screen === 'treatments') return <TreatmentsPage />;
    if (screen === 'acupuncture') return <AcupuncturePage />;
    if (screen === 'ayurveda') return <AyurvedaPage />;
    if (screen === 'faqs') return <FaqsPage />;
    if (screen === 'request-appointment') return <RequestAppointmentPage />;
    if (screen === 'contact') return <ContactPoliciesPage />;
    return <HomePage />;
  }

  if (role === 'patient') {
    if (screen === 'signin') return <PatientSignInPage />;
    if (screen === 'appointments') return <MyAppointmentsPage />;
    if (screen === 'reports') return <MyReportsPage />;
    return <BookAppointmentPage />;
  }

  if (role === 'reception') {
    return <ReceptionQueuePage />;
  }

  if (role === 'doctor') {
    if (screen === 'consultation') return <DoctorConsultationPage />;
    return <DoctorTodayPage />;
  }

  if (role === 'store') {
    return <MedicalStorePage />;
  }

  if (role === 'admin') {
    return <AdminSetupPage />;
  }

  return <HomePage />;
}

export function App() {
  return (
    <HospitalProvider>
      <div className="app-shell">
        <Header />
        <main className="main-content">
          <div className="container">
            <ScreenRouter />
          </div>
        </main>
        <Footer />
        <FloatingControls />
      </div>
    </HospitalProvider>
  );
}

export default App;
