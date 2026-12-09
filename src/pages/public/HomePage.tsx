import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  HeartHandshake,
  Leaf,
  Newspaper,
  PhoneCall,
  PlusCircle,
  Quote,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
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

  // Quick Appointment Request form state
  const [reqName, setReqName] = useState('');
  const [reqPhone, setReqPhone] = useState('');
  const [reqTreatment, setReqTreatment] = useState('Acupuncture');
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
      `Request sent for ${reqName.trim()} (${reqTreatment} on ${formatReadableDate(reqDate)}). Our hospital desk will contact you to confirm availability.`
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
              <span className="hero-eyebrow">AROGYA CARE MULTISPECIALTY &amp; INTEGRATIVE HOSPITAL</span>
              <h1 style={{ margin: 0 }}>Your Health, Our Priority</h1>
              <p style={{ margin: 0, color: '#4B5563', maxWidth: '580px' }}>
                Clear outpatient consultations, qualified doctors across modern medicine,
                Acupuncture, and Ayurveda, and consent-first digital prescriptions.
              </p>
              <div className="row-wrap">
                <a
                  href={buildPageUrl('public', 'request-appointment')}
                  className="btn btn-primary btn-full-mobile"
                >
                  <CalendarCheck size={20} aria-hidden="true" />
                  <span>Book Appointment</span>
                </a>
                <a
                  href={buildPageUrl('public', 'treatments')}
                  className="btn btn-secondary btn-full-mobile"
                >
                  <Stethoscope size={20} aria-hidden="true" />
                  <span>Explore Treatments</span>
                </a>
              </div>
            </div>

            {/* Original Clean Clinic / Doctor SVG Illustration */}
            <div aria-hidden="true">
              <svg
                viewBox="0 0 420 260"
                width="100%"
                style={{
                  borderRadius: '10px',
                  border: '1px solid #D1D5DB',
                  backgroundColor: '#FFFFFF',
                  display: 'block',
                }}
              >
                <rect width="420" height="260" fill="#EFF6FF" />
                <rect x="24" y="24" width="372" height="212" rx="12" fill="#FFFFFF" stroke="#D1D5DB" />
                <circle cx="115" cy="108" r="38" fill="#1D4ED8" />
                <circle cx="115" cy="96" r="14" fill="#FFFFFF" />
                <path
                  d="M88 136 C88 118 142 118 142 136"
                  fill="#FFFFFF"
                />
                <rect x="175" y="62" width="185" height="20" rx="6" fill="#1D4ED8" />
                <rect x="175" y="94" width="145" height="12" rx="4" fill="#D1D5DB" />
                <rect x="175" y="114" width="165" height="12" rx="4" fill="#E5E7EB" />
                <rect x="175" y="142" width="110" height="28" rx="6" fill="#15803D" />
                <text x="190" y="160" fill="#FFFFFF" fontSize="12" fontWeight="700">
                  OPD Open Today
                </text>
                <rect x="44" y="186" width="332" height="32" rx="6" fill="#F7F9FC" stroke="#E5E7EB" />
                <text x="58" y="206" fill="#1F2937" fontSize="12" fontWeight="600">
                  General Medicine • Cardiology • Acupuncture • Ayurveda
                </text>
              </svg>
            </div>
          </div>
        </section>

        {/* 2. QUICK APPOINTMENT REQUEST */}
        <section className="card stack-md" style={{ borderColor: '#1D4ED8' }}>
          <div className="row-between">
            <div>
              <h2 style={{ margin: 0 }}>Quick Appointment Request</h2>
              <p style={{ margin: 0, color: '#4B5563' }}>
                This submits a request to our reception desk — not a confirmed slot until staff
                confirms availability.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-subtle"
              onClick={() => navigate('patient', state.currentPatient ? 'book' : 'signin')}
            >
              Or Pick Exact OPD Slot &amp; Token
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
                placeholder="Your name"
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
                Treatment / Dept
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
                Request an Appointment
              </button>
            </div>
          </form>
        </section>

        {/* 3. ABOUT THE HOSPITAL */}
        <section className="section-offwhite grid-cards">
          <div className="stack-sm">
            <h2 style={{ margin: 0 }}>About Arogya Care Hospital</h2>
            <p style={{ margin: 0 }}>
              We combine structured outpatient specialist departments with dedicated Acupuncture and
              Ayurveda clinics so patients receive attentive, well-coordinated care.
            </p>
            <p style={{ margin: 0, color: '#4B5563' }}>
              <strong>OPD Hours:</strong> Mon–Sat, 8:30 AM – 6:30 PM •{' '}
              <strong>Emergency:</strong> 24×7 (108)
            </p>
            <div>
              <a href={buildPageUrl('public', 'about')} className="btn btn-secondary">
                Read About Us
              </a>
            </div>
          </div>

          <div className="card stack-sm" style={{ borderColor: '#B91C1C' }}>
            <div className="row-wrap">
              <PhoneCall size={22} color="#B91C1C" aria-hidden="true" />
              <h3 style={{ margin: 0, color: '#B91C1C' }}>24×7 Emergency &amp; Ambulance</h3>
            </div>
            <p style={{ margin: 0 }}>
              <strong>Emergency Helpline:</strong> 108 or +91 80 4100 0108
            </p>
            <p style={{ margin: 0, color: '#4B5563' }}>
              42 Health Park Road, Indiranagar, Bengaluru 560038
            </p>
            <div>
              <a href={buildPageUrl('public', 'contact')} className="btn btn-subtle">
                Directions &amp; Contact
              </a>
            </div>
          </div>
        </section>

        {/* 4. TREATMENT CARDS (ACUPUNCTURE & AYURVEDA) */}
        <section className="stack-md">
          <div className="row-between">
            <h2 style={{ margin: 0 }}>Featured Treatments</h2>
            <a href={buildPageUrl('public', 'treatments')} className="btn btn-subtle">
              Explore All Treatments
            </a>
          </div>

          <div className="grid-cards">
            <article className="card stack-md">
              <div className="row-wrap">
                <Sparkles size={22} color="#1D4ED8" aria-hidden="true" />
                <h3 style={{ margin: 0, color: '#1D4ED8' }}>Acupuncture</h3>
              </div>
              <p style={{ margin: 0 }}>
                Gentle, sterile single-use needle consultations supporting neck/back comfort,
                mobility, and tension relief alongside medical supervision.
              </p>
              <div>
                <a href={buildPageUrl('public', 'acupuncture')} className="btn btn-secondary">
                  <span>Learn More</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
            </article>

            <article className="card stack-md">
              <div className="row-wrap">
                <Leaf size={22} color="#15803D" aria-hidden="true" />
                <h3 style={{ margin: 0, color: '#15803D' }}>Ayurveda</h3>
              </div>
              <p style={{ margin: 0 }}>
                Physician-led Ayurvedic evaluations offering personalized diet, routine, and
                supportive care plans coordinated with your existing medicines.
              </p>
              <div>
                <a href={buildPageUrl('public', 'ayurveda')} className="btn btn-secondary">
                  <span>Learn More</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* 5. MEET OUR DOCTOR */}
        {featuredDoctor && (
          <section className="card stack-md">
            <div className="row-between">
              <h2 style={{ margin: 0 }}>Meet Our Doctor</h2>
              <a href={buildPageUrl('public', 'doctors')} className="btn btn-subtle">
                See All {state.doctors.length} Doctors
              </a>
            </div>

            <div className="grid-cards">
              <div className="stack-sm">
                <h3 style={{ margin: 0, color: '#1D4ED8' }}>{featuredDoctor.name}</h3>
                <p style={{ margin: 0, fontWeight: 600 }}>
                  {featuredDept?.name} • {featuredDoctor.qualification}
                </p>
                <p style={{ margin: 0, color: '#4B5563' }}>
                  {featuredDoctor.experienceYears} years experience • Room {featuredDoctor.room} •
                  Available {featuredDoctor.availableDays.join(', ')}
                </p>
                <p style={{ margin: 0 }}>{featuredDoctor.bio}</p>
              </div>

              <div className="row-wrap" style={{ alignItems: 'center' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => openDoctorProfile(featuredDoctor.id)}
                >
                  <Stethoscope size={18} aria-hidden="true" />
                  <span>View Profile</span>
                </button>
                <button
                  type="button"
                  className="btn btn-subtle"
                  onClick={() => {
                    setSelectedDoctorFilter(featuredDoctor.id);
                    navigate('patient', state.currentPatient ? 'book' : 'signin');
                  }}
                >
                  <CalendarCheck size={18} aria-hidden="true" />
                  <span>Book Consultation</span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* 6. WHY CHOOSE US */}
        <section className="section-offwhite stack-md">
          <div className="row-wrap">
            <HeartHandshake size={22} color="#1D4ED8" aria-hidden="true" />
            <h2 style={{ margin: 0 }}>Why Choose Us</h2>
          </div>
          <div className="grid-cards">
            {[
              {
                title: 'Qualified Practitioners',
                text: 'Consultations with verified specialists in Internal Medicine, Cardiology, Pediatrics, Orthopedics, Dermatology, Acupuncture, and Ayurveda.',
              },
              {
                title: 'Predictable Queue Tokens',
                text: 'Slot booking blocks your chosen time and issues a clear queue token immediately.',
              },
              {
                title: 'Consent-First Prescriptions',
                text: 'Your prescription reaches the hospital medical store only after you tap Consent.',
              },
              {
                title: 'Clear Emergency Guidance',
                text: '24×7 helpline (108) and transparent outpatient timings on every screen.',
              },
            ].map((item) => (
              <div key={item.title} className="card stack-sm">
                <div className="row-wrap">
                  <CheckCircle2 size={18} color="#15803D" aria-hidden="true" />
                  <h3 style={{ margin: 0 }}>{item.title}</h3>
                </div>
                <p style={{ margin: 0, color: '#4B5563' }}>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. SAMPLE PATIENT FEEDBACK (Prototype Placeholder with Consent Notice) */}
        <section className="stack-md">
          <div>
            <h2 style={{ margin: 0 }}>Patient Feedback (Prototype Samples)</h2>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Placeholder examples illustrating how consented patient feedback appears on the live
              site.
            </p>
          </div>
          <div className="grid-cards">
            {[
              {
                quote:
                  '“Booking my morning token took less than a minute and the doctor explained every step clearly.”',
                author: 'Sample Patient — General Medicine OPD',
              },
              {
                quote:
                  '“I liked being asked for consent before my prescription was sent to the pharmacy.”',
                author: 'Sample Patient — Integrative Care Wing',
              },
            ].map((fb) => (
              <blockquote key={fb.author} className="card stack-sm" style={{ margin: 0 }}>
                <Quote size={18} color="#1D4ED8" aria-hidden="true" />
                <p style={{ margin: 0 }}>{fb.quote}</p>
                <footer style={{ color: '#4B5563', fontWeight: 600 }}>{fb.author}</footer>
              </blockquote>
            ))}
          </div>
        </section>

        {/* 8. LATEST HOSPITAL NEWS & UPLOAD */}
        <section className="stack-md">
          <div className="row-between">
            <h2 style={{ margin: 0 }}>Latest Hospital News ({state.news.length})</h2>
            <div className="row-wrap">
              <a href={buildPageUrl('public', 'news-upload')} className="btn btn-subtle">
                <PlusCircle size={18} aria-hidden="true" />
                <span>Upload News</span>
              </a>
              <a href={buildPageUrl('public', 'news')} className="btn btn-subtle">
                View All News
              </a>
            </div>
          </div>

          <div className="grid-cards">
            {state.news.slice(0, 2).map((article) => (
              <article key={article.id} className="card stack-sm">
                <div className="row-between">
                  <span style={{ color: '#1D4ED8', fontWeight: 700 }}>{article.category}</span>
                  <StatusBadge status={article.status} />
                </div>
                <h3 style={{ margin: 0 }}>{article.title}</h3>
                <p style={{ margin: 0, color: '#4B5563' }}>
                  {formatReadableDate(article.publishedDate)} • {article.author}
                </p>
                <p style={{ margin: 0 }}>{article.summary}</p>
                <div className="row-wrap">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => openNewsArticle(article.id)}
                  >
                    <Newspaper size={18} aria-hidden="true" />
                    <span>Open News Page</span>
                  </button>
                  <a
                    href={buildPageUrl('public', 'news-detail', article.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-subtle"
                  >
                    <ExternalLink size={18} aria-hidden="true" />
                    <span>New Tab</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 9. FINAL APPOINTMENT CTA & PROTOTYPE JOURNEY */}
        <section className="section-offwhite stack-md">
          <div className="row-between">
            <div>
              <h2 style={{ margin: 0 }}>Need an Appointment or Have a Question?</h2>
              <p style={{ margin: 0, color: '#4B5563' }}>
                Call +91 80 4100 0200 or request an appointment online in seconds.
              </p>
            </div>
            <div className="row-wrap">
              <a href="tel:108" className="btn btn-danger">
                <PhoneCall size={18} aria-hidden="true" />
                <span>Call Emergency (108)</span>
              </a>
              <a href={buildPageUrl('public', 'request-appointment')} className="btn btn-secondary">
                <CalendarCheck size={18} aria-hidden="true" />
                <span>Appointments Page</span>
              </a>
            </div>
          </div>

          <div className="card stack-sm">
            <div className="row-wrap">
              <ShieldCheck size={20} color="#1D4ED8" aria-hidden="true" />
              <strong>Clickable Prototype Role Journey (Patient → Doctor → Consent → Store)</strong>
            </div>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Switch roles in the Prototype Role Switcher above to test instant 4-step slot
              booking, Reception queue &amp; walk-ins, Doctor pretend call &amp; consultation,
              Patient prescription consent, Medical Store dispensing, and Admin setup.
            </p>
          </div>
        </section>
      </div>
    </PreviewStateGate>
  );
}
