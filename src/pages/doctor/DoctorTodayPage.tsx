import { useState } from 'react';
import { ClipboardList, History, PhoneCall, Stethoscope } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import {
  EmptyState,
  PreviewStateGate,
  StatusBadge,
} from '../../components/ui';
import { PretendCallModal } from '../../components/PretendCallModal';
import { Appointment } from '../../types';
import { formatReadableDate, getRelativeDateISO } from '../../data/seedData';

export function DoctorTodayPage() {
  const {
    state,
    setActiveDoctor,
    openConsultation,
    updateAppointmentStatus,
    uiPreview,
    setUiPreview,
  } = useHospital();

  const today = getRelativeDateISO(0);
  const [showAllDates, setShowAllDates] = useState(false);
  const [callingApt, setCallingApt] = useState<Appointment | null>(null);
  const [historyPatient, setHistoryPatient] = useState<Appointment | null>(null);

  const currentDoctor =
    state.doctors.find((d) => d.id === state.activeDoctorId) || state.doctors[0];

  const doctorAppointments = state.appointments.filter((apt) => {
    const matchDoc = currentDoctor ? apt.doctorId === currentDoctor.id : true;
    const matchDate = showAllDates ? true : apt.date === today;
    return matchDoc && matchDate && apt.status !== 'Cancelled';
  });

  const nextActiveApt =
    doctorAppointments.find(
      (a) => a.status === 'Waiting' || a.status === 'Confirmed' || a.status === 'In Consultation'
    ) || doctorAppointments[0];

  const handleStartCall = (apt: Appointment) => {
    if (apt.status === 'Waiting' || apt.status === 'Confirmed') {
      updateAppointmentStatus(apt.id, 'In Consultation');
    }
    setCallingApt(apt);
  };

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="No patients scheduled for today"
    >
      <div className="stack-lg">
        <div className="row-between">
          <div>
            <h1>Doctor&apos;s Patient List</h1>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Review today&apos;s patients, launch a pretend call, inspect history, or open a
              consultation.
            </p>
          </div>
          {nextActiveApt && (
            <button
              type="button"
              className="btn btn-primary btn-full-mobile"
              onClick={() => openConsultation(nextActiveApt.id)}
            >
              <Stethoscope size={18} aria-hidden="true" />
              <span>Open Next Consultation ({nextActiveApt.tokenNumber})</span>
            </button>
          )}
        </div>

        <section className="section-offwhite row-between">
          <div className="form-field" style={{ flex: 1, minWidth: '240px' }}>
            <label htmlFor="active-doctor-select" className="form-label">
              Viewing Schedule As
            </label>
            <select
              id="active-doctor-select"
              className="form-select"
              value={currentDoctor?.id || ''}
              onChange={(e) => setActiveDoctor(e.target.value)}
            >
              {state.doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.room})
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <span className="form-label">Date Scope</span>
            <button
              type="button"
              className="btn btn-subtle"
              onClick={() => setShowAllDates((v) => !v)}
            >
              {showAllDates ? 'Showing All Upcoming Dates' : `Showing Today (${formatReadableDate(today)})`}
            </button>
          </div>
        </section>

        {doctorAppointments.length === 0 ? (
          <EmptyState
            title="No active patients for this filter"
            description="Switch doctors, toggle All Upcoming Dates, or book an appointment as a patient first."
            actionLabel="Show All Upcoming Dates"
            onAction={() => setShowAllDates(true)}
          />
        ) : (
          <div className="stack-md">
            {doctorAppointments.map((apt) => (
              <article key={apt.id} className="card stack-sm">
                <div className="row-between">
                  <div className="row-wrap">
                    <strong style={{ fontSize: '1.25rem', color: '#1D4ED8' }}>
                      {apt.tokenNumber}
                    </strong>
                    <h2 style={{ margin: 0 }}>{apt.patientName}</h2>
                  </div>
                  <StatusBadge status={apt.status} />
                </div>

                <p style={{ margin: 0, color: '#4B5563' }}>
                  {formatReadableDate(apt.date)} at <strong>{apt.slot}</strong> • {apt.type} •{' '}
                  {apt.patientMobile}
                </p>

                {apt.reason && (
                  <p style={{ margin: 0 }}>
                    <strong>Reason:</strong> {apt.reason}
                  </p>
                )}

                <div className="row-wrap" style={{ paddingTop: '0.25rem' }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => handleStartCall(apt)}
                  >
                    <PhoneCall size={18} aria-hidden="true" />
                    <span>Pretend Call</span>
                  </button>

                  <button
                    type="button"
                    className="btn btn-subtle"
                    onClick={() => openConsultation(apt.id)}
                  >
                    <ClipboardList size={18} aria-hidden="true" />
                    <span>Open Consultation</span>
                  </button>

                  <button
                    type="button"
                    className="btn btn-subtle"
                    onClick={() => setHistoryPatient(apt)}
                  >
                    <History size={18} aria-hidden="true" />
                    <span>Patient History</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <PretendCallModal
          appointment={callingApt}
          doctor={currentDoctor}
          onClose={() => setCallingApt(null)}
          onOpenConsultation={(id) => {
            setCallingApt(null);
            openConsultation(id);
          }}
        />

        {historyPatient && (
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="history-modal-title"
          >
            <div className="modal-panel stack-md" style={{ maxWidth: '600px' }}>
              <h2 id="history-modal-title">
                Patient History — {historyPatient.patientName}
              </h2>
              <p style={{ margin: 0, color: '#4B5563' }}>
                Mobile: {historyPatient.patientMobile}
              </p>

              <div className="stack-sm">
                <h3>Past Prescriptions</h3>
                {state.prescriptions.filter(
                  (rx) =>
                    rx.patientId === historyPatient.patientId ||
                    rx.patientMobile === historyPatient.patientMobile
                ).length === 0 ? (
                  <p style={{ color: '#4B5563' }}>No previous prescriptions recorded.</p>
                ) : (
                  state.prescriptions
                    .filter(
                      (rx) =>
                        rx.patientId === historyPatient.patientId ||
                        rx.patientMobile === historyPatient.patientMobile
                    )
                    .map((rx) => (
                      <div key={rx.id} className="section-offwhite stack-sm">
                        <strong>
                          {formatReadableDate(rx.date)} — {rx.doctorName}
                        </strong>
                        <p style={{ margin: 0 }}>{rx.notes}</p>
                        <p style={{ margin: 0, color: '#4B5563' }}>
                          {rx.items.map((i) => `${i.medicine} (${i.dosage})`).join(', ')}
                        </p>
                      </div>
                    ))
                )}
              </div>

              <div className="stack-sm">
                <h3>Diagnostic Reports</h3>
                {state.reports.filter((r) => r.patientId === historyPatient.patientId).length ===
                0 ? (
                  <p style={{ color: '#4B5563' }}>No reports on file.</p>
                ) : (
                  state.reports
                    .filter((r) => r.patientId === historyPatient.patientId)
                    .map((r) => (
                      <div key={r.id} className="section-offwhite stack-sm">
                        <strong>{r.title}</strong>
                        <p style={{ margin: 0, color: '#4B5563' }}>
                          {formatReadableDate(r.date)} • {r.summary}
                        </p>
                      </div>
                    ))
                )}
              </div>

              <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setHistoryPatient(null)}
                >
                  Close History
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </PreviewStateGate>
  );
}
