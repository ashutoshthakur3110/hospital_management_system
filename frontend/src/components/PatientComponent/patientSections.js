export const patientSections = [
  {
    id: 'home',
    label: 'Home',
    path: '/patient',
    icon: 'M3 10.5 12 3l9 7.5M5 9v12h14V9M9 21v-6h6v6',
  },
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
    id: 'consultations',
    label: 'Consultations',
    path: '/patient/consultations',
    icon: 'M8 12h8m-8 4h5m5 5H6a2 2 0 01-2-2V5a2 2 0 012-2h8l5 5v11a2 2 0 01-2 2zM14 3v5h5',
  },
];

export const sectionCardClass =
  'w-full rounded-2xl border border-emerald-900/10 bg-white p-6 text-slate-900 shadow-sm shadow-emerald-950/5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';

export const formatDate = (date) => {
  if (!date) return '';

  const parsedDate = new Date(date);
  return Number.isNaN(parsedDate.getTime())
    ? ''
    : parsedDate.toLocaleDateString();
};

export const getInitials = (name = '') =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('') || 'PT';
