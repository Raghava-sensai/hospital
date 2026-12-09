import { Building2, CalendarCheck, CheckCircle2, HeartHandshake, Stethoscope } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { SITE_CONTENT } from '../../config/siteContent';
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
        <section className="section-offwhite stack-md">
          <div className="stack-sm">
            <span className="hero-eyebrow">ABOUT {SITE_CONTENT.hospitalName}</span>
            <h1>{SITE_CONTENT.about.heading}</h1>
            <p style={{ maxWidth: '720px', color: '#475569', margin: 0 }}>
              {SITE_CONTENT.about.lead}
            </p>
          </div>
        </section>

        <section className="grid-cards">
          <article className="card stack-sm">
            <h2>Our Story</h2>
            <p style={{ margin: 0, color: '#475569' }}>{SITE_CONTENT.about.story}</p>
          </article>

          <article className="card stack-sm">
            <h2>Vision &amp; Mission</h2>
            <p style={{ margin: 0 }}>
              <strong>Vision:</strong> {SITE_CONTENT.about.vision}
            </p>
            <p style={{ margin: 0 }}>
              <strong>Mission:</strong> {SITE_CONTENT.about.mission}
            </p>
          </article>
        </section>

        <section className="stack-md">
          <div className="row-wrap">
            <Building2 size={20} color="#059669" aria-hidden="true" />
            <h2 style={{ margin: 0 }}>Facilities</h2>
          </div>
          <div className="grid-cards">
            {SITE_CONTENT.about.facilities.map((facility) => (
              <div key={facility} className="card row-wrap">
                <CheckCircle2 size={18} color="#059669" aria-hidden="true" />
                <span>{facility}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="surface-band row-between">
          <div className="row-wrap">
            <HeartHandshake size={20} color="#1D4ED8" aria-hidden="true" />
            <div>
              <h2 style={{ margin: 0 }}>Practitioners &amp; Departments</h2>
              <p style={{ margin: 0, color: '#475569' }}>
                {state.doctors.length} practitioners across {state.departments.length} departments.
              </p>
            </div>
          </div>
          <div className="row-wrap">
            <a href={buildPageUrl('public', 'doctors')} className="btn btn-secondary">
              <Stethoscope size={18} aria-hidden="true" />
              <span>Browse Doctors</span>
            </a>
            <a
              href={buildPageUrl('public', 'request-appointment')}
              className="btn btn-primary btn-full-mobile"
            >
              <CalendarCheck size={18} aria-hidden="true" />
              <span>Book Appointment</span>
            </a>
          </div>
        </section>
      </div>
    </PreviewStateGate>
  );
}
