import React, { useState } from 'react';
import { AlertCircle, CalendarCheck, PhoneCall } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { SITE_CONTENT } from '../../config/siteContent';
import { PreviewStateGate, SuccessBanner } from '../../components/ui';
import { getRelativeDateISO } from '../../data/seedData';
import { AppointmentRequest } from '../../types';

export function RequestAppointmentPage() {
  const {
    state,
    submitAppointmentRequest,
    buildPageUrl,
    uiPreview,
    setUiPreview,
  } = useHospital();

  const [patientName, setPatientName] = useState('');
  const [mobile, setMobile] = useState('');
  const [treatment, setTreatment] = useState(state.departments[0]?.name || 'General Medicine');
  const [preferredDate, setPreferredDate] = useState(getRelativeDateISO(1));
  const [preferredTime, setPreferredTime] = useState('Morning (9:00 AM – 12:00 PM)');
  const [message, setMessage] = useState('');
  const [consentChecked, setConsentChecked] = useState(true);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<AppointmentRequest | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = mobile.replace(/\D/g, '');
    if (!patientName.trim()) {
      setError('Please enter the patient name.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!consentChecked) {
      setError('Please confirm consent to be contacted regarding this appointment.');
      return;
    }

    setError('');
    const req = submitAppointmentRequest({
      patientName: patientName.trim(),
      mobile: digits.slice(-10),
      treatment,
      preferredDate,
      preferredTime,
      message: message.trim() || undefined,
    });
    setSubmitted(req);
  };

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="Appointment form unavailable"
    >
      <div className="stack-lg">
        <div className="row-between">
          <div>
            <h1>Appointments</h1>
            <p style={{ margin: 0, color: '#475569' }}>
              Request an appointment or sign in to select a live time slot.
            </p>
          </div>
          <a
            href={buildPageUrl('patient', state.currentPatient ? 'book' : 'signin')}
            className="btn btn-secondary"
          >
            <CalendarCheck size={18} aria-hidden="true" />
            <span>Direct Slot Booking</span>
          </a>
        </div>

        <section className="grid-cards">
          <div className="card stack-md">
            <h2 style={{ margin: 0 }}>Request an Appointment</h2>

            {submitted ? (
              <div className="stack-md">
                <SuccessBanner message="Appointment request submitted." />
                <div className="surface-band stack-sm">
                  <p style={{ margin: 0 }}>
                    <strong>Patient:</strong> {submitted.patientName} ({submitted.mobile})
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>Treatment:</strong> {submitted.treatment}
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>Preferred Date &amp; Window:</strong> {submitted.preferredDate} •{' '}
                    {submitted.preferredTime}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setSubmitted(null)}
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form className="stack-md" onSubmit={handleSubmit} noValidate>
                {error && (
                  <div className="banner-error" role="alert">
                    <div className="row-wrap">
                      <AlertCircle size={20} aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                  </div>
                )}

                <div className="form-field">
                  <label htmlFor="req-name" className="form-label">
                    Patient Name
                  </label>
                  <input
                    id="req-name"
                    type="text"
                    className="form-input"
                    placeholder="Full name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="req-mobile" className="form-label">
                    Mobile Number
                  </label>
                  <input
                    id="req-mobile"
                    type="tel"
                    className="form-input"
                    placeholder="10-digit mobile number"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="req-treatment" className="form-label">
                    Treatment / Department
                  </label>
                  <select
                    id="req-treatment"
                    className="form-select"
                    value={treatment}
                    onChange={(e) => setTreatment(e.target.value)}
                  >
                    {state.departments.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid-cards">
                  <div className="form-field">
                    <label htmlFor="req-date" className="form-label">
                      Preferred Date
                    </label>
                    <input
                      id="req-date"
                      type="date"
                      className="form-input"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="req-time" className="form-label">
                      Preferred Time (Optional)
                    </label>
                    <select
                      id="req-time"
                      className="form-select"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                    >
                      <option value="Morning (9:00 AM – 12:00 PM)">
                        Morning (9:00 AM – 12:00 PM)
                      </option>
                      <option value="Afternoon (2:00 PM – 5:00 PM)">
                        Afternoon (2:00 PM – 5:00 PM)
                      </option>
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="req-msg" className="form-label">
                    Notes (Optional)
                  </label>
                  <textarea
                    id="req-msg"
                    className="form-textarea"
                    placeholder="Optional scheduling note"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <label className="row-wrap" style={{ cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={consentChecked}
                    onChange={(e) => setConsentChecked(e.target.checked)}
                    style={{ width: '20px', height: '20px' }}
                  />
                  <span>
                    I consent to {SITE_CONTENT.hospitalName} contacting me regarding this request.
                  </span>
                </label>

                <button type="submit" className="btn btn-primary btn-full-mobile">
                  <CalendarCheck size={18} aria-hidden="true" />
                  <span>Submit Appointment Request</span>
                </button>
              </form>
            )}
          </div>

          <div className="stack-md">
            <div className="card stack-sm">
              <h2 style={{ margin: 0 }}>Phone Desk</h2>
              <p style={{ margin: 0 }}>{SITE_CONTENT.phoneDisplay}</p>
              <p style={{ margin: 0, color: '#475569' }}>{SITE_CONTENT.hours.opd}</p>
              <div>
                <a href={SITE_CONTENT.phoneHref} className="btn btn-secondary">
                  <PhoneCall size={18} aria-hidden="true" />
                  <span>Call Clinic</span>
                </a>
              </div>
            </div>

            <div className="surface-band stack-sm">
              <h3 style={{ margin: 0, color: '#B91C1C' }}>Emergency</h3>
              <p style={{ margin: 0, color: '#475569' }}>
                For urgent symptoms, call <strong>{SITE_CONTENT.emergencyNumber}</strong>{' '}
                immediately.
              </p>
            </div>
          </div>
        </section>
      </div>
    </PreviewStateGate>
  );
}
