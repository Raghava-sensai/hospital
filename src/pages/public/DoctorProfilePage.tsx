import { Award, CalendarCheck, Clock, MapPin, Stethoscope } from 'lucide-react';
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
        <div className="section-offwhite row-between">
          <div>
            <span className="hero-eyebrow">DOCTOR PROFILE</span>
            <h1 style={{ margin: 0 }}>{doctor.name}</h1>
          </div>
          <div className="row-wrap">
            <label htmlFor="profile-doc-switch" className="form-label">
              Practitioner:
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

        <section className="grid-cards">
          <div className="card stack-md">
            <div className="row-wrap" style={{ alignItems: 'center' }}>
              <div
                aria-hidden="true"
                style={{
                  width: '76px',
                  height: '76px',
                  background: 'linear-gradient(120deg, #059669, #1D4ED8)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {initials}
              </div>
              <div>
                <h2 style={{ margin: 0 }}>{doctor.name}</h2>
                <p style={{ margin: '0.25rem 0', color: '#059669', fontWeight: 700 }}>
                  {department?.name || 'Department'}
                </p>
                <p style={{ margin: 0, color: '#475569' }}>{doctor.qualification}</p>
              </div>
            </div>

            <div className="surface-band stack-sm">
              <p style={{ margin: 0 }}>
                <Award size={17} color="#059669" aria-hidden="true" />{' '}
                <strong>Experience:</strong> {doctor.experienceYears} years
              </p>
              <p style={{ margin: 0 }}>
                <MapPin size={17} color="#059669" aria-hidden="true" />{' '}
                <strong>Room:</strong> {doctor.room} ({department?.floor || 'OPD'})
              </p>
              <p style={{ margin: 0 }}>
                <Clock size={17} color="#059669" aria-hidden="true" />{' '}
                <strong>Available:</strong> {doctor.availableDays.join(', ')}
              </p>
            </div>

            <p style={{ margin: 0, color: '#475569' }}>{doctor.bio}</p>
          </div>

          <div className="card stack-md">
            <h2 style={{ margin: 0 }}>Schedule a Consultation</h2>
            <p style={{ margin: 0, color: '#475569' }}>
              Select an exact consultation slot or submit a quick appointment request.
            </p>

            <div className="row-wrap">
              <button
                type="button"
                className="btn btn-primary btn-full-mobile"
                onClick={() => {
                  setSelectedDoctorFilter(doctor.id);
                  navigate('patient', state.currentPatient ? 'book' : 'signin');
                }}
              >
                <CalendarCheck size={18} aria-hidden="true" />
                <span>Book Slot</span>
              </button>

              <a
                href={buildPageUrl('public', 'request-appointment')}
                className="btn btn-secondary"
              >
                <Stethoscope size={18} aria-hidden="true" />
                <span>Request Appointment</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </PreviewStateGate>
  );
}
