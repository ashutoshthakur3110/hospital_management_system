import { Link } from 'react-router-dom';
import { formatDate, sectionCardClass } from './patientSections.js';

const PatientConsultations = ({ requests }) => (
  <section aria-labelledby="consultations-heading">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <Link
        to="/patient/consultation/new"
        className="rounded-lg bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 absolute top-40 right-20"
      >
        New consultation
      </Link>
    </div>

    {requests.length === 0 ? (
      <article className={sectionCardClass}>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          No consultation requests yet.
        </p>
      </article>
    ) : (
      <ul className="space-y-4">
        {requests.map((request) => (
          <li key={request.id}>
            <article className={sectionCardClass}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">{request.disease}</h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {request.doctorName}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    request.status === 'approved'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200'
                  }`}
                >
                  {request.status === 'approved' ? 'Approved' : 'Pending consultation'}
                </span>
              </div>
              {formatDate(request.submittedAt) && (
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  Requested {formatDate(request.submittedAt)}
                </p>
              )}
              {request.symptoms && (
                <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {request.symptoms}
                </p>
              )}
              {request.status === 'approved' && (
                <p className="mt-3 text-sm font-medium text-emerald-800 dark:text-emerald-300">
                  This consultation has been added to your medical history.
                </p>
              )}
              {request.imageData && (
                <img
                  src={request.imageData}
                  alt={`Supporting image for ${request.disease}`}
                  className="mt-4 max-h-64 max-w-full rounded-xl object-contain"
                />
              )}
            </article>
          </li>
        ))}
      </ul>
    )}
  </section>
);

export default PatientConsultations;
