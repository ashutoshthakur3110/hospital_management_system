
import React, { createContext, useContext, useState } from 'react';
import doctorDirectory from '../data/doctors.json';

const AuthContext = createContext(null);

// Custom hook to access AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
};

const INITIAL_DEMO_USERS = [
  {
    id: 'MED-PT-100234',
    role: 'patient',
    fullName: 'Alexander Wright',
    email: 'alex.wright@example.com',
    phone: '+1 (555) 234-5678',
    password: 'Password@123',
    bloodGroup: 'O+',
    gender: 'male',
    dateOfBirth: '1992-05-14',
    emergencyPhone: '+1 (555) 876-5432',
  },
  {
    id: 'MED-DOC-482910',
    role: 'doctor',
    fullName: 'Dr. Evelyn Vance',
    email: 'dr.vance@medpulse.org',
    phone: '+1 (555) 432-1098',
    password: 'Password@123',
    specialization: 'cardiology',
    licenseNumber: 'MD-REG-849201',
    qualifications: 'MBBS, MD (Cardiology)',
    experienceYears: '12',
  },
  {
    id: 'MED-STF-390123',
    role: 'staff',
    fullName: 'Michael Scott',
    email: 'michael.pharmacy@medpulse.org',
    phone: '+1 (555) 678-9012',
    password: 'Password@123',
    staffRole: 'pharmacy',
    staffId: 'PHR-84910',
  },
];

export const AuthProvider = ({ children }) => {
  const [registeredUsers, setRegisteredUsers] = useState(INITIAL_DEMO_USERS);
  const [currentUser, setCurrentUser] = useState(null);
  const [consultationRequests, setConsultationRequests] = useState([]);

  // Register new user
  const registerUser = (userData) => {
    const emailExists = registeredUsers.some(
      (u) =>
        u.email.trim().toLowerCase() ===
        userData.email.trim().toLowerCase()
    );

    if (emailExists) {
      return {
        success: false,
        message:
          'An account with this email address already exists. Please sign in.',
      };
    }

    const isReceptionist =
      userData.role === 'staff' && userData.staffRole === 'reception';
    const isHospitalStaff =
      userData.role === 'staff' &&
      ['reception', 'billing'].includes(userData.staffRole);
    const prefix =
      userData.role === 'patient'
        ? 'MED-PAT-'
        : userData.role === 'doctor'
          ? 'MED-DOC-'
          : isReceptionist
            ? 'MED-REC-'
            : isHospitalStaff
            ? 'MED-STF-'
            : 'MED-';

    const nextIdNumber =
      registeredUsers.reduce((maxId, user) => {
        if (!user.createdAt || !user.id?.startsWith(prefix)) return maxId;

        const idNumber = Number(user.id.slice(prefix.length));
        return Number.isInteger(idNumber) ? Math.max(maxId, idNumber) : maxId;
      }, isReceptionist ? 1000 : 0) + 1;
    const generatedId = isHospitalStaff && !isReceptionist
      ? `${prefix}${Math.floor(100000 + Math.random() * 900000)}`
      : `${prefix}${nextIdNumber}`;

    const newUser = {
      ...userData,
      id: generatedId,
      createdAt: new Date().toISOString(),
    };

    // Store user in Context state
    setRegisteredUsers((prev) => [newUser, ...prev]);

    return {
      success: true,
      message: 'Account registered successfully in Context!',
      user: newUser,
    };
  };

  // Login user
  const loginUser = ({ identifier, password, role, staffRole }) => {
    const cleanId = (identifier || '').trim().toLowerCase();
    const cleanPassword = (password || '').trim();

    if (!cleanId || !cleanPassword) {
      return {
        success: false,
        message:
          'Please provide both email/hospital ID and password.',
      };
    }

    // Find user by email, Hospital ID, or Staff ID
    const foundUser = registeredUsers.find(
      (u) =>
        u.email.toLowerCase() === cleanId ||
        (u.id && u.id.toLowerCase() === cleanId) ||
        (u.staffId && u.staffId.toLowerCase() === cleanId)
    );

    if (!foundUser) {
      return {
        success: false,
        message:
          'No registered account found with that email or ID. Please check or register first.',
      };
    }

    // Verify role
    if (role && foundUser.role !== role) {
      return {
        success: false,
        message: `Role mismatch: This account is registered as "${foundUser.role.toUpperCase()}", not "${role.toUpperCase()}". Please switch the role tab.`,
      };
    }

    if (staffRole && foundUser.staffRole !== staffRole) {
      return {
        success: false,
        message: `This account is registered for the "${foundUser.staffRole || 'other'}" role, not "${staffRole}". Please switch the role tab.`,
      };
    }

    // Verify password
    if (foundUser.password !== cleanPassword) {
      return {
        success: false,
        message: 'Incorrect password. Please try again.',
      };
    }

    // Successful login
    setCurrentUser(foundUser);

    return {
      success: true,
      message: `Welcome back, ${foundUser.fullName}!`,
      user: foundUser,
    };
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
