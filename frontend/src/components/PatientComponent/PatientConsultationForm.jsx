import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { sectionCardClass } from './patientSections.js';

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
const SUPPORTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
];

const PatientConsultationForm = ({ doctors }) => {
  const navigate = useNavigate();
  const { submitConsultationRequest } = useAuth();
  const [doctorId, setDoctorId] = useState('');
  const [disease, setDisease] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [imageData, setImageData] = useState('');
  const [imageName, setImageName] = useState('');
  const [isReadingImage, setIsReadingImage] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleImageChange = (event) => {
    const imageFile = event.target.files?.[0];
    if (!imageFile) return;

    if (!SUPPORTED_IMAGE_TYPES.includes(imageFile.type)) {
      setErrorMessage('Choose a JPEG, PNG, GIF, or WebP image.');
      event.target.value = '';
      return;
    }

    if (imageFile.size > MAX_IMAGE_SIZE_BYTES) {
      setErrorMessage('The consultation image must be 5 MB or smaller.');
      event.target.value = '';
      return;
    }

    setIsReadingImage(true);
    setErrorMessage('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setErrorMessage('Could not read the selected image.');
        setIsReadingImage(false);
        return;
      }

      setImageData(reader.result);
      setImageName(imageFile.name);
      setIsReadingImage(false);
    };
    reader.onerror = () => {
      setErrorMessage('Could not read the selected image.');
      setIsReadingImage(false);
    };
    reader.readAsDataURL(imageFile);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!doctorId) {
      setErrorMessage('Choose a doctor for this consultation.');
      return;
    }
    if (!disease.trim()) {
      setErrorMessage('Enter the disease or condition you need help with.');
      return;
    }
    if (isReadingImage) {
      setErrorMessage('Wait for the selected image to finish loading.');
      return;
    }

    setIsSubmitting(true);
    const result = submitConsultationRequest({
      doctorId,
      disease,
      symptoms,
      imageData,
    });

    if (!result.success) {
      setErrorMessage(result.message);
      setIsSubmitting(false);
      return;
    }

    navigate('/patient/consultations');
  };

  return (
    <section className="mx-auto max-w-3xl" aria-labelledby="consultation-heading">
      <article className={sectionCardClass}>
        <div className="mb-6">
          <h1 id="consultation-heading" className="text-2xl font-semibold">
            Consult with a doctor
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            Share what you need help with. Your request will stay pending until
            the selected doctor reviews it.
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

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="consultation-doctor"
              className="mb-1 block text-sm font-medium"
            >
              Doctor
            </label>
            <select
              id="consultation-doctor"
              value={doctorId}
              onChange={(event) => setDoctorId(event.target.value)}
              required
              disabled={doctors.length === 0 || isSubmitting}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="">Select a doctor</option>
              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.fullName}
                  {doctor.specialization
                    ? ` — ${doctor.specialization}`
                    : ''}
                </option>
              ))}
            </select>
            {doctors.length === 0 && (
              <p className="mt-2 text-sm text-rose-700 dark:text-rose-300">
                There are no registered doctors available yet.
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="consultation-disease"
              className="mb-1 block text-sm font-medium"
            >
              Disease or condition
            </label>
            <input
              id="consultation-disease"
              value={disease}
              onChange={(event) => setDisease(event.target.value)}
              required
              maxLength={120}
              placeholder="Enter the disease or condition"
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="consultation-symptoms"
              className="mb-1 block text-sm font-medium"
            >
              Symptoms or additional details
              <span className="ml-1 font-normal text-slate-500">(optional)</span>
            </label>
            <textarea
              id="consultation-symptoms"
              value={symptoms}
              onChange={(event) => setSymptoms(event.target.value)}
              rows={4}
              maxLength={2000}
              placeholder="Describe your symptoms or any details the doctor should know"
              className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="consultation-image"
              className="mb-1 block text-sm font-medium"
            >
              Supporting image
              <span className="ml-1 font-normal text-slate-500">(optional)</span>
            </label>
            <input
              id="consultation-image"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleImageChange}
              disabled={isSubmitting}
              className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-3 file:py-2 file:font-semibold file:text-emerald-800 hover:file:bg-emerald-100 dark:text-slate-300"
            />
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {isReadingImage
                ? 'Preparing image...'
                : imageName
                  ? `Selected: ${imageName}`
                  : 'JPEG, PNG, GIF, or WebP; maximum size 5 MB.'}
            </p>
            {imageData && (
              <img
                src={imageData}
                alt="Consultation image preview"
                className="mt-3 max-h-56 max-w-full rounded-xl object-contain"
              />
            )}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              disabled={doctors.length === 0 || isSubmitting || isReadingImage}
              className="rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:focus-visible:ring-offset-slate-900"
            >
              {isSubmitting ? 'Submitting request...' : 'Submit consultation request'}
            </button>
            <Link
              to="/patient/medical-history"
              className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Cancel
            </Link>
          </div>
        </form>
      </article>
    </section>
  );
};

export default PatientConsultationForm;
