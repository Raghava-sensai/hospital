import { ArrowRight, CalendarCheck, HeartPulse, Leaf, Sparkles } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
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
            <p style={{ margin: 0, color: '#4B5563' }}>
              Explore our integrative therapies and outpatient medical departments before booking.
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

        {/* Highlighted Integrative Treatments (Acupuncture & Ayurveda) */}
        <section className="stack-md">
          <h2 style={{ margin: 0 }}>Featured Integrative Therapies</h2>
          <div className="grid-cards">
            <article className="card stack-md" style={{ borderColor: '#1D4ED8' }}>
              <div className="row-wrap">
                <Sparkles size={22} color="#1D4ED8" aria-hidden="true" />
                <h3 style={{ margin: 0, color: '#1D4ED8' }}>Acupuncture</h3>
              </div>
              <p style={{ margin: 0 }}>
                Sterile single-use needle therapy delivered by trained clinicians to support pain
                comfort, mobility, tension headaches, and recovery alongside standard medical care.
              </p>
              <div className="row-wrap">
                <a href={buildPageUrl('public', 'acupuncture')} className="btn btn-secondary">
                  <span>Learn More about Acupuncture</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
            </article>

            <article className="card stack-md" style={{ borderColor: '#15803D' }}>
              <div className="row-wrap">
                <Leaf size={22} color="#15803D" aria-hidden="true" />
                <h3 style={{ margin: 0, color: '#15803D' }}>Ayurveda</h3>
              </div>
              <p style={{ margin: 0 }}>
                Individualized Ayurvedic physician consultations focusing on diet, daily routine,
                digestive balance, and supportive therapies tailored to your constitution.
              </p>
              <div className="row-wrap">
                <a href={buildPageUrl('public', 'ayurveda')} className="btn btn-secondary">
                  <span>Learn More about Ayurveda</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* All Hospital Departments */}
        <section className="stack-md">
          <div className="row-wrap">
            <HeartPulse size={22} color="#1D4ED8" aria-hidden="true" />
            <h2 style={{ margin: 0 }}>All Outpatient Departments ({state.departments.length})</h2>
          </div>

          <div className="grid-cards grid-cards-3">
            {state.departments.map((dept) => {
              const docs = state.doctors.filter((d) => d.departmentId === dept.id);
              const dedicatedUrl =
                dept.id === 'dept-acu'
                  ? buildPageUrl('public', 'acupuncture')
                  : dept.id === 'dept-ayu'
                    ? buildPageUrl('public', 'ayurveda')
                    : buildPageUrl('public', 'doctors');

              return (
                <article key={dept.id} className="card stack-sm">
                  <h3 style={{ color: '#1D4ED8', margin: 0 }}>{dept.name}</h3>
                  <p style={{ margin: 0 }}>{dept.description}</p>
                  <p style={{ margin: 0, color: '#4B5563' }}>
                    <strong>Timings:</strong> {dept.timings}
                  </p>
                  <p style={{ margin: 0, color: '#4B5563' }}>
                    <strong>Location:</strong> {dept.floor} • {docs.length}{' '}
                    {docs.length === 1 ? 'doctor' : 'doctors'}
                  </p>
                  <div>
                    <a href={dedicatedUrl} className="btn btn-subtle">
                      View Details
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
