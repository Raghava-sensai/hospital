import { AlertCircle, CalendarCheck, CheckCircle2, Leaf, Stethoscope } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { PreviewStateGate } from '../../components/ui';

export function AyurvedaPage() {
  const { state, buildPageUrl, openDoctorProfile, uiPreview, setUiPreview } = useHospital();
  const practitioner = state.doctors.find((d) => d.departmentId === 'dept-ayu');

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="Ayurveda information unavailable"
    >
      <div className="stack-lg">
        {/* Introduction */}
        <section className="section-offwhite stack-md">
          <div className="row-wrap">
            <Leaf size={24} color="#15803D" aria-hidden="true" />
            <span style={{ color: '#15803D', fontWeight: 700 }}>TRADITIONAL &amp; SUPPORTIVE CARE</span>
          </div>
          <h1 style={{ margin: 0 }}>Ayurveda</h1>
          <p style={{ margin: 0, maxWidth: '760px', color: '#4B5563' }}>
            Our Ayurveda department provides individualized physician consultations focused on
            digestive health, daily routines, joint comfort, and long-term preventive wellness,
            coordinated safely with modern diagnostics when required.
          </p>
          <div>
            <a
              href={buildPageUrl('public', 'request-appointment')}
              className="btn btn-primary btn-full-mobile"
            >
              <CalendarCheck size={18} aria-hidden="true" />
              <span>Request Ayurveda Consultation</span>
            </a>
          </div>
        </section>

        {/* Services & Consultation Process */}
        <section className="grid-cards">
          <article className="card stack-sm">
            <h2>Services Provided</h2>
            {[
              'Individualized Prakriti (constitution) and lifestyle assessment',
              'Diet and daily-routine guidance for digestive and metabolic balance',
              'Supportive care plans for mild joint stiffness and stress recovery',
              'Coordinated review of ongoing conventional medicines to avoid interactions',
            ].map((item) => (
              <div key={item} className="row-wrap">
                <CheckCircle2 size={18} color="#15803D" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </article>

          <article className="card stack-sm">
            <h2>Practitioner Details</h2>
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
                    <span>View Physician Profile</span>
                  </button>
                </div>
              </>
            ) : (
              <p style={{ margin: 0 }}>Qualified Ayurveda physician available Mon–Sat.</p>
            )}
          </article>
        </section>

        {/* Limitations & Emergency Guidance */}
        <section className="card stack-sm" style={{ borderColor: '#B91C1C' }}>
          <div className="row-wrap">
            <AlertCircle size={20} color="#B91C1C" aria-hidden="true" />
            <h2 style={{ margin: 0, color: '#B91C1C' }}>
              Patient Guidance &amp; When Emergency Medical Care Is Needed
            </h2>
          </div>
          <p style={{ margin: 0 }}>
            Ayurvedic consultations support wellness and chronic symptom management, but{' '}
            <strong>acute emergencies</strong> (such as chest pain, sudden shortness of breath, high
            persistent fever, severe trauma, or neurological symptoms) require immediate{' '}
            <strong>conventional emergency care</strong>. Call <strong>108</strong> or visit our 24×7
            Emergency Desk right away.
          </p>
          <p style={{ margin: 0, color: '#4B5563' }}>
            Please bring a complete list of any prescribed medications or supplements you take so
            your physician can advise safely.
          </p>
        </section>

        {/* FAQs */}
        <section className="card stack-sm">
          <h2>Ayurveda FAQs</h2>
          <p style={{ margin: 0 }}>
            <strong>Should I stop my regular medicines before visiting?</strong> No. Never stop
            prescribed medicines without consulting your treating doctor.
          </p>
          <p style={{ margin: 0 }}>
            <strong>How long is a first consultation?</strong> Typically 20–30 minutes including
            history, diet review, and guidance notes.
          </p>
        </section>
      </div>
    </PreviewStateGate>
  );
}
