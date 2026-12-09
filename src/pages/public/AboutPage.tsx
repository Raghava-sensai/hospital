import { Building2, CalendarCheck, CheckCircle2, HeartHandshake, ShieldCheck, Stethoscope } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { PreviewStateGate } from '../../components/ui';

export function AboutPage() {
  const { state, buildPageUrl, uiPreview, setUiPreview } = useHospital();

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="About information unavailable"
    >
      <div className="stack-lg">
        {/* Opening Banner */}
        <section className="section-offwhite stack-md">
          <div className="stack-sm">
            <span style={{ color: '#1D4ED8', fontWeight: 700 }}>ABOUT AROGYA CARE HOSPITAL</span>
            <h1>Patient-first healthcare combining modern medicine and integrative care</h1>
            <p style={{ maxWidth: '720px', color: '#4B5563', margin: 0 }}>
              Arogya Care Hospital provides transparent outpatient consultations, diagnostic
              support, and integrative therapies including Acupuncture and Ayurveda under one roof.
            </p>
          </div>
        </section>

        {/* Hospital Story & Vision / Mission */}
        <section className="grid-cards">
          <article className="card stack-sm">
            <h2 style={{ color: '#1D4ED8' }}>Our Story</h2>
            <p style={{ margin: 0 }}>
              Founded to make neighborhood specialist and integrative care approachable, our
              hospital organizes outpatient departments around predictable timings, clear queue
              tokens, and respectful doctor-patient conversations.
            </p>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Every visit begins with verified practitioner consultation and continues with
              consent-based digital prescriptions so patients stay in control of their health
              records.
            </p>
          </article>

          <article className="card stack-sm">
            <h2 style={{ color: '#1D4ED8' }}>Vision &amp; Mission</h2>
            <p style={{ margin: 0 }}>
              <strong>Vision:</strong> Accessible, unhurried clinical care that treats every
              patient with dignity, clarity, and safety.
            </p>
            <p style={{ margin: 0 }}>
              <strong>Mission:</strong> Deliver evidence-informed outpatient medicine alongside
              qualified Acupuncture and Ayurveda care, backed by transparent appointment scheduling
              and privacy safeguards.
            </p>
          </article>
        </section>

        {/* Care Philosophy */}
        <section className="card stack-md">
          <div className="row-wrap">
            <HeartHandshake size={22} color="#1D4ED8" aria-hidden="true" />
            <h2 style={{ margin: 0 }}>Our Care Philosophy</h2>
          </div>
          <div className="grid-cards">
            <div className="section-offwhite stack-sm">
              <h3>Clear Communication</h3>
              <p style={{ margin: 0, color: '#4B5563' }}>
                Plain-language explanations of diagnosis, realistic expectations, and next steps
                without medical jargon.
              </p>
            </div>
            <div className="section-offwhite stack-sm">
              <h3>Consent Before Sharing</h3>
              <p style={{ margin: 0, color: '#4B5563' }}>
                Digital prescriptions stay with the patient first and are only shared with our
                medical store after explicit consent.
              </p>
            </div>
          </div>
        </section>

        {/* Facilities */}
        <section className="stack-md">
          <div className="row-wrap">
            <Building2 size={22} color="#1D4ED8" aria-hidden="true" />
            <h2 style={{ margin: 0 }}>Hospital Facilities</h2>
          </div>
          <div className="grid-cards">
            {[
              'Outpatient Consultation Wings (General Medicine, Cardiology, Pediatrics, Orthopedics, Dermatology)',
              'Dedicated Integrative Wing for Acupuncture & Ayurveda consultations',
              'Central Diagnostics & ECG Screening Desk',
              'In-house Medical Store with consent-gated digital fulfillment',
              '24×7 Emergency & Ambulance Desk (Helpline 108)',
              'Wheelchair-accessible ground entry and patient parking',
            ].map((facility) => (
              <div key={facility} className="card row-wrap">
                <CheckCircle2 size={20} color="#15803D" aria-hidden="true" />
                <span>{facility}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Team Overview */}
        <section className="section-offwhite stack-md">
          <div className="row-between">
            <div>
              <h2 style={{ margin: 0 }}>Our Clinical &amp; Integrative Team</h2>
              <p style={{ margin: 0, color: '#4B5563' }}>
                {state.doctors.length} qualified practitioners across {state.departments.length}{' '}
                departments.
              </p>
            </div>
            <a href={buildPageUrl('public', 'doctors')} className="btn btn-secondary">
              <Stethoscope size={18} aria-hidden="true" />
              <span>Browse All Doctors</span>
            </a>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="card row-between">
          <div>
            <h2 style={{ margin: 0 }}>Ready to visit Arogya Care Hospital?</h2>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Request an appointment online or speak directly with our reception desk.
            </p>
          </div>
          <div className="row-wrap">
            <a
              href={buildPageUrl('public', 'request-appointment')}
              className="btn btn-primary btn-full-mobile"
            >
              <CalendarCheck size={18} aria-hidden="true" />
              <span>Book Appointment</span>
            </a>
            <a href={buildPageUrl('public', 'contact')} className="btn btn-subtle">
              <ShieldCheck size={18} aria-hidden="true" />
              <span>Contact Us</span>
            </a>
          </div>
        </section>
      </div>
    </PreviewStateGate>
  );
}
