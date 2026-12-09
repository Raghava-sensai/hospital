import { AlertCircle, CalendarCheck, CheckCircle2, Sparkles, Stethoscope } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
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
        {/* Introduction */}
        <section className="section-offwhite stack-md">
          <div className="row-wrap">
            <Sparkles size={24} color="#1D4ED8" aria-hidden="true" />
            <span style={{ color: '#1D4ED8', fontWeight: 700 }}>INTEGRATIVE THERAPY</span>
          </div>
          <h1 style={{ margin: 0 }}>Acupuncture</h1>
          <p style={{ margin: 0, maxWidth: '760px', color: '#4B5563' }}>
            Acupuncture involves placing fine, sterile, single-use needles at specific anatomical
            points after a clinical assessment. At Arogya Care Hospital, sessions are integrated
            safely alongside conventional medical care.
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

        {/* What a Consultation Involves & Practitioner */}
        <section className="grid-cards">
          <article className="card stack-sm">
            <h2>What a Consultation Involves</h2>
            <ol style={{ margin: 0, paddingLeft: '1.25rem' }}>
              <li style={{ marginBottom: '0.5rem' }}>
                Review of symptoms, current medications, and any imaging or lab reports.
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                Screening for safety precautions (such as bleeding disorders or pacemakers).
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                Gentle 20–30 minute session in a quiet room using sterile, single-use needles.
              </li>
              <li>Clear follow-up plan without pressure or exaggerated outcome promises.</li>
            </ol>
          </article>

          <article className="card stack-sm">
            <h2>Practitioner &amp; Approach</h2>
            {practitioner ? (
              <>
                <p style={{ margin: 0 }}>
                  <strong>{practitioner.name}</strong> ({practitioner.qualification})
                </p>
                <p style={{ margin: 0, color: '#4B5563' }}>
                  {practitioner.experienceYears} years experience • {practitioner.room} •{' '}
                  {practitioner.availableDays.join(', ')}
                </p>
                <p style={{ margin: 0 }}>{practitioner.bio}</p>
                <div>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => openDoctorProfile(practitioner.id)}
                  >
                    <Stethoscope size={18} aria-hidden="true" />
                    <span>View Practitioner Profile</span>
                  </button>
                </div>
              </>
            ) : (
              <p style={{ margin: 0 }}>Qualified acupuncture clinician available Mon–Sat.</p>
            )}
          </article>
        </section>

        {/* Areas Addressed & Safety */}
        <section className="grid-cards">
          <article className="card stack-sm">
            <h2>Services Offered</h2>
            {[
              'Supportive care for neck, shoulder, and lower-back muscle discomfort',
              'Tension-type headache and joint stiffness management plans',
              'Relaxation & sleep-hygiene support alongside physician guidance',
              'Post-injury musculoskeletal comfort coordinated with Orthopedics',
            ].map((item) => (
              <div key={item} className="row-wrap">
                <CheckCircle2 size={18} color="#15803D" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </article>

          <article className="card stack-sm" style={{ borderColor: '#FACC15' }}>
            <div className="row-wrap">
              <AlertCircle size={20} color="#1F2937" aria-hidden="true" />
              <h2 style={{ margin: 0 }}>Safety &amp; Suitability</h2>
            </div>
            <p style={{ margin: 0 }}>
              Acupuncture is a supportive therapy and is not a substitute for emergency care or
              urgent medical treatment. Individual response varies by person and condition.
            </p>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Always inform your practitioner if you take blood thinners, are pregnant, or have an
              implanted electronic medical device.
            </p>
          </article>
        </section>

        {/* FAQs */}
        <section className="card stack-sm">
          <h2>Acupuncture FAQs</h2>
          <p style={{ margin: 0 }}>
            <strong>Does acupuncture hurt?</strong> Most people feel only a brief, mild pinch or
            warm sensation when needles are placed.
          </p>
          <p style={{ margin: 0 }}>
            <strong>Are needles reused?</strong> Never. Only sealed, sterile, single-use disposable
            needles are used.
          </p>
        </section>
      </div>
    </PreviewStateGate>
  );
}
