import { AlertCircle, CalendarCheck, CheckCircle2, Sparkles, Stethoscope } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { SITE_CONTENT } from '../../config/siteContent';
import { PreviewStateGate } from '../../components/ui';

export function AcupuncturePage() {
  const { state, buildPageUrl, openDoctorProfile, uiPreview, setUiPreview } = useHospital();
  const practitioner = state.doctors.find((d) => d.departmentId === 'dept-acu');

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="Acupuncture information unavailable"
    >
      <div className="stack-lg">
        <section className="section-offwhite stack-md">
          <div className="row-wrap">
            <Sparkles size={22} color="#059669" aria-hidden="true" />
            <span className="hero-eyebrow">TREATMENT</span>
          </div>
          <h1 style={{ margin: 0 }}>{SITE_CONTENT.acupuncture.title}</h1>
          <p style={{ margin: 0, maxWidth: '760px', color: '#475569' }}>
            {SITE_CONTENT.acupuncture.subtitle}
          </p>
          <div>
            <a
              href={buildPageUrl('public', 'request-appointment')}
              className="btn btn-primary btn-full-mobile"
            >
              <CalendarCheck size={18} aria-hidden="true" />
              <span>Request Acupuncture Appointment</span>
            </a>
          </div>
        </section>

        <section className="grid-cards">
          <article className="card stack-sm">
            <h2>Consultation Process</h2>
            <ol style={{ margin: 0, paddingLeft: '1.25rem' }}>
              {SITE_CONTENT.acupuncture.process.map((step) => (
                <li key={step} style={{ marginBottom: '0.5rem' }}>
                  {step}
                </li>
              ))}
            </ol>
          </article>

          <article className="card stack-sm">
            <h2>Practitioner</h2>
            {practitioner ? (
              <>
                <p style={{ margin: 0 }}>
                  <strong>{practitioner.name}</strong> ({practitioner.qualification})
                </p>
                <p style={{ margin: 0, color: '#475569' }}>
                  {practitioner.room} • {practitioner.availableDays.join(', ')}
                </p>
                <p style={{ margin: 0 }}>{practitioner.bio}</p>
                <div>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => openDoctorProfile(practitioner.id)}
                  >
                    <Stethoscope size={18} aria-hidden="true" />
                    <span>View Profile</span>
                  </button>
                </div>
              </>
            ) : (
              <p style={{ margin: 0 }}>Add practitioner details in Admin Setup.</p>
            )}
          </article>
        </section>

        <section className="grid-cards">
          <article className="card stack-sm">
            <h2>Services</h2>
            {SITE_CONTENT.acupuncture.services.map((item) => (
              <div key={item} className="row-wrap">
                <CheckCircle2 size={18} color="#059669" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </article>

          <article className="surface-band stack-sm">
            <div className="row-wrap">
              <AlertCircle size={20} color="#0F172A" aria-hidden="true" />
              <h2 style={{ margin: 0 }}>Safety &amp; Suitability</h2>
            </div>
            <p style={{ margin: 0, color: '#475569' }}>{SITE_CONTENT.acupuncture.safetyNote}</p>
          </article>
        </section>
      </div>
    </PreviewStateGate>
  );
}
