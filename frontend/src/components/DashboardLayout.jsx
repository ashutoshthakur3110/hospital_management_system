import { useEffect, useRef, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getRoleHomeRoute } from '../utils/roleHomeRoute.js';
import { applyTheme, getTheme } from '../utils/theme.js';

const TypewriterText = ({ text }) => {
  const [typedLength, setTypedLength] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? text.length
      : 0
  );
  const isComplete = typedLength >= text.length;

  useEffect(() => {
    if (isComplete) return undefined;

    const intervalId = window.setInterval(() => {
      setTypedLength((currentLength) =>
        Math.min(currentLength + 1, text.length)
      );
    }, 65);

    return () => window.clearInterval(intervalId);
  }, [isComplete, text]);

  return (
    <span aria-label={text}>
      {text.slice(0, typedLength)}
      {!isComplete && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[1em] w-0.5 animate-pulse bg-emerald-800 align-middle"
        />
      )}
    </span>
  );
};

const DashboardLayout = ({
  section,
  description,
  children,
  headerActions,
  showWelcome = true,
  variant,
}) => {
  const isPatientDashboard = variant === 'patient';
  const { currentUser, logoutUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [theme, setTheme] = useState(() =>
    getTheme(isPatientDashboard ? 'dark' : 'light')
  );
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const profileButtonRef = useRef(null);
  const fullName = currentUser?.fullName ?? '';

  useEffect(() => {
    if (!isProfileMenuOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!profileMenuRef.current?.contains(event.target)) {
        setIsProfileMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsProfileMenuOpen(false);
        profileButtonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isProfileMenuOpen]);

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  const homeRoute = getRoleHomeRoute(currentUser);
  const isPatientSubpage =
    currentUser.role === 'patient' &&
    location.pathname.startsWith(`${homeRoute}/`);
  if (homeRoute !== location.pathname && !isPatientSubpage) {
    return <Navigate to={homeRoute} replace />;
  }

  return (
    <div
      className={`min-h-screen w-full bg-[#f4f9f2] text-slate-800 dark:bg-slate-950 dark:text-slate-100 ${
        isPatientDashboard && theme === 'dark' ? 'dark' : ''
      }`}
    >
      <header className="border-b border-emerald-900/10 bg-white/80 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex w-full items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex min-w-0 flex-wrap items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-900 text-white">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4m8-8a8 8 0 100 16 8 8 0 000-16z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold tracking-tight text-emerald-950">MedCare</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{section}</p>
              </div>
            </div>
            {headerActions}
          </div>
          <div ref={profileMenuRef} className="relative">
            <button
              ref={profileButtonRef}
              type="button"
              aria-label={isProfileMenuOpen ? 'Close account menu' : 'Open account menu'}
              aria-expanded={isProfileMenuOpen}
              aria-controls={isProfileMenuOpen ? 'account-menu' : undefined}
              onClick={() => setIsProfileMenuOpen((isOpen) => !isOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-900/15 bg-emerald-50 text-emerald-900 transition hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 dark:focus-visible:ring-offset-slate-900"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M20 21a8 8 0 00-16 0m8-10a5 5 0 100-10 5 5 0 000 10z" />
              </svg>
            </button>
            {isProfileMenuOpen && (
              <div
                id="account-menu"
                className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-emerald-900/10 bg-white p-2 shadow-lg shadow-emerald-950/10 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/30"
              >
                <div className="border-b border-slate-100 px-3 py-2 dark:border-slate-700">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Hospital ID
                  </p>
                  <p className="mt-1 break-all font-mono text-sm font-semibold text-emerald-900 dark:text-emerald-300">
                    {currentUser.id}
                  </p>
                </div>
                <div className="border-b border-slate-100 px-3 py-2 dark:border-slate-700">
                  <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Appearance
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { value: 'light', label: 'Light mode' },
                      { value: 'dark', label: 'Dark mode' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={theme === option.value}
                        onClick={() => {
                          applyTheme(option.value);
                          setTheme(option.value);
                        }}
                        className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                          theme === option.value
                            ? 'border-emerald-700 bg-emerald-50 text-emerald-900 dark:border-emerald-400 dark:bg-emerald-950 dark:text-emerald-200'
                            : 'border-transparent text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        {option.value === 'light' ? (
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v2m0 14v2M5.636 5.636l1.414 1.414m9.9 9.9l1.414 1.414M3 12h2m14 0h2M5.636 18.364l1.414-1.414m9.9-9.9l1.414-1.414M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                          </svg>
                        ) : (
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.985 12.486a9 9 0 11-9.473-9.472c.405-.022.617.463.402.807a6.5 6.5 0 008.268 8.268c.344-.215.829-.003.803.397z" />
                          </svg>
                        )}
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsProfileMenuOpen(false);
                    logoutUser();
                    navigate('/login', { replace: true });
                  }}
                  className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-700 transition hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:text-slate-200 dark:hover:bg-rose-950 dark:hover:text-rose-200"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6A2.25 2.25 0 005.25 5.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M18 15l3-3m0 0l-3-3m3 3H9" />
                  </svg>
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="w-full px-5 py-10 sm:px-8 sm:py-14">
        {showWelcome && (
          <div className="mb-9">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800 dark:text-emerald-300">
              {section}
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#13251b] dark:text-slate-100 sm:text-4xl">
              Welcome, <TypewriterText key={fullName} text={fullName} />
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
              {description}
            </p>
          </div>
        )}

        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
