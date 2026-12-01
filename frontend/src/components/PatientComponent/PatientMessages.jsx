import { Link } from 'react-router-dom';
import { formatDate, sectionCardClass } from './patientSections.js';

const PatientMessages = ({ messages, doctorName }) => (
  <section aria-labelledby="messages-heading">
    <article className={sectionCardClass}>
      <div className="flex items-center justify-between gap-3">
        <h1 id="messages-heading" className="text-lg font-semibold">
          {doctorName ? `Chat with ${doctorName}` : 'Messages'}
        </h1>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
            {messages.length}
          </span>
          <Link
            to="/patient"
            className="text-sm font-semibold text-emerald-800 hover:text-emerald-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-emerald-300 dark:hover:text-emerald-100"
          >
            Back
          </Link>
        </div>
      </div>
      {messages.length === 0 ? (
        <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          Messages from your doctor and care team will appear here when
          available.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-700">
          {messages.map((message, index) => (
            <li
              key={message.id ?? `${message.date ?? 'message'}-${index}`}
              className="py-4 first:pt-0 last:pb-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="font-medium">
                  {message.subject || message.senderName || 'Care team message'}
                </h2>
                {formatDate(message.date) && (
                  <time
                    dateTime={message.date}
                    className="text-xs text-slate-500 dark:text-slate-400"
                  >
                    {formatDate(message.date)}
                  </time>
                )}
              </div>
              {message.subject && message.senderName && (
                <p className="mt-1 text-sm text-emerald-800 dark:text-emerald-300">
                  {message.senderName}
                </p>
              )}
              {message.body && (
                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {message.body}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </article>
  </section>
);

export default PatientMessages;
