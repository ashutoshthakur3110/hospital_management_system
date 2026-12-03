import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { getRoleHomeRoute } from '../../utils/roleHomeRoute.js';

const Login = () => {
  const { loginUser, currentUser } = useAuth();
  const { state: routeState } = useLocation();
  const navigate = useNavigate();
  const registration = routeState?.registration;

  const [selectedRole, setSelectedRole] = useState(registration?.role || 'patient');
  const [identifier, setIdentifier] = useState(registration?.id || '');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(() =>
    registration
      ? {
          type: 'success',
          text: `Account created. Your ${
            registration.role === 'patient'
              ? 'Patient'
              : registration.role === 'doctor'
                ? 'Doctor license'
                : registration.role === 'receptionist'
                  ? 'Receptionist'
                  : 'Medical staff'
          } ID is ${registration.id}. Sign in with your email or ID.`,
        }
      : { type: '', text: '' }
  );
  const selectedRoleLabel = {
    patient: 'Patient',
    doctor: 'Doctor',
    receptionist: 'Receptionist',
    medical: 'Medical',
  }[selectedRole];

  useEffect(() => {
    if (!currentUser) return undefined;

    const timerId = window.setTimeout(() => {
      navigate(getRoleHomeRoute(currentUser), { replace: true });
    }, 2000);

    return () => window.clearTimeout(timerId);
  }, [currentUser, navigate]);

  // Handle Login Evaluation
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!identifier.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Please enter your registered email address or Hospital ID.',
      });
      return;
    }

    if (!password) {
      setStatusMessage({
        type: 'error',
        text: 'Please enter your password.',
      });
      return;
    }

    const staffRole =
      selectedRole === 'receptionist'
        ? 'reception'
        : selectedRole === 'medical'
          ? 'pharmacy'
          : undefined;
    setIsSubmitting(true);
    try {
      const result = await loginUser({
        identifier: identifier.trim(),
        password,
        role: staffRole ? 'staff' : selectedRole,
        staffRole,
      });
      setStatusMessage({
        type: 'success',
        text: result.message,
      });
    } catch (error) {
      setStatusMessage({
        type: 'error',
        text: error.message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // AUTHENTICATED ACTIVE SESSION VIEW
  if (currentUser) {
    return (
      <div className="w-full max-w-md mx-auto rounded-2xl border border-emerald-900/10 bg-white/80 p-6 text-center shadow-xl shadow-emerald-950/5 sm:p-8 md:p-10">
        <div className="w-16 h-16 bg-emerald-50 border-4 border-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-700">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-100 text-emerald-900 mb-2">
          Authenticated Session
        </span>

        <h2 className="text-2xl font-extrabold text-slate-800">
          Welcome, {currentUser.fullName}!
        </h2>
        <p className="text-xs text-slate-500 mt-1 mb-6">
          Logged in successfully as <strong className="capitalize text-emerald-800">{currentUser.role}</strong>.
          {' '}Taking you to your workspace...
        </p>

        {/* Profile Card from Context */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left space-y-2 mb-6 text-sm">
          <div className="flex justify-between items-center pb-2 border-b border-slate-200">
            <span className="text-slate-500">Hospital ID:</span>
            <span className="font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-xs">
              {currentUser.id}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Email:</span>
            <span className="text-slate-700 font-medium">{currentUser.email}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Phone:</span>
            <span className="text-slate-700">{currentUser.phone}</span>
          </div>
          {currentUser.bloodGroup && (
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Blood Group:</span>
              <span className="font-semibold text-slate-800">{currentUser.bloodGroup}</span>
            </div>
          )}
          {currentUser.specialization && (
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Specialty:</span>
              <span className="font-semibold capitalize text-emerald-800">{currentUser.specialization}</span>
            </div>
          )}
          {currentUser.staffRole && (
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Department:</span>
              <span className="font-semibold capitalize text-emerald-800">{currentUser.staffRole}</span>
            </div>
          )}
        </div>

      </div>
    );
  }

  return (
    <div className="w-full max-w-[520px] mx-auto">
      {/* Header */}
      <div className="mb-8 lg:mb-9">
        <div className="mb-7 flex items-center gap-3 lg:hidden">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-900 text-white">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4m8-8a8 8 0 100 16 8 8 0 000-16z" />
            </svg>
          </div>
          <span className="font-semibold text-emerald-950">MedCare</span>
        </div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
          {selectedRoleLabel} access
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#13251b] sm:text-4xl">
          Welcome back
        </h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
          Sign in to continue to your care workspace.
        </p>
      </div>

      {/* Role Picker (UI) */}
      <div className="mb-6">
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500">
          Sign in as
        </label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { id: 'patient', label: 'Patient' },
            { id: 'doctor', label: 'Doctor' },
            { id: 'receptionist', label: 'Receptionist' },
            { id: 'medical', label: 'Medical' },
          ].map((role) => (
            <button
              key={role.id}
              type="button"
              aria-pressed={selectedRole === role.id}
              onClick={() => {
                setSelectedRole(role.id);
                setStatusMessage({ type: '', text: '' });
              }}
              className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                selectedRole === role.id
                  ? 'border-emerald-800 bg-emerald-50 text-emerald-900 shadow-sm ring-2 ring-emerald-800/10'
                  : 'border-slate-200 bg-white/70 text-slate-600 hover:border-slate-300 hover:bg-white'
              }`}
            >
              {role.label}
            </button>
          ))}
        </div>
      </div>

      {/* Feedback Alert */}
      {statusMessage.text && (
        <div
          className={`mb-4 p-3 rounded-xl border text-xs flex items-start gap-2 ${
            statusMessage.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-700'
              : 'bg-emerald-50 border-emerald-200 text-emerald-700'
          }`}
        >
          {statusMessage.type === 'error' ? (
            <svg className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ) : (
            <svg className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email or Hospital ID */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">
            Email or Hospital ID
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <input
              type="text"
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value);
                if (statusMessage.text) setStatusMessage({ type: '', text: '' });
              }}
              placeholder={
                selectedRole === 'receptionist'
                  ? 'e.g. name@hospital.org or your receptionist ID'
                  : selectedRole === 'medical'
                    ? 'e.g. name@hospital.org or your medical staff ID'
                    : selectedRole === 'doctor'
                      ? 'e.g. name@hospital.org or your medical license ID'
                      : 'e.g. name@hospital.org or MED-PAT-1001'
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 transition"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="block text-sm font-semibold text-slate-700">
              Password
            </label>
            <a href="#forgot" onClick={(e) => e.preventDefault()} className="text-xs font-semibold text-emerald-800 hover:underline">
              Forgot password?
            </a>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (statusMessage.text) setStatusMessage({ type: '', text: '' });
              }}
              placeholder="Enter your password"
              className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 transition"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Remember Me */}
        <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-emerald-800 focus:ring-emerald-700 cursor-pointer"
            />
            <span>Remember this device</span>
          </label>
        </div>

        {/* Sign In Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-emerald-900 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-900/15 transition hover:bg-emerald-950 active:bg-black cursor-pointer"
          >
            {isSubmitting ? 'Signing in...' : `Sign In to ${selectedRoleLabel} Portal`}
          </button>
        </div>
      </form>

      {/* Footer Navigation */}
      <div className="mt-5 border-t border-emerald-900/10 pt-4 text-center text-xs text-slate-500">
        Don't have an account?{' '}
        <Link to="/" className="ml-1 font-bold text-emerald-800 hover:text-emerald-950 hover:underline">
          Create an account
        </Link>
      </div>
    </div>
  );
};

export default Login;
