
import { createContext, useContext, useState } from 'react';
import doctorDirectory from '../data/doctors.json';
import { loginWithBackend, registerWithBackend } from '../services/authApi.js';

const AuthContext = createContext(null);

// Custom hook to access AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
};

export const AuthProvider = ({ children }) => {
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [consultationRequests, setConsultationRequests] = useState([]);

  const registerUser = async (userData) => {
    const result = await registerWithBackend(userData);
    setRegisteredUsers((users) => [result.user, ...users]);
    return result;
  };

  const loginUser = async (credentials) => {
    const result = await loginWithBackend(credentials);
    setCurrentUser(result.user);
    setRegisteredUsers((users) => [
      result.user,
      ...users.filter((user) => user.id !== result.user.id),
    ]);
    return result;
  };

  // Logout user
  const logoutUser = () => {
    setCurrentUser(null);
  };

  const submitConsultationRequest = ({
    doctorId,
    disease,
    symptoms,
    imageData,
  }) => {
    if (currentUser?.role !== 'patient') {
      return {
        success: false,
        message: 'Only patients can request a consultation.',
      };
    }

    const registeredDoctor = registeredUsers.find(
      (user) => user.id === doctorId && user.role === 'doctor'
    );
    const directoryDoctor = doctorDirectory.find(
      (doctor) => doctor.id === doctorId
    );
    const doctorName =
      directoryDoctor?.name || registeredDoctor?.fullName;
    if (!doctorName) {
      return {
        success: false,
        message: 'Select a valid doctor for this consultation.',
      };
    }

    const cleanDisease = disease.trim();
    if (!cleanDisease) {
      return {
        success: false,
        message: 'Enter the disease or condition for this consultation.',
      };
    }

    const request = {
      id:
        globalThis.crypto?.randomUUID?.() ||
        `CONS-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      patientId: currentUser.id,
      patientName: currentUser.fullName,
      doctorId,
      doctorName,
      assignedDoctorId: registeredDoctor?.id || null,
      disease: cleanDisease,
      symptoms: symptoms.trim(),
      imageData,
      status: 'pending',
      submittedAt: new Date().toISOString(),
    };

    setConsultationRequests((requests) => [request, ...requests]);
    return { success: true, request };
  };

  const approveConsultationRequest = (requestId) => {
    const request = consultationRequests.find(
      (item) => item.id === requestId
    );

    if (!request || request.status !== 'pending') {
      return {
        success: false,
        message: 'This consultation is no longer pending.',
      };
    }

    if (
      currentUser?.role !== 'doctor' ||
      (request.assignedDoctorId &&
        currentUser.id !== request.assignedDoctorId)
    ) {
      return {
        success: false,
        message: 'Only a doctor can approve this consultation.',
      };
    }

    if (!registeredUsers.some((user) => user.id === request.patientId)) {
      return {
        success: false,
        message: 'The patient record for this consultation could not be found.',
      };
    }

    const approvedAt = new Date().toISOString();
    const historyRecord = {
      id: request.id,
      title: request.disease,
      diagnosis: request.disease,
      date: approvedAt,
      doctorName: currentUser.fullName,
      notes: request.symptoms,
      imageData: request.imageData,
    };

    setConsultationRequests((requests) =>
      requests.map((item) =>
        item.id === requestId
          ? { ...item, status: 'approved', approvedAt }
          : item
      )
    );
    setRegisteredUsers((users) =>
      users.map((user) =>
        user.id === request.patientId
          ? {
              ...user,
              medicalHistory: [
                ...(Array.isArray(user.medicalHistory)
                  ? user.medicalHistory
                  : []),
                historyRecord,
              ],
            }
          : user
      )
    );
    setCurrentUser((user) =>
      user?.id === request.patientId
        ? {
            ...user,
            medicalHistory: [
              ...(Array.isArray(user.medicalHistory)
                ? user.medicalHistory
                : []),
              historyRecord,
            ],
          }
        : user
    );

    return { success: true };
  };

  return (
    <AuthContext.Provider
      value={{
        registeredUsers,
        currentUser,
        registerUser,
        loginUser,
        logoutUser,
        consultationRequests,
        submitConsultationRequest,
        approveConsultationRequest,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
