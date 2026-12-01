import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getInitials, sectionCardClass } from './patientSections.js';

const healthTopics = ['COVID-19', 'Malaria', 'Cancer'];

const ProviderList = ({ title, providers, emptyMessage, getLabel }) => (
  <section className={sectionCardClass}>
    <h2 className="text-lg font-semibold">{title}</h2>
    {providers.length > 0 ? (
      <ul className="mt-4 space-y-4">
        {providers.map((provider) => (
          <li key={provider.id}>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {getLabel(provider)}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
              {provider.fullName}
            </p>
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

const PatientOverview = ({ doctors, pharmacists }) => {
  const [likedProviders, setLikedProviders] = useState([]);

  const toggleLike = (providerId) => {
    setLikedProviders((currentLikes) =>
      currentLikes.includes(providerId)
        ? currentLikes.filter((id) => id !== providerId)
        : [...currentLikes, providerId]
    );
  };

  return (
    <section className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(17rem,0.9fr)]">
      <div className="space-y-4" aria-label="Care team updates">
        {pharmacists.length === 0 && (
          <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-300">
            Pharmacy updates will appear here when available.
          </p>
        )}

      </div>

      <aside className="space-y-5" aria-label="Health community information">
        <section className={sectionCardClass}>
          <h2 className="text-lg font-semibold">Trending Diseases</h2>
          <ul className="mt-4 space-y-4">
            {healthTopics.map((topic) => (
              <li key={topic}>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Health topic
                </p>
                <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                  {topic}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <ProviderList
          title="Doctors"
          providers={doctors}
          getLabel={(doctor) => doctor.specialization || 'Doctor'}
          emptyMessage="Doctor profiles will appear here when available."
        />
        <ProviderList
          title="Pharmacists"
          providers={pharmacists}
          getLabel={() => 'Pharmacy team'}
          emptyMessage="Pharmacy contacts will appear here when available."
        />

        <section className={sectionCardClass}>
          <h2 className="text-lg font-semibold">Insurance</h2>
          <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
            Contact your hospital team for insurance and coverage information.
          </p>
        </section>
      </aside>
    </section>
  );
};

export default PatientOverview;
