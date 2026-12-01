import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';

const DoctorConsultationInbox = () => {
  const { currentUser, consultationRequests, approveConsultationRequest } =
    useAuth();
  const [errorMessage, setErrorMessage] = useState('');
  const requests = consultationRequests.filter(
    (request) =>
      request.status === 'pending' &&
      (!request.assignedDoctorId ||
        request.assignedDoctorId === currentUser?.id)
  );

  const handleApprove = (requestId) => {
    const result = approveConsultationRequest(requestId);
    setErrorMessage(result.success ? '' : result.message);
  };

  return (
    <section className="mt-8" aria-labelledby="doctor-consultations-heading">
      <div className="mb-4">
        <h2
          id="doctor-consultations-heading"
          className="text-xl font-semibold"
        >
          Pending consultations
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Review patient details and approve completed consultations.
        </p>
      </div>

      {errorMessage && (
        <p
          role="alert"
          className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-200"
        >
          {errorMessage}
        </p>
      )}

      {requests.length === 0 ? (
        <article className="rounded-2xl border border-emerald-900/10 bg-white p-6 text-sm text-slate-600 shadow-sm shadow-emerald-950/5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          No pending consultations.
        </article>
      ) : (
        <ul className="space-y-4">
          {requests.map((request) => (
            <li key={request.id}>
              <article className="rounded-2xl border border-emerald-900/10 bg-white p-6 text-slate-900 shadow-sm shadow-emerald-950/5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">{request.disease}</h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      Patient: {request.patientName}
                    </p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      Requested doctor: {request.doctorName}
                    </p>
                  </div>
                  <time
                    dateTime={request.submittedAt}
                    className="text-xs text-slate-500 dark:text-slate-400"
                  >
                    {new Date(request.submittedAt).toLocaleString()}
                  </time>
                </div>

                {request.symptoms && (
                  <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {request.symptoms}
                  </p>
                )}
                {request.imageData && (
                  <img
                    src={request.imageData}
                    alt={`Patient-provided image for ${request.disease}`}
                    className="mt-4 max-h-72 max-w-full rounded-xl object-contain"
                  />
                )}
                <button
                  type="button"
                  onClick={() => handleApprove(request.id)}
                  className="mt-5 rounded-lg bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                >
                  Approve consultation
                </button>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default DoctorConsultationInbox;
