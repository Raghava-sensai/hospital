import { Award, CalendarCheck, CheckCircle2, Clock, MapPin, Stethoscope } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { PreviewStateGate } from '../../components/ui';

export function DoctorProfilePage() {
  const {
    state,
    activeDoctorProfileId,
    openDoctorProfile,
    setSelectedDoctorFilter,
    navigate,
    buildPageUrl,
    uiPreview,
    setUiPreview,
  } = useHospital();

  const doctor =
    state.doctors.find((d) => d.id === activeDoctorProfileId) || state.doctors[0];
  const department = state.departments.find((dep) => dep.id === doctor?.departmentId);

  if (!doctor) {
    return null;
  }

  const initials = doctor.name
    .replace(/^Dr\.\s*/i, '')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="Doctor profile unavailable"
    >
      <div className="stack-lg">
        {/* Switcher so visitors can inspect any doctor's full profile */}
        <div className="section-offwhite row-between">
          <div>
            <span style={{ color: '#1D4ED8', fontWeight: 700 }}>OUR DOCTOR PROFILE</span>
            <h1 style={{ margin: 0 }}>{doctor.name}</h1>
          </div>
          <div className="row-wrap">
            <label htmlFor="profile-doc-switch" className="form-label">
              View Practitioner:
            </label>
            <select
              id="profile-doc-switch"
              className="form-select"
              style={{ width: '100%', maxWidth: '300px' }}
              value={doctor.id}
              onChange={(e) => openDoctorProfile(e.target.value)}
            >
              {state.doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} (
                  {state.departments.find((dep) => dep.id === d.departmentId)?.name || 'OPD'})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Main Profile + Immediate Consultation CTA */}
        <section className="grid-cards">
          <div className="card stack-md">
            <div className="row-wrap" style={{ alignItems: 'center' }}>
              <div
                aria-hidden="true"
                style={{
                  width: '84px',
                  height: '84px',
                  borderRadius: '50%',
                  backgroundColor: '#1D4ED8',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.75rem',
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {initials}
              </div>
              <div>
                <h2 style={{ margin: 0 }}>{doctor.name}</h2>
                <p style={{ margin: '0.25rem 0', color: '#1D4ED8', fontWeight: 700 }}>
                  {department?.name || 'Outpatient Department'}
                </p>
                <p style={{ margin: 0, color: '#4B5563' }}>{doctor.qualification}</p>
              </div>
            </div>

            <div className="section-offwhite stack-sm">
              <p style={{ margin: 0 }}>
                <Award size={18} color="#1D4ED8" aria-hidden="true" />{' '}
                <strong>Verified Experience (Prototype Sample):</strong> {doctor.experienceYears}{' '}
                years in clinical practice
              </p>
              <p style={{ margin: 0 }}>
                <MapPin size={18} color="#1D4ED8" aria-hidden="true" />{' '}
                <strong>Consultation Room:</strong> {doctor.room} ({department?.floor || 'OPD'})
              </p>
              <p style={{ margin: 0 }}>
                <Clock size={18} color="#1D4ED8" aria-hidden="true" />{' '}
                <strong>Available Days:</strong> {doctor.availableDays.join(', ')}
              </p>
            </div>

            <p style={{ margin: 0 }}>{doctor.bio}</p>
          </div>

          {/* Right column: Consultation CTA & Process */}
          <div className="card stack-md">
            <h2 style={{ margin: 0 }}>Book a Consultation with {doctor.name}</h2>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Choose instant OPD slot booking (with token number) or submit a quick appointment
              request for staff confirmation.
            </p>

            <div className="stack-sm">
              <h3>What Your Consultation Involves</h3>
              {[
                'Review of current symptoms, prior reports, and medical history',
                'Clear explanation of care options and realistic expectations',
                'Written care plan or consent-protected digital prescription',
              ].map((step) => (
                <div key={step} className="row-wrap">
                  <CheckCircle2 size={18} color="#15803D" aria-hidden="true" />
                  <span>{step}</span>
                </div>
              ))}
            </div>

            <div className="stack-sm">
              <button
                type="button"
                className="btn btn-primary btn-full-mobile"
                onClick={() => {
                  setSelectedDoctorFilter(doctor.id);
                  navigate('patient', state.currentPatient ? 'book' : 'signin');
                }}
              >
                <CalendarCheck size={18} aria-hidden="true" />
                <span>Book Slot with {doctor.name}</span>
              </button>

              <a
                href={buildPageUrl('public', 'request-appointment')}
                className="btn btn-secondary btn-full-mobile"
              >
                <Stethoscope size={18} aria-hidden="true" />
                <span>Send Quick Appointment Request</span>
              </a>
            </div>
          </div>
        </section>

        {/* Daily OPD Slots Preview */}
        <section className="card stack-sm">
          <h2 style={{ margin: 0 }}>Typical Consultation Slots</h2>
          <p style={{ margin: 0, color: '#4B5563' }}>
            Live availability is shown during booking. Standard slots for {doctor.name}:
          </p>
          <div className="row-wrap">
            {doctor.slots.map((slot) => (
              <span
                key={slot}
                style={{
                  backgroundColor: '#F7F9FC',
                  border: '1px solid #D1D5DB',
                  borderRadius: '8px',
                  padding: '0.375rem 0.75rem',
                  fontWeight: 600,
                }}
              >
                {slot}
              </span>
            ))}
          </div>
        </section>
      </div>
    </PreviewStateGate>
  );
}
