import { Link } from 'react-router-dom';
import { formatDate, sectionCardClass } from './patientSections.js';

const MedicalHistory = ({ records }) => (
  <section aria-labelledby="medical-history-heading">
    <article className={sectionCardClass}>
      <div className="flex items-center justify-between gap-3">
      </div>
      {records.length === 0 ? (
        <div>
          <p className="text-sm leading-6 text-slate-600 dark:text-slate-300 align:center justify:center">
            No medical history.
          </p>
          <Link
            to="/patient/consultation/new"
            className="mt-4 inline-flex rounded-lg bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-800 absolute top-36 right-20"
          >
            Consult with a doctor
          </Link>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-700">
          {records.map((record, index) => (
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
              {record.imageData && (
                <img
                  src={record.imageData}
                  alt={`Consultation image for ${record.diagnosis || record.title}`}
                  className="mt-3 max-h-64 max-w-full rounded-xl object-contain"
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </article>
  </section>
);

export default MedicalHistory;
