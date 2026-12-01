import { formatDate, sectionCardClass } from './patientSections.js';

const MedicalHistory = ({ records }) => (
  <section aria-labelledby="medical-history-heading">
    <article className={sectionCardClass}>
      <div className="flex items-center justify-between gap-3">
        <h1 id="medical-history-heading" className="text-lg font-semibold">
          Medical history
        </h1>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
          {records.length} {records.length === 1 ? 'record' : 'records'}
        </span>
      </div>
      {records.length === 0 ? (
        <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          Doctor-shared visit notes and medical history will appear here when
          available.
        </p>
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
            </li>
          ))}
        </ul>
      )}
    </article>
  </section>
);

export default MedicalHistory;
