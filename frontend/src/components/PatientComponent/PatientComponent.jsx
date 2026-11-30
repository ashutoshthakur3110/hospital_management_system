import DashboardLayout from '../DashboardLayout.jsx';

const patientShortcuts = [
  {
    id: 'doctors',
    label: 'Doctors',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 12a4 4 0 100-8 4 4 0 000 8zm7 9a7 7 0 00-14 0m14-11h3m-1.5-1.5v3" />
    ),
  },
  {
    id: 'medical-history',
    label: 'Medical history',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 3h7l5 5v13H8a2 2 0 01-2-2V5a2 2 0 012-2zm7 0v5h5M9 13h6m-6 4h6" />
    ),
  },
  {
    id: 'messages',
    label: 'Messages',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 11.5a8.5 8.5 0 01-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1121 11.5zM8 11.5h.01M12 11.5h.01M16 11.5h.01" />
    ),
  },
];

const PatientComponent = () => (
  <DashboardLayout
    section="Patient dashboard"
    description="Keep your health information and care journey close at hand."
  >
    <nav className="mb-8 grid gap-3 sm:grid-cols-3" aria-label="Patient shortcuts">
      {patientShortcuts.map(({ id, label, icon }) => (
        <a
          key={id}
          href={`#${id}`}
          className="flex min-h-16 items-center gap-3 rounded-2xl border border-emerald-900/10 bg-white px-5 py-4 text-sm font-semibold text-slate-800 shadow-sm shadow-emerald-950/5 transition hover:border-emerald-700/30 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-emerald-400/50 dark:hover:bg-slate-800"
        >
          <svg className="h-5 w-5 shrink-0 text-emerald-800 dark:text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            {icon}
          </svg>
          {label}
        </a>
      ))}
    </nav>

    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Patient services">
      {[
        {
          title: 'Appointments',
          description: 'Review upcoming visits and care schedules.',
        },
        {
          id: 'medical-history',
          title: 'Medical history',
          description: 'Keep track of your health history and visit notes.',
        },
        {
          id: 'doctors',
          title: 'Doctors',
          description: 'See the doctors and care team supporting you.',
        },
        {
          id: 'messages',
          title: 'Messages',
          description: 'Messages from your care team will appear here.',
        },
      ].map(({ id, title, description }) => (
        <article
          key={title}
          id={id}
          className="scroll-mt-6 rounded-2xl border border-emerald-900/10 bg-white p-6 text-slate-900 shadow-sm shadow-emerald-950/5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          <h2 className="text-base font-semibold">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            {description}
          </p>
        </article>
      ))}
    </section>
  </DashboardLayout>
);

export default PatientComponent;
