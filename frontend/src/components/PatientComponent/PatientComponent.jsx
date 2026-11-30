import { Link, Navigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import DashboardLayout from '../DashboardLayout.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import doctorDirectory from '../../data/doctors.json';

const patientSections = [
  {
    id: 'doctor',
    label: 'Doctors',
    path: '/patient/doctor',
    icon: 'M12 12a4 4 0 100-8 4 4 0 000 8zm7 9a7 7 0 00-14 0m14-11h3m-1.5-1.5v3',
  },
  {
    id: 'medical-history',
    label: 'Medical history',
    path: '/patient/medical-history',
    icon: 'M8 3h7l5 5v13H8a2 2 0 01-2-2V5a2 2 0 012-2zm7 0v5h5M9 13h6m-6 4h6',
  },
  {
    id: 'messages',
    label: 'Messages',
    path: '/patient/messages',
    icon: 'M21 11.5a8.5 8.5 0 01-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1121 11.5z',
  },
];

const healthTopics = ['COVID-19', 'Malaria', 'Cancer'];

const formatDate = (date) => {
  if (!date) return '';

  const parsedDate = new Date(date);
  return Number.isNaN(parsedDate.getTime())
    ? ''
    : parsedDate.toLocaleDateString();
};

const sectionCardClass =
  'w-full rounded-2xl border border-emerald-900/10 bg-white p-6 text-slate-900 shadow-sm shadow-emerald-950/5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';

const getInitials = (name = '') =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('') || 'PT';

const DoctorAvatar = ({ doctor }) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full bg-slate-800">
      {imageFailed ? (
        <span className="flex h-full items-center justify-center text-2xl font-semibold text-slate-200">
          {getInitials(doctor.name)}
        </span>
      ) : (
        <img
          src={doctor.image}
          alt={doctor.name}
          className="h-full w-full object-cover"
          onError={() => setImageFailed(true)}
        />
      )}
    </div>
  );
};

const PatientComponent = () => {
  const { currentUser, registeredUsers } = useAuth();
  const { pathname, state: routeState } = useLocation();
  const [likedProviders, setLikedProviders] = useState([]);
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

  const headerActions = (
    <nav
      className="flex flex-wrap gap-2"
      aria-label="Patient dashboard navigation"
    >
      {patientSections.map(({ id, label, path, icon }) => (
        <Link
          key={id}
          to={path}
          aria-current={
            activeSection?.id === id || (!activeSection && id === 'doctor')
              ? 'page'
              : undefined
          }
          className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
            activeSection?.id === id || (!activeSection && id === 'doctor')
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-slate-700 dark:bg-slate-800 dark:text-white'
              : 'border-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
          }`}
        >
          <svg
            className="h-4 w-4 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.8}
              d={icon}
            />
          </svg>
          {label}
        </Link>
      ))}
    </nav>
  );

  let pageContent = null;

  if (activeSection?.id === 'doctor') {
    pageContent = (
      <section aria-labelledby="doctor-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 id="doctor-heading" className="text-2xl font-semibold">
              Find a Doctor
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Browse doctor profiles and start a chat.
            </p>
          </div>
          <span className="text-sm text-slate-500 dark:text-slate-400">
            {doctorDirectory.length} sample profiles
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {doctorDirectory.map((doctor) => (
            <article
              key={doctor.id}
              className="flex min-h-80 flex-col items-center rounded-xl border border-slate-800 bg-[#050812] px-5 py-5 text-center text-white shadow-sm shadow-black/20"
            >
              <DoctorAvatar doctor={doctor} />
              <h2 className="mt-4 text-lg font-semibold">{doctor.name}</h2>
              <p className="mt-2 min-h-6 text-sm text-slate-400">
                {doctor.specialty}
              </p>
              <div
                role="img"
                className="mt-3 flex items-center justify-center gap-2"
                aria-label={`${doctor.rating} out of 5 stars, ${doctor.reviews} reviews`}
              >
                <span className="flex items-center gap-0.5 text-amber-400" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, index) => (
                    <svg
                      key={index}
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill={index < Math.round(doctor.rating) ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3z"
                      />
                    </svg>
                  ))}
                </span>
                <span className="text-sm text-slate-400">
                  {doctor.rating.toFixed(1)} ({doctor.reviews} reviews)
                </span>
              </div>
              <Link
                to="/patient/messages"
                state={{ doctorId: doctor.id, doctorName: doctor.name }}
                aria-label={`Chat with ${doctor.name}`}
                className="mt-auto w-32 rounded-md bg-white px-4 py-2.5 text-sm font-medium text-slate-950 transition hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Chat
              </Link>
            </article>
          ))}
        </div>
      </section>
    );
  } else if (activeSection?.id === 'medical-history') {
    pageContent = (
      <section aria-labelledby="medical-history-heading">
        <article className={sectionCardClass}>
          <div className="flex items-center justify-between gap-3">
            <h1 id="medical-history-heading" className="text-lg font-semibold">
              Medical history
            </h1>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
              {medicalHistory.length} {medicalHistory.length === 1 ? 'record' : 'records'}
            </span>
          </div>
          {medicalHistory.length === 0 ? (
            <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              Doctor-shared visit notes and medical history will appear here when available.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-700">
              {medicalHistory.map((record, index) => (
                <li
                  key={record.id ?? `${record.date ?? 'record'}-${index}`}
                  className="py-4 first:pt-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h2 className="font-medium">
                      {record.title || record.diagnosis || 'Visit record'}
                    </h2>
                    {formatDate(record.date) && (
                      <time
                        dateTime={record.date}
                        className="text-xs text-slate-500 dark:text-slate-400"
                      >
                        {formatDate(record.date)}
                      </time>
                    )}
                  </div>
                  {record.doctorName && (
                    <p className="mt-1 text-sm text-emerald-800 dark:text-emerald-300">
                      {record.doctorName}
                    </p>
                  )}
                  {(record.notes || record.treatment) && (
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {[record.notes, record.treatment].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </article>
      </section>
    );
  } else if (activeSection?.id === 'messages') {
    pageContent = (
      <section aria-labelledby="messages-heading">
        <article className={sectionCardClass}>
          <div className="flex items-center justify-between gap-3">
            <h1 id="messages-heading" className="text-lg font-semibold">
              {routeState?.doctorName
                ? `Chat with ${routeState.doctorName}`
                : 'Messages'}
            </h1>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
              {messages.length}
            </span>
          </div>
          {messages.length === 0 ? (
            <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              Messages from your doctor and care team will appear here when available.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-700">
              {messages.map((message, index) => (
                <li
                  key={message.id ?? `${message.date ?? 'message'}-${index}`}
                  className="py-4 first:pt-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h2 className="font-medium">
                      {message.subject || message.senderName || 'Care team message'}
                    </h2>
                    {formatDate(message.date) && (
                      <time
                        dateTime={message.date}
                        className="text-xs text-slate-500 dark:text-slate-400"
                      >
                        {formatDate(message.date)}
                      </time>
                    )}
                  </div>
                  {message.subject && message.senderName && (
                    <p className="mt-1 text-sm text-emerald-800 dark:text-emerald-300">
                      {message.senderName}
                    </p>
                  )}
                  {message.body && (
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {message.body}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </article>
      </section>
    );
  } else if (!activeSection) {
    pageContent = (
      <section className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(17rem,0.9fr)]">
        <div>
          <div className="space-y-4" aria-label="Care team updates">
            {pharmacists.length === 0 && (
              <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-300">
                Pharmacy updates will appear here when available.
              </p>
            )}

            {pharmacists.map((provider) => {
              return (
                <article key={provider.id} className={sectionCardClass}>
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-950 dark:bg-slate-800 dark:text-slate-100">
                      {getInitials(provider.fullName)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <h2 className="text-sm font-semibold">{provider.fullName}</h2>
                        <span className="text-sm text-slate-500 dark:text-slate-400">
                          Pharmacist
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                        Pharmacy team profile
                      </p>
                      <div className="mt-4 flex items-center gap-4">
                        <Link
                          to="/patient/messages"
                          aria-label={`Message ${provider.fullName}`}
                          className="text-slate-500 hover:text-emerald-700 dark:text-slate-300 dark:hover:text-emerald-300"
                        >
                          <svg
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.8}
                              d="M21 11.5a8.5 8.5 0 01-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1121 11.5z"
                            />
                          </svg>
                        </Link>
                        <button
                          type="button"
                          aria-label={
                            likedProviders.includes(provider.id)
                              ? `Unlike ${provider.fullName}`
                              : `Like ${provider.fullName}`
                          }
                          aria-pressed={likedProviders.includes(provider.id)}
                          onClick={() =>
                            setLikedProviders((currentLikes) =>
                              currentLikes.includes(provider.id)
                                ? currentLikes.filter((id) => id !== provider.id)
                                : [...currentLikes, provider.id]
                            )
                          }
                          className="text-slate-500 transition hover:text-rose-500 dark:text-slate-300"
                        >
                          <svg
                            className="h-5 w-5"
                            fill={
                              likedProviders.includes(provider.id)
                                ? 'currentColor'
                                : 'none'
                            }
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.8}
                              d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 00-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 00-.1-7.8z"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <aside className="space-y-5" aria-label="Health community information">
          <section className={sectionCardClass}>
            <h2 className="text-lg font-semibold">Trending Diseases</h2>
            <ul className="mt-4 space-y-4">
              {healthTopics.map((topic) => (
                <li key={topic}>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Health topic</p>
                  <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">{topic}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className={sectionCardClass}>
            <h2 className="text-lg font-semibold">Doctors</h2>
            {doctors.length > 0 ? (
              <ul className="mt-4 space-y-4">
                {doctors.map((doctor) => (
                  <li key={doctor.id}>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {doctor.specialization || 'Doctor'}
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                      {doctor.fullName}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                Doctor profiles will appear here when available.
              </p>
            )}
          </section>

          <section className={sectionCardClass}>
            <h2 className="text-lg font-semibold">Pharmacists</h2>
            {pharmacists.length > 0 ? (
              <ul className="mt-4 space-y-4">
                {pharmacists.map((pharmacist) => (
                  <li key={pharmacist.id}>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Pharmacy team</p>
                    <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                      {pharmacist.fullName}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                Pharmacy contacts will appear here when available.
              </p>
            )}
          </section>

          <section className={sectionCardClass}>
            <h2 className="text-lg font-semibold">Insurance</h2>
            <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
              Contact your hospital team for insurance and coverage information.
            </p>
          </section>
        </aside>
      </section>
    );
  }

  return (
    <DashboardLayout
      section="Patient dashboard"
      description="Keep your health information and care journey close at hand."
      headerActions={headerActions}
      variant="patient"
    >
      {pageContent}
    </DashboardLayout>
  );
};

export default PatientComponent;
