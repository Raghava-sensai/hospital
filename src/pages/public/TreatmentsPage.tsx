import { ArrowRight, CalendarCheck, HeartPulse, Leaf, Sparkles } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { SITE_CONTENT } from '../../config/siteContent';
import { PreviewStateGate } from '../../components/ui';

export function TreatmentsPage() {
  const { state, buildPageUrl, uiPreview, setUiPreview } = useHospital();

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="No treatments listed"
    >
      <div className="stack-lg">
        <div className="row-between">
          <div>
            <h1>Treatments &amp; Specialities</h1>
            <p style={{ margin: 0, color: '#475569' }}>
              Browse clinical departments and integrative care options.
            </p>
          </div>
          <a
            href={buildPageUrl('public', 'request-appointment')}
            className="btn btn-primary btn-full-mobile"
          >
            <CalendarCheck size={18} aria-hidden="true" />
            <span>Request Appointment</span>
          </a>
        </div>

        <section className="grid-cards">
          <article className="card stack-md">
            <div className="row-wrap">
              <Sparkles size={20} color="#059669" aria-hidden="true" />
              <h2 style={{ margin: 0 }}>{SITE_CONTENT.acupuncture.title}</h2>
            </div>
            <p style={{ margin: 0, color: '#475569' }}>{SITE_CONTENT.acupuncture.subtitle}</p>
            <div>
              <a href={buildPageUrl('public', 'acupuncture')} className="btn btn-secondary">
                <span>Learn More</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="card stack-md">
            <div className="row-wrap">
              <Leaf size={20} color="#1D4ED8" aria-hidden="true" />
              <h2 style={{ margin: 0 }}>{SITE_CONTENT.ayurveda.title}</h2>
            </div>
            <p style={{ margin: 0, color: '#475569' }}>{SITE_CONTENT.ayurveda.subtitle}</p>
            <div>
              <a href={buildPageUrl('public', 'ayurveda')} className="btn btn-secondary">
                <span>Learn More</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </article>
        </section>

        <section className="stack-md">
          <div className="row-wrap">
            <HeartPulse size={20} color="#059669" aria-hidden="true" />
            <h2 style={{ margin: 0 }}>Departments ({state.departments.length})</h2>
          </div>

          <div className="grid-cards grid-cards-3">
            {state.departments.map((dept) => {
              const dedicatedUrl =
                dept.id === 'dept-acu'
                  ? buildPageUrl('public', 'acupuncture')
                  : dept.id === 'dept-ayu'
                    ? buildPageUrl('public', 'ayurveda')
                    : buildPageUrl('public', 'doctors');

              return (
                <article key={dept.id} className="card stack-sm">
                  <h3 style={{ margin: 0 }}>{dept.name}</h3>
                  <p style={{ margin: 0, color: '#475569' }}>{dept.description}</p>
                  <p style={{ margin: 0, color: '#475569' }}>
                    {dept.timings} • {dept.floor}
                  </p>
                  <div>
                    <a href={dedicatedUrl} className="btn btn-secondary">
                      <span>View Details</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </PreviewStateGate>
  );
}
