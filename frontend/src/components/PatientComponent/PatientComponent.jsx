import { Navigate, useLocation } from 'react-router-dom';
import DashboardLayout from '../DashboardLayout.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import doctorDirectory from '../../data/doctors.json';
import DoctorDirectory from './DoctorDirectory.jsx';
import MedicalHistory from './MedicalHistory.jsx';
import PatientMessages from './PatientMessages.jsx';
import PatientMessagesButton from './PatientMessagesButton.jsx';
import PatientNavigation from './PatientNavigation.jsx';
import PatientOverview from './PatientOverview.jsx';
import PatientConsultationForm from './PatientConsultationForm.jsx';
import PatientConsultations from './PatientConsultations.jsx';
import { patientSections } from './patientSections.js';

const PatientComponent = () => {
  const { currentUser, registeredUsers, consultationRequests } = useAuth();
  const { pathname, state: routeState } = useLocation();
  const isConsultationForm = pathname === '/patient/consultation/new';
  const isMessagesPage = pathname === '/patient/messages';
  const activeSection =
    patientSections.find(({ path }) => path === pathname) ||
    (isConsultationForm
      ? patientSections.find(({ id }) => id === 'consultations')
      : undefined);
  const medicalHistory = Array.isArray(currentUser?.medicalHistory)
    ? currentUser.medicalHistory
    : [];
  const messages = Array.isArray(currentUser?.messages)
    ? currentUser.messages
    : [];
  const careProviders = registeredUsers.filter(
    (user) => user.role === 'doctor' || user.staffRole === 'pharmacy'
  );
  const registeredDoctors = careProviders.filter(
    (user) => user.role === 'doctor'
  );
  const doctors = [
    ...doctorDirectory.map((doctor) => ({
      id: doctor.id,
      fullName: doctor.name,
      specialization: doctor.specialty,
    })),
    ...registeredDoctors,
  ];
  const pharmacists = careProviders.filter(
    (user) => user.staffRole === 'pharmacy'
  );
  const patientConsultations = consultationRequests.filter(
    (request) => request.patientId === currentUser?.id
  );
  const consultationDoctors = doctors;

  if (
    pathname !== '/patient' &&
    !activeSection &&
    !isConsultationForm &&
    !isMessagesPage
  ) {
    return <Navigate to="/patient" replace />;
  }

  let pageContent;
  if (isConsultationForm) {
    pageContent = <PatientConsultationForm doctors={consultationDoctors} />;
  } else if (activeSection?.id === 'doctor') {
    pageContent = <DoctorDirectory doctors={doctorDirectory} />;
  } else if (activeSection?.id === 'medical-history') {
    pageContent = <MedicalHistory records={medicalHistory} />;
  } else if (activeSection?.id === 'consultations') {
    pageContent = (
      <PatientConsultations
        requests={patientConsultations}
      />
    );
  } else if (isMessagesPage) {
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
        currentUser={currentUser}
        requests={patientConsultations}
        medicalHistory={medicalHistory}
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
      {!isMessagesPage && <PatientMessagesButton />}
    </DashboardLayout>
  );
};

export default PatientComponent;
