import { Link } from 'react-router-dom';
import { formatDate, getInitials, sectionCardClass } from './patientSections.js';

const ProviderList = ({ title, providers, emptyMessage, getLabel, to }) => (
  <section className={sectionCardClass}>
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      {to && (
        <Link
          to={to}
          className="text-sm font-semibold text-emerald-800 hover:text-emerald-950 dark:text-emerald-300 dark:hover:text-emerald-200"
        >
          View all
        </Link>
      )}
    </div>
    {providers.length > 0 ? (
      <ul className="mt-4 space-y-4">
        {providers.slice(0, 3).map((provider) => (
          <li key={provider.id} className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-sm font-semibold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
              {getInitials(provider.fullName)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
                {provider.fullName}
              </p>
              <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                {getLabel(provider)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    ) : (
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
        {emptyMessage}
      </p>
    )}
  </section>
);

const PatientOverview = ({
  currentUser,
  doctors,
  pharmacists,
  requests,
  medicalHistory,
}) => {
  const pendingCount = requests.filter(
    (request) => request.status === 'pending'
  ).length;
  const recentActivity = [
    ...requests.map((request) => ({
      id: `consultation-${request.id}`,
      title: request.disease || 'Consultation request',
      detail: request.doctorName ? `With ${request.doctorName}` : 'Consultation',
      date: request.submittedAt,
      status: request.status === 'approved' ? 'Approved' : 'Pending',
      statusClass:
        request.status === 'approved'
          ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
          : 'bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-200',
    })),
    ...medicalHistory.map((record, index) => ({
      id: `record-${record.id || index}`,
      title: record.title || record.diagnosis || 'Medical record',
      detail: record.doctorName ? `Recorded by ${record.doctorName}` : 'Health record',
      date: record.date,
      status: 'Added to history',
      statusClass:
        'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    })),
  ]
    .sort(
      (first, second) =>
        (Date.parse(second.date) || 0) - (Date.parse(first.date) || 0)
    )
    .slice(0, 4);

  const stats = [
    { label: 'Consultations', value: requests.length, detail: 'Your requests' },
    { label: 'Awaiting review', value: pendingCount, detail: 'Pending requests' },
    { label: 'Medical records', value: medicalHistory.length, detail: 'In your history' },
    { label: 'Doctors', value: doctors.length, detail: 'Available to explore' },
  ];

  return (
    <div className="space-y-5">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 p-6 text-white shadow-lg shadow-emerald-950/10 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">
              Your care snapshot
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Your health, all in one place.
            </h2>
            <p className="mt-2 text-sm leading-6 text-emerald-50/80">
              Find a doctor, request a consultation, and keep track of your health records.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/patient/consultation/new"
                className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-900"
              >
                Request a consultation
              </Link>
              <Link
                to="/patient/doctor"
                className="inline-flex items-center justify-center rounded-xl border border-white/30 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Browse doctors
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 sm:min-w-52">
            <p className="text-xs font-medium text-emerald-100">Patient ID</p>
            <p className="mt-1 break-all font-mono text-sm font-semibold">
              {currentUser?.id || 'Not available'}
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Care summary">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className={`${sectionCardClass} p-5`}
          >
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              {stat.label}
            </p>
            <p className="mt-2 text-3xl font-semibold tracking-tight">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {stat.detail}
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(17rem,0.85fr)]">
        <div className="space-y-5">
          <section className={sectionCardClass}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Recent activity</h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Your latest consultations and health records.
                </p>
              </div>
              <Link
                to="/patient/consultations"
                className="text-sm font-semibold text-emerald-800 hover:text-emerald-950 dark:text-emerald-300 dark:hover:text-emerald-200"
              >
                View consultations
              </Link>
            </div>

            {recentActivity.length > 0 ? (
              <ul className="mt-5 divide-y divide-slate-100 dark:divide-slate-800">
                {recentActivity.map((activity) => (
                  <li
                    key={activity.id}
                    className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {activity.title}
                      </p>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        {activity.detail}
                        {formatDate(activity.date) && ` · ${formatDate(activity.date)}`}
                      </p>
                    </div>
                    <span
                      className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${activity.statusClass}`}
                    >
                      {activity.status}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-5 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-5 dark:border-slate-700 dark:bg-slate-800/50">
                <p className="text-sm font-medium">No activity yet</p>
                <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  Your consultation requests and medical records will appear here.
                </p>
                <Link
                  to="/patient/consultation/new"
                  className="mt-4 inline-flex rounded-lg bg-emerald-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                >
                  Start a consultation
                </Link>
              </div>
            )}
          </section>

          <section className={sectionCardClass}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Quick actions</h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Get to the care tools you use most.
                </p>
              </div>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  label: 'Find a doctor',
                  description: 'Browse specialties and profiles',
                  to: '/patient/doctor',
                },
                {
                  label: 'Medical history',
                  description: 'Review your health records',
                  to: '/patient/medical-history',
                },
                {
                  label: 'Consultations',
                  description: 'Check request status',
                  to: '/patient/consultations',
                },
                {
                  label: 'Messages',
                  description: 'Open your doctor conversations',
                  to: '/patient/messages',
                },
              ].map((action) => (
                <Link
                  key={action.label}
                  to={action.to}
                  className="rounded-xl border border-slate-200 p-4 transition hover:border-emerald-300 hover:bg-emerald-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:hover:border-emerald-800 dark:hover:bg-emerald-950/30"
                >
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    {action.label}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500 dark:text-slate-400">
                    {action.description}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-5" aria-label="Patient information">
          <section className={sectionCardClass}>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-base font-semibold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
                {getInitials(currentUser?.fullName)}
              </span>
              <div className="min-w-0">
                <h2 className="truncate text-lg font-semibold">
                  {currentUser?.fullName || 'Patient profile'}
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Personal health profile
                </p>
              </div>
            </div>
            <dl className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm dark:border-slate-800">
              {[
                ['Blood group', currentUser?.bloodGroup],
                ['Date of birth', currentUser?.dateOfBirth ? formatDate(currentUser.dateOfBirth) : ''],
                ['Phone', currentUser?.phone],
                ['Emergency contact', currentUser?.emergencyPhone],
              ].map(([label, value]) => (
                <div key={label} className="flex items-start justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400">{label}</dt>
                  <dd className="max-w-[60%] break-words text-right font-medium text-slate-800 dark:text-slate-200">
                    {value || 'Not provided'}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <ProviderList
            title="Doctors"
            providers={doctors}
            getLabel={(doctor) => doctor.specialization || 'Doctor'}
            emptyMessage="Doctor profiles will appear here when available."
            to="/patient/doctor"
          />
          <ProviderList
            title="Pharmacy team"
            providers={pharmacists}
            getLabel={() => 'Pharmacy'}
            emptyMessage="Pharmacy contacts will appear here when available."
          />
        </aside>
      </section>
    </div>
  );
};

export default PatientOverview;
