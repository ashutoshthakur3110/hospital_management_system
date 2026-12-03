import { Link } from 'react-router-dom';
import { patientSections } from './patientSections.js';

const PatientNavigation = ({ activeSection }) => (
  <nav
    className="flex flex-wrap gap-1 sm:gap-2"
    aria-label="Patient dashboard navigation"
  >
    {patientSections.map(({ id, label, path, icon }) => {
      const isActive = activeSection?.id === id;

      return (
        <Link
          key={id}
          to={path}
          aria-label={label}
          aria-current={isActive ? 'page' : undefined}
          className={`flex items-center gap-2 rounded-xl border px-2 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 sm:px-3 ${
            isActive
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
          <span className="hidden sm:inline">{label}</span>
        </Link>
      );
    })}
  </nav>
);

export default PatientNavigation;
