import React, { useState } from 'react';
import { AlertCircle, CalendarCheck, FileLock2, Mail, MapPin, PhoneCall } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { SITE_CONTENT } from '../../config/siteContent';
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
      setEnqError('Please enter your name, a 10-digit phone number, and your message.');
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
            <h1>Contact Us &amp; Policies</h1>
            <p style={{ margin: 0, color: '#475569' }}>
              Clinic address, timings, enquiry form, and patient privacy notice.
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
            <h2>Location &amp; Hours</h2>
            <p style={{ margin: 0 }}>
              <MapPin size={17} color="#059669" aria-hidden="true" />{' '}
              <strong>{SITE_CONTENT.hospitalName}</strong>
              <br />
              {SITE_CONTENT.address}
            </p>
            <p style={{ margin: 0 }}>
              <PhoneCall size={17} color="#1D4ED8" aria-hidden="true" />{' '}
              <strong>Phone:</strong> {SITE_CONTENT.phoneDisplay} •{' '}
              <strong>Emergency:</strong> {SITE_CONTENT.emergencyNumber}
            </p>
            <p style={{ margin: 0 }}>
              <Mail size={16} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
              <strong>Email:</strong> {SITE_CONTENT.email}
            </p>
            <p style={{ margin: 0, color: '#475569' }}>
              <strong>OPD Hours:</strong> {SITE_CONTENT.hours.opd}
            </p>
          </div>

          <div className="surface-band stack-sm">
            <h2>Location Map</h2>
            <p style={{ margin: 0, color: '#475569' }}>
              Replace this block with your embedded Google Maps iframe or clinic directions.
            </p>
          </div>
        </section>

        <section className="card stack-md">
          <h2 style={{ margin: 0 }}>Patient Enquiry</h2>

          {enqSent && (
            <SuccessBanner
              message="Enquiry submitted."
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
                Message
              </label>
              <textarea
                id="enq-msg"
                className="form-textarea"
                value={enqMsg}
                onChange={(e) => setEnqMsg(e.target.value)}
                placeholder="Ask about timings, directions, or consultations..."
              />
            </div>
            <div>
              <button type="submit" className="btn btn-primary">
                Send Enquiry
              </button>
            </div>
          </form>
        </section>

        <section className="section-offwhite stack-sm">
          <div className="row-wrap">
            <FileLock2 size={20} color="#059669" aria-hidden="true" />
            <h2 style={{ margin: 0 }}>Privacy &amp; Consent Policy</h2>
          </div>
          <p style={{ margin: 0, color: '#475569' }}>
            Prescriptions are held privately in the patient portal until explicit consent is
            granted to share them with the pharmacy. Add your official hospital privacy policy,
            terms, and medical disclaimer text here.
          </p>
        </section>
      </div>
    </PreviewStateGate>
  );
}
