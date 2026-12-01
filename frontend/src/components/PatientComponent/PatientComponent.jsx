import { Navigate, useLocation } from 'react-router-dom';
import DashboardLayout from '../DashboardLayout.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import doctorDirectory from '../../data/doctors.json';
import DoctorDirectory from './DoctorDirectory.jsx';
import MedicalHistory from './MedicalHistory.jsx';
import PatientMessages from './PatientMessages.jsx';
import PatientNavigation from './PatientNavigation.jsx';
import PatientOverview from './PatientOverview.jsx';
import { patientSections } from './patientSections.js';

const PatientComponent = () => {
  const { currentUser, registeredUsers } = useAuth();
  const { pathname, state: routeState } = useLocation();
  const activeSection = patientSections.find(({ path }) => path === pathname);
  const medicalHistory = Array.isArray(currentUser?.medicalHistory)
    ? currentUser.medicalHistory
    : [];
  const messages = Array.isArray(currentUser?.messages)
    ? currentUser.messages
    : [];
  const careProviders = registeredUsers.filter(
    (user) => user.role === 'doctor' || user.staffRole === 'pharmacy'
  );
  const doctors = careProviders.filter((user) => user.role === 'doctor');
  const pharmacists = careProviders.filter(
    (user) => user.staffRole === 'pharmacy'
  );

  if (pathname !== '/patient' && !activeSection) {
    return <Navigate to="/patient" replace />;
  }

  let pageContent;
  if (activeSection?.id === 'doctor') {
    pageContent = <DoctorDirectory doctors={doctorDirectory} />;
  } else if (activeSection?.id === 'medical-history') {
    pageContent = <MedicalHistory records={medicalHistory} />;
  } else if (activeSection?.id === 'messages') {
    pageContent = (
      <PatientMessages
        messages={messages}
        doctorName={routeState?.doctorName}
      />
    );
  } else {
    pageContent = (
      <PatientOverview
        doctors={doctors}
        pharmacists={pharmacists}
        disease={currentUser?.disease}
      />
    );
  }

  return (
    <DashboardLayout
      section="Patient dashboard"
      description="Keep your health information and care journey close at hand."
      headerActions={<PatientNavigation activeSection={activeSection} />}
      variant="patient"
    >
      {pageContent}
    </DashboardLayout>
  );
};

export default PatientComponent;
