import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getInitials, sectionCardClass } from './patientSections.js';

const healthTopics = ['COVID-19', 'Malaria', 'Cancer'];

const CareProviderCard = ({ provider, liked, onToggleLike }) => (
  <article className={sectionCardClass}>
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
            aria-label={liked ? `Unlike ${provider.fullName}` : `Like ${provider.fullName}`}
            aria-pressed={liked}
            onClick={onToggleLike}
            className="text-slate-500 transition hover:text-rose-500 dark:text-slate-300"
          >
            <svg
              className="h-5 w-5"
              fill={liked ? 'currentColor' : 'none'}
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

const PatientOverview = ({ doctors, pharmacists, disease }) => {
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
        {pharmacists.map((provider) => (
          <CareProviderCard
            key={provider.id}
            provider={provider}
            liked={likedProviders.includes(provider.id)}
            onToggleLike={() => toggleLike(provider.id)}
          />
        ))}
      </div>

      <aside className="space-y-5" aria-label="Health community information">
        <section className={sectionCardClass}>
          <h2 className="text-lg font-semibold">Current disease</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            {disease || 'No current disease has been provided.'}
          </p>
        </section>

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
