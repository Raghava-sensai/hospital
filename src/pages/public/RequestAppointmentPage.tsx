import React, { useState } from 'react';
import { AlertCircle, CalendarCheck, CheckCircle2, PhoneCall } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { PreviewStateGate, SuccessBanner } from '../../components/ui';
import { getRelativeDateISO } from '../../data/seedData';
import { AppointmentRequest } from '../../types';

export function RequestAppointmentPage() {
  const {
    state,
    submitAppointmentRequest,
    navigate,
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
      setError('Please confirm consent for the hospital desk to contact you.');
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
            <p style={{ margin: 0, color: '#4B5563' }}>
              Submit an appointment request below, or sign in to pick a live time slot and receive
              an instant token.
            </p>
          </div>
          <a
            href={buildPageUrl('patient', state.currentPatient ? 'book' : 'signin')}
            className="btn btn-secondary btn-full-mobile"
          >
            <CalendarCheck size={18} aria-hidden="true" />
            <span>Instant Slot &amp; Token Booking</span>
          </a>
        </div>

        <section className="grid-cards">
          <div className="card stack-md">
            <h2 style={{ margin: 0 }}>Request an Appointment</h2>

            {submitted ? (
              <div className="stack-md">
                <SuccessBanner message="Appointment request received!" />
                <div className="section-offwhite stack-sm">
                  <p style={{ margin: 0 }}>
                    <strong>Reference:</strong> {submitted.id.toUpperCase()}
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>Patient:</strong> {submitted.patientName} ({submitted.mobile})
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>Treatment / Department:</strong> {submitted.treatment}
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>Preferred Date &amp; Window:</strong> {submitted.preferredDate} •{' '}
                    {submitted.preferredTime}
                  </p>
                  <p style={{ margin: 0, color: '#4B5563' }}>
                    <strong>Please note:</strong> This is a request and is not a confirmed slot
                    until hospital reception contacts you or confirms it on the Reception Queue
                    Board.
                  </p>
                </div>

                <div className="row-wrap">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => navigate('reception', 'queue')}
                  >
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>View in Reception Queue (Demo)</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-subtle"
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
                    Brief Note (Optional — avoid sensitive medical history)
                  </label>
                  <textarea
                    id="req-msg"
                    className="form-textarea"
                    placeholder="e.g. First consultation for knee pain, prefer morning slot"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <label className="row-wrap" style={{ cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={consentChecked}
                    onChange={(e) => setConsentChecked(e.target.checked)}
                    style={{ width: '22px', height: '22px' }}
                  />
                  <span>
                    I consent to Arogya Care Hospital contacting me regarding this appointment
                    request.
                  </span>
                </label>

                <button type="submit" className="btn btn-primary btn-full-mobile">
                  <CalendarCheck size={18} aria-hidden="true" />
                  <span>Submit Appointment Request</span>
                </button>
              </form>
            )}
          </div>

          {/* Right column: Phone & Instant Booking alternatives */}
          <div className="stack-md">
            <div className="card stack-sm">
              <h2 style={{ margin: 0 }}>Need Direct Help?</h2>
              <p style={{ margin: 0 }}>
                <strong>Appointment Desk:</strong> +91 80 4100 0200 (Mon–Sat, 8:00 AM – 8:00 PM)
              </p>
              <p style={{ margin: 0, color: '#4B5563' }}>
                <strong>WhatsApp Desk (Demo):</strong> +91 98450 00108
              </p>
              <div>
                <a href="tel:+918041000200" className="btn btn-secondary">
                  <PhoneCall size={18} aria-hidden="true" />
                  <span>Call Appointment Desk</span>
                </a>
              </div>
            </div>

            <div className="card stack-sm" style={{ borderColor: '#B91C1C' }}>
              <h3 style={{ margin: 0, color: '#B91C1C' }}>Medical Emergency?</h3>
              <p style={{ margin: 0 }}>
                Do not use an appointment request form for urgent or emergency symptoms. Call{' '}
                <strong>108</strong> immediately or visit our 24×7 Emergency wing.
              </p>
            </div>
          </div>
        </section>
      </div>
    </PreviewStateGate>
  );
}
