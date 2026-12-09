import React, { useState } from 'react';
import { AlertCircle, CalendarCheck, FileLock2, Mail, MapPin, PhoneCall } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { PreviewStateGate, SuccessBanner } from '../../components/ui';

export function ContactPoliciesPage() {
  const { buildPageUrl, uiPreview, setUiPreview } = useHospital();
  const [enqName, setEnqName] = useState('');
  const [enqPhone, setEnqPhone] = useState('');
  const [enqMsg, setEnqMsg] = useState('');
  const [enqError, setEnqError] = useState('');
  const [enqSent, setEnqSent] = useState(false);

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enqName.trim() || enqPhone.replace(/\D/g, '').length < 10 || !enqMsg.trim()) {
      setEnqError('Please enter your name, a 10-digit phone number, and your enquiry message.');
      return;
    }
    setEnqError('');
    setEnqSent(true);
    setEnqName('');
    setEnqPhone('');
    setEnqMsg('');
  };

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="Contact information unavailable"
    >
      <div className="stack-lg">
        <div className="row-between">
          <div>
            <h1>Contact Us &amp; Patient Policies</h1>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Hospital address, opening hours, directions, enquiry form, and privacy/consent
              policy.
            </p>
          </div>
          <a
            href={buildPageUrl('public', 'request-appointment')}
            className="btn btn-primary btn-full-mobile"
          >
            <CalendarCheck size={18} aria-hidden="true" />
            <span>Book Appointment</span>
          </a>
        </div>

        <section className="grid-cards">
          <div className="card stack-sm">
            <h2>Hospital Address &amp; Timings</h2>
            <p style={{ margin: 0 }}>
              <MapPin size={18} color="#1D4ED8" aria-hidden="true" />{' '}
              <strong>Arogya Care Multispecialty Hospital</strong>
              <br />
              42 Health Park Road, 100 Feet Main, Indiranagar, Bengaluru 560038
            </p>
            <p style={{ margin: 0 }}>
              <PhoneCall size={18} color="#B91C1C" aria-hidden="true" />{' '}
              <strong>24×7 Emergency:</strong> 108 / +91 80 4100 0108
            </p>
            <p style={{ margin: 0 }}>
              <strong>Appointment Helpdesk:</strong> +91 80 4100 0200 (Mon–Sat, 8:00 AM – 8:00 PM)
            </p>
            <p style={{ margin: 0 }}>
              <Mail size={16} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
              <strong>Email (Demo):</strong> care@arogyacare.example
            </p>
            <p style={{ margin: 0, color: '#4B5563' }}>
              <strong>Parking &amp; Accessibility:</strong> Ground-level ramp entry and patient
              parking available near the main gate.
            </p>
          </div>

          {/* Map Picture (Self-contained clean SVG campus map) */}
          <div className="card stack-sm">
            <h2>Campus Map &amp; Directions</h2>
            <svg
              viewBox="0 0 420 220"
              width="100%"
              role="img"
              aria-label="Illustration map of Arogya Care Hospital on Health Park Road near Metro Station"
              style={{
                borderRadius: '8px',
                border: '1px solid #D1D5DB',
                backgroundColor: '#F7F9FC',
              }}
            >
              <rect x="0" y="0" width="420" height="220" fill="#F7F9FC" />
              <rect x="0" y="130" width="420" height="28" fill="#E5E7EB" />
              <rect x="275" y="0" width="26" height="220" fill="#E5E7EB" />
              <text x="16" y="149" fill="#1F2937" fontSize="12" fontWeight="600">
                Health Park Road (Main Entrance)
              </text>
              <text x="195" y="22" fill="#4B5563" fontSize="11" fontWeight="600">
                100 Ft Road
              </text>
              <rect
                x="44"
                y="34"
                width="190"
                height="82"
                rx="8"
                fill="#FFFFFF"
                stroke="#1D4ED8"
                strokeWidth="2.5"
              />
              <rect x="60" y="50" width="28" height="28" rx="4" fill="#1D4ED8" />
              <rect x="71" y="55" width="6" height="18" fill="#FFFFFF" />
              <rect x="65" y="61" width="18" height="6" fill="#FFFFFF" />
              <text x="98" y="63" fill="#1F2937" fontSize="13" fontWeight="700">
                Arogya Care Hospital
              </text>
              <text x="98" y="81" fill="#4B5563" fontSize="11">
                OPD Wings A, B &amp; C • Integrative
              </text>
              <text x="60" y="102" fill="#B91C1C" fontSize="11" fontWeight="700">
                Emergency Gate → East Side
              </text>
              <rect
                x="315"
                y="45"
                width="88"
                height="50"
                rx="6"
                fill="#FFFFFF"
                stroke="#1F2937"
                strokeWidth="1.5"
              />
              <text x="326" y="68" fill="#1D4ED8" fontSize="12" fontWeight="700">
                Metro (300m)
              </text>
              <text x="326" y="84" fill="#4B5563" fontSize="11">
                Indiranagar Stn
              </text>
              <rect
                x="60"
                y="172"
                width="160"
                height="34"
                rx="6"
                fill="#FFFFFF"
                stroke="#D1D5DB"
              />
              <text x="78" y="193" fill="#1F2937" fontSize="11" fontWeight="600">
                Patient &amp; Ambulance Parking
              </text>
            </svg>
          </div>
        </section>

        {/* Patient Enquiry Form */}
        <section className="card stack-md">
          <h2 style={{ margin: 0 }}>General Patient Enquiry</h2>
          <p style={{ margin: 0, color: '#4B5563' }}>
            Please avoid sharing detailed personal medical history in a general enquiry form.
          </p>

          {enqSent && (
            <SuccessBanner
              message="Enquiry received! Our front desk will respond during hospital hours."
              onDismiss={() => setEnqSent(false)}
            />
          )}
          {enqError && (
            <div className="banner-error" role="alert">
              <div className="row-wrap">
                <AlertCircle size={20} aria-hidden="true" />
                <span>{enqError}</span>
              </div>
            </div>
          )}

          <form className="stack-md" onSubmit={handleEnquiry} noValidate>
            <div className="grid-cards">
              <div className="form-field">
                <label htmlFor="enq-name" className="form-label">
                  Your Name
                </label>
                <input
                  id="enq-name"
                  type="text"
                  className="form-input"
                  value={enqName}
                  onChange={(e) => setEnqName(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="enq-phone" className="form-label">
                  Phone Number
                </label>
                <input
                  id="enq-phone"
                  type="tel"
                  className="form-input"
                  value={enqPhone}
                  onChange={(e) => setEnqPhone(e.target.value)}
                />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="enq-msg" className="form-label">
                Question or Enquiry
              </label>
              <textarea
                id="enq-msg"
                className="form-textarea"
                value={enqMsg}
                onChange={(e) => setEnqMsg(e.target.value)}
                placeholder="Ask about timings, directions, or available departments..."
              />
            </div>
            <div>
              <button type="submit" className="btn btn-secondary">
                Send Enquiry
              </button>
            </div>
          </form>
        </section>

        {/* Sample Privacy & Consent Policy */}
        <section className="section-offwhite stack-md">
          <div className="row-wrap">
            <FileLock2 size={22} color="#1D4ED8" aria-hidden="true" />
            <h2 style={{ margin: 0 }}>Privacy, Consent &amp; Medical Disclaimer</h2>
          </div>

          <div className="card stack-sm">
            <h3>1. Prototype Data Notice</h3>
            <p style={{ margin: 0 }}>
              This clickable prototype uses fictional patient, doctor, and prescription records to
              test screen layout and clinic workflows. No real personal health data is transmitted
              or stored on any external server.
            </p>
          </div>

          <div className="card stack-sm">
            <h3>2. Explicit Consent Before Sharing with the Medical Store</h3>
            <p style={{ margin: 0 }}>
              When a doctor finishes writing a prescription, it is saved to the patient&apos;s{' '}
              <strong>My Reports</strong> area first. The hospital medical store{' '}
              <strong>cannot view or prepare</strong> the prescription until the patient explicitly
              taps <strong>Consent &amp; Share with Medical Store</strong>.
            </p>
          </div>

          <div className="card stack-sm">
            <h3>3. Medical Disclaimer</h3>
            <p style={{ margin: 0 }}>
              General information on treatment pages (including Acupuncture and Ayurveda) is for
              patient awareness and does not replace an individual medical consultation or
              emergency care.
            </p>
          </div>
        </section>
      </div>
    </PreviewStateGate>
  );
}
