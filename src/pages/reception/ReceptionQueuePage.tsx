import React, { useState } from 'react';
import { UserPlus } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import {
  ConfirmationDialog,
  DateStrip,
  PreviewStateGate,
  QueueTable,
  SlotGrid,
  StatusBadge,
  SuccessBanner,
} from '../../components/ui';
import { Appointment } from '../../types';
import { formatReadableDate, getDayShortName, getRelativeDateISO } from '../../data/seedData';

export function ReceptionQueuePage() {
  const {
    state,
    isSlotTaken,
    isHoliday,
    bookAppointment,
    confirmAppointmentRequest,
    updateAppointmentStatus,
    cancelAppointment,
    rescheduleAppointment,
    uiPreview,
    setUiPreview,
  } = useHospital();

  const today = getRelativeDateISO(0);
  const [doctorFilter, setDoctorFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>(today);
  const [walkInOpen, setWalkInOpen] = useState(false);

  const [wiName, setWiName] = useState('');
  const [wiMobile, setWiMobile] = useState('');
  const [wiDoctorId, setWiDoctorId] = useState(state.doctors[0]?.id || '');
  const [wiDate, setWiDate] = useState(today);
  const [wiSlot, setWiSlot] = useState<string | null>(null);
  const [wiReason, setWiReason] = useState('');
  const [wiError, setWiError] = useState('');

  const [reschedTarget, setReschedTarget] = useState<Appointment | null>(null);
  const [reschedDate, setReschedDate] = useState(today);
  const [reschedSlot, setReschedSlot] = useState<string | null>(null);
  const [cancelTarget, setCancelTarget] = useState<Appointment | null>(null);
  const [feedback, setFeedback] = useState('');

  const filteredQueue = state.appointments.filter((apt) => {
    const matchDoc = doctorFilter === 'all' || apt.doctorId === doctorFilter;
    const matchDate = !dateFilter || apt.date === dateFilter;
    return matchDoc && matchDate;
  });

  const wiDoc = state.doctors.find((d) => d.id === wiDoctorId);
  const wiHoliday = isHoliday(wiDate);
  const wiAvail = wiDoc ? wiDoc.availableDays.includes(getDayShortName(wiDate)) : false;

  const handleBookWalkIn = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = wiMobile.replace(/\D/g, '');
    if (!wiName.trim()) {
      setWiError('Please enter patient name.');
      return;
    }
    if (digits.length < 10) {
      setWiError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!wiDoc || !wiSlot) {
      setWiError('Please pick a doctor and an open slot.');
      return;
    }
    if (isSlotTaken(wiDoc.id, wiDate, wiSlot)) {
      setWiError('Selected slot is already taken.');
      return;
    }

    const created = bookAppointment({
      patientId: `pat-wi-${digits}`,
      patientName: wiName.trim(),
      patientMobile: digits.slice(-10),
      departmentId: wiDoc.departmentId,
      doctorId: wiDoc.id,
      date: wiDate,
      slot: wiSlot,
      type: 'Walk-in',
      reason: wiReason.trim() || 'Walk-in OPD Visit',
    });

    setFeedback(
      `Walk-in Token ${created.tokenNumber} issued for ${created.patientName} (${created.slot}). Slot is now blocked.`
    );
    setWalkInOpen(false);
    setWiName('');
    setWiMobile('');
    setWiSlot(null);
    setWiReason('');
    setWiError('');
    setDateFilter(wiDate);
  };

  const reschedDoc = reschedTarget
    ? state.doctors.find((d) => d.id === reschedTarget.doctorId)
    : undefined;
  const reschedHoliday = isHoliday(reschedDate);
  const reschedAvail = reschedDoc
    ? reschedDoc.availableDays.includes(getDayShortName(reschedDate))
    : false;

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="No queue tokens found"
    >
      <div className="stack-lg">
        <div className="row-between">
          <div>
            <h1>Reception Queue Board</h1>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Monitor today&apos;s tokens by doctor, check patients in, reschedule, or book walk-ins.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-full-mobile"
            onClick={() => {
              setWiError('');
              setWiSlot(null);
              setWalkInOpen(true);
            }}
          >
            <UserPlus size={18} aria-hidden="true" />
            <span>Book Walk-in</span>
          </button>
        </div>

        {feedback && <SuccessBanner message={feedback} onDismiss={() => setFeedback('')} />}

        <section className="section-offwhite grid-cards">
          <div className="form-field">
            <label htmlFor="rec-doc-filter" className="form-label">
              Filter by Doctor
            </label>
            <select
              id="rec-doc-filter"
              className="form-select"
              value={doctorFilter}
              onChange={(e) => setDoctorFilter(e.target.value)}
            >
              <option value="all">All Doctors</option>
              {state.doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.room})
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="rec-date-filter" className="form-label">
              Queue Date
            </label>
            <select
              id="rec-date-filter"
              className="form-select"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            >
              <option value={today}>Today ({formatReadableDate(today)})</option>
              <option value={getRelativeDateISO(1)}>
                Tomorrow ({formatReadableDate(getRelativeDateISO(1))})
              </option>
              <option value="">All Upcoming Dates</option>
            </select>
          </div>
        </section>

        <QueueTable
          appointments={filteredQueue}
          doctors={state.doctors}
          departments={state.departments}
          actions={[
            {
              label: 'Mark Waiting',
              variant: 'secondary',
              disabled: (apt) => apt.status !== 'Confirmed',
              onClick: (apt) => {
                updateAppointmentStatus(apt.id, 'Waiting');
                setFeedback(`Token ${apt.tokenNumber} checked in as Waiting.`);
              },
            },
            {
              label: 'Reschedule',
              variant: 'subtle',
              disabled: (apt) => apt.status === 'Completed' || apt.status === 'Cancelled',
              onClick: (apt) => {
                setReschedTarget(apt);
                setReschedDate(apt.date);
                setReschedSlot(null);
              },
            },
            {
              label: 'Cancel',
              variant: 'subtle',
              disabled: (apt) => apt.status === 'Completed' || apt.status === 'Cancelled',
              onClick: (apt) => setCancelTarget(apt),
            },
          ]}
        />

        {state.appointmentRequests.length > 0 && (
          <section className="stack-md">
            <h2 style={{ margin: 0 }}>
              Incoming Public Appointment Requests ({state.appointmentRequests.length})
            </h2>
            <div className="stack-sm">
              {state.appointmentRequests.map((req) => (
                <div key={req.id} className="card row-between">
                  <div>
                    <strong>{req.patientName}</strong> ({req.mobile}) — {req.treatment}
                    <p style={{ margin: 0, color: '#4B5563' }}>
                      Preferred: {formatReadableDate(req.preferredDate)}
                      {req.preferredTime ? ` • ${req.preferredTime}` : ''}
                      {req.message ? ` • "${req.message}"` : ''}
                    </p>
                  </div>
                  <div className="row-wrap">
                    <StatusBadge
                      status={req.status === 'Confirmed' ? 'Confirmed' : 'Waiting'}
                    />
                    {req.status === 'Requested' && (
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => {
                          confirmAppointmentRequest(req.id);
                          setFeedback(`Marked request for ${req.patientName} as Confirmed.`);
                        }}
                      >
                        Confirm Request
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {walkInOpen && (
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="walkin-title"
          >
            <form
              className="modal-panel stack-md"
              style={{ maxWidth: '640px' }}
              onSubmit={handleBookWalkIn}
            >
              <h2 id="walkin-title">Book Walk-in Token</h2>

              {wiError && (
                <div className="banner-error" role="alert">
                  <span>{wiError}</span>
                </div>
              )}

              <div className="grid-cards">
                <div className="form-field">
                  <label htmlFor="wi-name" className="form-label">
                    Patient Name
                  </label>
                  <input
                    id="wi-name"
                    type="text"
                    className="form-input"
                    placeholder="Full name"
                    value={wiName}
                    onChange={(e) => setWiName(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="wi-mobile" className="form-label">
                    Mobile Number
                  </label>
                  <input
                    id="wi-mobile"
                    type="tel"
                    className="form-input"
                    placeholder="10-digit mobile"
                    value={wiMobile}
                    onChange={(e) => setWiMobile(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="wi-doc" className="form-label">
                  Assign Doctor
                </label>
                <select
                  id="wi-doc"
                  className="form-select"
                  value={wiDoctorId}
                  onChange={(e) => {
                    setWiDoctorId(e.target.value);
                    setWiSlot(null);
                  }}
                >
                  {state.doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} —{' '}
                      {state.departments.find((dep) => dep.id === d.departmentId)?.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="stack-sm">
                <span className="form-label">Date</span>
                <DateStrip
                  selectedDate={wiDate}
                  onSelectDate={(d) => {
                    setWiDate(d);
                    setWiSlot(null);
                  }}
                  holidays={state.holidays}
                  availableDays={wiDoc?.availableDays}
                />
              </div>

              {wiDoc && (
                <div className="stack-sm">
                  <span className="form-label">Select Open Slot</span>
                  <SlotGrid
                    slots={wiDoc.slots}
                    selectedSlot={wiSlot}
                    onSelectSlot={(s) => setWiSlot(s)}
                    isTaken={(s) => isSlotTaken(wiDoc.id, wiDate, s)}
                    holiday={wiHoliday}
                    doctorAvailableOnDay={wiAvail}
                  />
                </div>
              )}

              <div className="form-field">
                <label htmlFor="wi-reason" className="form-label">
                  Visit Reason (Optional)
                </label>
                <input
                  id="wi-reason"
                  type="text"
                  className="form-input"
                  placeholder="e.g. Walk-in fever check"
                  value={wiReason}
                  onChange={(e) => setWiReason(e.target.value)}
                />
              </div>

              <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn btn-subtle"
                  onClick={() => setWalkInOpen(false)}
                >
                  Close
                </button>
                <button type="submit" className="btn btn-primary">
                  Issue Walk-in Token
                </button>
              </div>
            </form>
          </div>
        )}

        {reschedTarget && reschedDoc && (
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="rec-resched-title"
          >
            <div className="modal-panel stack-md" style={{ maxWidth: '640px' }}>
              <h2 id="rec-resched-title">
                Reschedule {reschedTarget.tokenNumber} ({reschedTarget.patientName})
              </h2>
              <DateStrip
                selectedDate={reschedDate}
                onSelectDate={(d) => {
                  setReschedDate(d);
                  setReschedSlot(null);
                }}
                holidays={state.holidays}
                availableDays={reschedDoc.availableDays}
              />
              <SlotGrid
                slots={reschedDoc.slots}
                selectedSlot={reschedSlot}
                onSelectSlot={(s) => setReschedSlot(s)}
                isTaken={(s) => isSlotTaken(reschedDoc.id, reschedDate, s, reschedTarget.id)}
                holiday={reschedHoliday}
                doctorAvailableOnDay={reschedAvail}
              />
              <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn btn-subtle"
                  onClick={() => setReschedTarget(null)}
                >
                  Close
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!reschedSlot || Boolean(reschedHoliday) || !reschedAvail}
                  onClick={() => {
                    if (!reschedSlot) return;
                    rescheduleAppointment(reschedTarget.id, reschedDate, reschedSlot);
                    setFeedback(
                      `Rescheduled ${reschedTarget.tokenNumber} to ${formatReadableDate(reschedDate)} at ${reschedSlot}.`
                    );
                    setReschedTarget(null);
                  }}
                >
                  Save New Slot
                </button>
              </div>
            </div>
          </div>
        )}

        <ConfirmationDialog
          open={Boolean(cancelTarget)}
          title="Cancel patient token?"
          message={
            cancelTarget
              ? `Cancel Token ${cancelTarget.tokenNumber} for ${cancelTarget.patientName}? This frees the ${cancelTarget.slot} slot.`
              : ''
          }
          confirmLabel="Cancel & Free Slot"
          confirmVariant="danger"
          onConfirm={() => {
            if (!cancelTarget) return;
            cancelAppointment(cancelTarget.id);
            setFeedback(`Cancelled Token ${cancelTarget.tokenNumber} and freed slot.`);
            setCancelTarget(null);
          }}
          onCancel={() => setCancelTarget(null)}
        />
      </div>
    </PreviewStateGate>
  );
}
