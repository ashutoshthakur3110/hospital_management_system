import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getInitials } from './patientSections.js';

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

const DoctorDirectory = ({ doctors }) => (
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
        {doctors.length} sample profiles
      </span>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {doctors.map((doctor) => (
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
            <span
              className="flex items-center gap-0.5 text-amber-400"
              aria-hidden="true"
            >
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

export default DoctorDirectory;
