import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  Leaf,
  Newspaper,
  PhoneCall,
  PlusCircle,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { SITE_CONTENT } from '../../config/siteContent';
import { PreviewStateGate, StatusBadge, SuccessBanner } from '../../components/ui';
import { formatReadableDate, getRelativeDateISO } from '../../data/seedData';

export function HomePage() {
  const {
    state,
    navigate,
    openNewsArticle,
    openDoctorProfile,
    submitAppointmentRequest,
    setSelectedDoctorFilter,
    buildPageUrl,
    uiPreview,
    setUiPreview,
  } = useHospital();

  const [reqName, setReqName] = useState('');
  const [reqPhone, setReqPhone] = useState('');
  const [reqTreatment, setReqTreatment] = useState(state.departments[0]?.name || 'General Medicine');
  const [reqDate, setReqDate] = useState(getRelativeDateISO(1));
  const [reqError, setReqError] = useState('');
  const [reqSuccess, setReqSuccess] = useState('');

  const featuredDoctor = state.doctors[0];
  const featuredDept = state.departments.find((d) => d.id === featuredDoctor?.departmentId);

  const handleQuickRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = reqPhone.replace(/\D/g, '');
    if (!reqName.trim()) {
      setReqError('Please enter patient name.');
      return;
    }
    if (digits.length < 10) {
      setReqError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setReqError('');
    submitAppointmentRequest({
      patientName: reqName.trim(),
      mobile: digits.slice(-10),
      treatment: reqTreatment,
      preferredDate: reqDate,
    });
    setReqSuccess(
      `Request received for ${reqName.trim()} (${reqTreatment} on ${formatReadableDate(reqDate)}).`
    );
    setReqName('');
    setReqPhone('');
  };

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="No hospital information available"
    >
      <div className="stack-lg">
        {/* 1. HERO SECTION */}
        <section className="hero-banner">
          <div className="hero-grid">
            <div className="stack-md">
              <span className="hero-eyebrow">{SITE_CONTENT.heroEyebrow}</span>
              <h1 style={{ margin: 0 }}>{SITE_CONTENT.heroTitle}</h1>
              <p style={{ margin: 0, color: '#475569', maxWidth: '560px' }}>
                {SITE_CONTENT.heroSubtitle}
              </p>
              <div className="row-wrap">
                <a
                  href={buildPageUrl('public', 'request-appointment')}
                  className="btn btn-primary btn-full-mobile"
                >
                  <CalendarCheck size={19} aria-hidden="true" />
                  <span>Book Appointment</span>
                </a>
                <a
                  href={buildPageUrl('public', 'treatments')}
                  className="btn btn-secondary"
                >
                  <span>Explore Treatments</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Clean Architectural SVG Graphic */}
            <div aria-hidden="true">
              <svg viewBox="0 0 420 250" width="100%" style={{ display: 'block' }}>
                <defs>
                  <linearGradient id="heroFlow" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#059669" />
                    <stop offset="50%" stopColor="#EAB308" />
                    <stop offset="100%" stopColor="#1D4ED8" />
                  </linearGradient>
                </defs>
                <rect width="420" height="250" fill="url(#heroFlow)" opacity="0.14" />
                <line x1="0" y1="0" x2="420" y2="0" stroke="url(#heroFlow)" strokeWidth="6" />
                <line x1="0" y1="250" x2="420" y2="250" stroke="url(#heroFlow)" strokeWidth="2" />
                <circle cx="110" cy="125" r="46" fill="url(#heroFlow)" />
                <rect x="104" y="99" width="12" height="52" fill="#FFFFFF" />
                <rect x="84" y="119" width="52" height="12" fill="#FFFFFF" />
                <text x="180" y="112" fill="#0F172A" fontSize="18" fontWeight="700">
                  {SITE_CONTENT.hospitalName}
                </text>
                <text x="180" y="138" fill="#475569" fontSize="13" fontWeight="500">
                  {SITE_CONTENT.tagline}
                </text>
                <text x="180" y="168" fill="#065F46" fontSize="12" fontWeight="700">
                  {SITE_CONTENT.hours.opd}
                </text>
              </svg>
            </div>
          </div>
        </section>

        {/* 2. QUICK APPOINTMENT REQUEST */}
        <section className="surface-band stack-md">
          <div className="row-between">
            <div>
              <h2 style={{ margin: 0 }}>Quick Appointment Request</h2>
              <p style={{ margin: 0, color: '#475569' }}>
                Submit your preferred date or pick an exact consultation slot online.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('patient', state.currentPatient ? 'book' : 'signin')}
            >
              <span>Select Exact Slot</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>

          {reqSuccess && (
            <SuccessBanner message={reqSuccess} onDismiss={() => setReqSuccess('')} />
          )}
          {reqError && (
            <div className="banner-error" role="alert">
              <div className="row-wrap">
                <AlertCircle size={20} aria-hidden="true" />
                <span>{reqError}</span>
              </div>
            </div>
          )}

          <form className="quick-form-grid" onSubmit={handleQuickRequest} noValidate>
            <div className="form-field">
              <label htmlFor="quick-name" className="form-label">
                Patient Name
              </label>
              <input
                id="quick-name"
                type="text"
                className="form-input"
                placeholder="Full name"
                value={reqName}
                onChange={(e) => setReqName(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="quick-phone" className="form-label">
                Phone Number
              </label>
              <input
                id="quick-phone"
                type="tel"
                className="form-input"
                placeholder="10-digit mobile"
                value={reqPhone}
                onChange={(e) => setReqPhone(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="quick-treatment" className="form-label">
                Treatment
              </label>
              <select
                id="quick-treatment"
                className="form-select"
                value={reqTreatment}
                onChange={(e) => setReqTreatment(e.target.value)}
              >
                {state.departments.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="quick-date" className="form-label">
                Preferred Date
              </label>
              <input
                id="quick-date"
                type="date"
                className="form-input"
                value={reqDate}
                onChange={(e) => setReqDate(e.target.value)}
              />
            </div>

            <div className="form-field" style={{ justifyContent: 'flex-end' }}>
              <button type="submit" className="btn btn-primary btn-full-mobile">
                Request Appointment
              </button>
            </div>
          </form>
        </section>

        {/* 3. ABOUT & HOURS */}
        <section className="grid-cards">
          <div className="card stack-sm">
            <h2>{SITE_CONTENT.about.heading}</h2>
            <p style={{ margin: 0, color: '#475569' }}>{SITE_CONTENT.about.lead}</p>
            <div>
              <a href={buildPageUrl('public', 'about')} className="btn btn-secondary">
                <span>Read About Us</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="card stack-sm">
            <h2>Timings &amp; Emergency</h2>
            <p style={{ margin: 0 }}>
              <strong>OPD:</strong> {SITE_CONTENT.hours.opd}
            </p>
            <p style={{ margin: 0, color: '#475569' }}>
              <strong>Emergency:</strong> {SITE_CONTENT.hours.emergency} (Helpline{' '}
              {SITE_CONTENT.emergencyNumber})
            </p>
            <p style={{ margin: 0, color: '#475569' }}>{SITE_CONTENT.address}</p>
            <div>
              <a href={buildPageUrl('public', 'contact')} className="btn btn-secondary">
                <span>Contact &amp; Directions</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 4. FEATURED TREATMENTS */}
        <section className="stack-md">
          <div className="row-between">
            <h2 style={{ margin: 0 }}>Treatments</h2>
            <a href={buildPageUrl('public', 'treatments')} className="btn btn-secondary">
              <span>All Treatments</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="grid-cards">
            <article className="card stack-sm">
              <div className="row-wrap">
                <Sparkles size={20} color="#059669" aria-hidden="true" />
                <h3 style={{ margin: 0 }}>{SITE_CONTENT.acupuncture.title}</h3>
              </div>
              <p style={{ margin: 0, color: '#475569' }}>{SITE_CONTENT.acupuncture.subtitle}</p>
              <div>
                <a href={buildPageUrl('public', 'acupuncture')} className="btn btn-secondary">
                  <span>Learn More</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
            </article>

            <article className="card stack-sm">
              <div className="row-wrap">
                <Leaf size={20} color="#1D4ED8" aria-hidden="true" />
                <h3 style={{ margin: 0 }}>{SITE_CONTENT.ayurveda.title}</h3>
              </div>
              <p style={{ margin: 0, color: '#475569' }}>{SITE_CONTENT.ayurveda.subtitle}</p>
              <div>
                <a href={buildPageUrl('public', 'ayurveda')} className="btn btn-secondary">
                  <span>Learn More</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* 5. MEET OUR DOCTOR */}
        {featuredDoctor && (
          <section className="section-offwhite stack-md">
            <div className="row-between">
              <h2 style={{ margin: 0 }}>Meet Our Doctor</h2>
              <a href={buildPageUrl('public', 'doctors')} className="btn btn-secondary">
                <span>All Doctors ({state.doctors.length})</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>

            <div className="grid-cards">
              <div className="stack-sm">
                <h3 style={{ margin: 0 }}>{featuredDoctor.name}</h3>
                <p style={{ margin: 0, color: '#065F46', fontWeight: 600 }}>
                  {featuredDept?.name} • {featuredDoctor.qualification}
                </p>
                <p style={{ margin: 0, color: '#475569' }}>{featuredDoctor.bio}</p>
              </div>

              <div className="row-wrap" style={{ alignItems: 'center' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => openDoctorProfile(featuredDoctor.id)}
                >
                  <Stethoscope size={17} aria-hidden="true" />
                  <span>View Profile</span>
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setSelectedDoctorFilter(featuredDoctor.id);
                    navigate('patient', state.currentPatient ? 'book' : 'signin');
                  }}
                >
                  <CalendarCheck size={17} aria-hidden="true" />
                  <span>Book Consultation</span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* 6. WHY CHOOSE US */}
        <section className="stack-md">
          <h2 style={{ margin: 0 }}>Key Highlights</h2>
          <div className="grid-cards">
            {SITE_CONTENT.whyChooseUs.map((item) => (
              <div key={item.title} className="card stack-sm">
                <div className="row-wrap">
                  <CheckCircle2 size={18} color="#059669" aria-hidden="true" />
                  <h3 style={{ margin: 0 }}>{item.title}</h3>
                </div>
                <p style={{ margin: 0, color: '#475569' }}>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. HOSPITAL NEWS (Empty-ready so user adds their own news) */}
        <section className="stack-md">
          <div className="row-between">
            <h2 style={{ margin: 0 }}>News &amp; Announcements</h2>
            <div className="row-wrap">
              <a href={buildPageUrl('public', 'news-upload')} className="btn btn-secondary">
                <PlusCircle size={17} aria-hidden="true" />
                <span>Upload News</span>
              </a>
              <a href={buildPageUrl('public', 'news')} className="btn btn-subtle">
                All News ({state.news.length})
              </a>
            </div>
          </div>

          {state.news.length === 0 ? (
            <div className="surface-band row-between">
              <p style={{ margin: 0, color: '#475569' }}>
                No announcements published yet. Add your first hospital update or health camp
                notice.
              </p>
              <a href={buildPageUrl('public', 'news-upload')} className="btn btn-secondary">
                Publish First News
              </a>
            </div>
          ) : (
            <div className="grid-cards">
              {state.news.slice(0, 2).map((article) => (
                <article key={article.id} className="card stack-sm">
                  <div className="row-between">
                    <span style={{ color: '#059669', fontWeight: 700 }}>{article.category}</span>
                    <StatusBadge status={article.status} />
                  </div>
                  <h3 style={{ margin: 0 }}>{article.title}</h3>
                  <p style={{ margin: 0, color: '#475569' }}>
                    {formatReadableDate(article.publishedDate)} • {article.author}
                  </p>
                  <p style={{ margin: 0 }}>{article.summary}</p>
                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => openNewsArticle(article.id)}
                    >
                      <Newspaper size={17} aria-hidden="true" />
                      <span>Read More</span>
                    </button>
                    <a
                      href={buildPageUrl('public', 'news-detail', article.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-subtle"
                    >
                      <ExternalLink size={17} aria-hidden="true" />
                      <span>New Tab</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* 8. CLOSING CALL / APPOINTMENT CTA */}
        <section className="section-offwhite row-between">
          <div>
            <h2 style={{ margin: 0 }}>Need Assistance?</h2>
            <p style={{ margin: 0, color: '#475569' }}>
              Call {SITE_CONTENT.phoneDisplay} or request an appointment online.
            </p>
          </div>
          <div className="row-wrap">
            <a href={`tel:${SITE_CONTENT.emergencyNumber}`} className="btn btn-secondary">
              <PhoneCall size={17} aria-hidden="true" />
              <span>Emergency ({SITE_CONTENT.emergencyNumber})</span>
            </a>
            <a href={buildPageUrl('public', 'request-appointment')} className="btn btn-primary">
              <CalendarCheck size={17} aria-hidden="true" />
              <span>Request Appointment</span>
            </a>
          </div>
        </section>
      </div>
    </PreviewStateGate>
  );
}
