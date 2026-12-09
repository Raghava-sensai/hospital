import { useState } from 'react';
import { CalendarCheck, CalendarClock, XCircle } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import {
  ConfirmationDialog,
  DateStrip,
  EmptyState,
  PreviewStateGate,
  SlotGrid,
  SuccessBanner,
  TokenCard,
} from '../../components/ui';
import { Appointment } from '../../types';
import { formatReadableDate, getDayShortName, getRelativeDateISO } from '../../data/seedData';

export function MyAppointmentsPage() {
  const {
    state,
    navigate,
    cancelAppointment,
    rescheduleAppointment,
    isSlotTaken,
    isHoliday,
    uiPreview,
    setUiPreview,
  } = useHospital();

  const [cancelTarget, setCancelTarget] = useState<Appointment | null>(null);
  const [rescheduleTarget, setRescheduleTarget] = useState<Appointment | null>(null);
  const [newDate, setNewDate] = useState<string>(getRelativeDateISO(0));
  const [newSlot, setNewSlot] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string>('');

  if (!state.currentPatient) {
    return (
      <EmptyState
        title="Sign in to view your appointments"
        description="Sign in with your mobile number to inspect your tokens, reschedule, or cancel slots."
        actionLabel="Go to Sign In"
        onAction={() => navigate('patient', 'signin')}
      />
    );
  }

  const patient = state.currentPatient;
  const myAppointments = state.appointments.filter(
    (a) => a.patientId === patient.id || a.patientMobile === patient.mobile
  );

  const handleConfirmCancel = () => {
    if (!cancelTarget) return;
    cancelAppointment(cancelTarget.id);
    setFeedback(
      `Cancelled Token ${cancelTarget.tokenNumber}. Slot ${cancelTarget.slot} on ${formatReadableDate(cancelTarget.date)} is now open again.`
    );
    setCancelTarget(null);
  };

  const openReschedule = (apt: Appointment) => {
    setRescheduleTarget(apt);
    setNewDate(apt.date);
    setNewSlot(null);
  };

  const handleConfirmReschedule = () => {
    if (!rescheduleTarget || !newSlot) return;
    rescheduleAppointment(rescheduleTarget.id, newDate, newSlot);
    setFeedback(
      `Rescheduled Token ${rescheduleTarget.tokenNumber} to ${formatReadableDate(newDate)} at ${newSlot}.`
    );
    setRescheduleTarget(null);
  };

  const reschedDoc = rescheduleTarget
    ? state.doctors.find((d) => d.id === rescheduleTarget.doctorId)
    : undefined;
  const reschedHoliday = isHoliday(newDate);
  const reschedAvailDay = reschedDoc
    ? reschedDoc.availableDays.includes(getDayShortName(newDate))
    : false;

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="No appointments booked yet"
    >
      <div className="stack-lg">
        <div className="row-between">
          <div>
            <h1>My Appointments</h1>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Showing tokens for <strong>{patient.name}</strong> ({patient.mobile})
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-full-mobile"
            onClick={() => navigate('patient', 'book')}
          >
            <CalendarCheck size={18} aria-hidden="true" />
            <span>Book New Appointment</span>
          </button>
        </div>

        {feedback && <SuccessBanner message={feedback} onDismiss={() => setFeedback('')} />}

        {myAppointments.length === 0 ? (
          <EmptyState
            title="You have no appointments"
            description="Book a 4-step OPD slot to get an instant token number."
            actionLabel="Book Appointment"
            onAction={() => navigate('patient', 'book')}
          />
        ) : (
          <div className="stack-md">
            {myAppointments.map((apt) => {
              const doc = state.doctors.find((d) => d.id === apt.doctorId);
              const dept = state.departments.find((d) => d.id === apt.departmentId);
              const canModify = apt.status === 'Confirmed' || apt.status === 'Waiting';

              return (
                <div key={apt.id} className="stack-sm">
                  <TokenCard appointment={apt} doctor={doc} department={dept} />

                  {canModify && (
                    <div className="row-wrap">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => openReschedule(apt)}
                      >
                        <CalendarClock size={18} aria-hidden="true" />
                        <span>Reschedule</span>
                      </button>

                      <button
                        type="button"
                        className="btn btn-subtle"
                        style={{ color: '#B91C1C', borderColor: '#B91C1C' }}
                        onClick={() => setCancelTarget(apt)}
                      >
                        <XCircle size={18} aria-hidden="true" />
                        <span>Cancel Slot</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Cancel Confirmation Dialog */}
        <ConfirmationDialog
          open={Boolean(cancelTarget)}
          title="Cancel this appointment?"
          message={
            cancelTarget
              ? `Cancelling Token ${cancelTarget.tokenNumber} will immediately free the ${cancelTarget.slot} slot on ${formatReadableDate(cancelTarget.date)} for other patients.`
              : ''
          }
          confirmLabel="Yes, Cancel & Free Slot"
          confirmVariant="danger"
          onConfirm={handleConfirmCancel}
          onCancel={() => setCancelTarget(null)}
        />

        {/* Reschedule Modal */}
        {rescheduleTarget && reschedDoc && (
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resched-title"
          >
            <div className="modal-panel stack-md" style={{ maxWidth: '640px' }}>
              <h2 id="resched-title">
                Reschedule Token {rescheduleTarget.tokenNumber}
              </h2>
              <p style={{ margin: 0, color: '#4B5563' }}>
                {reschedDoc.name} • Current slot: {formatReadableDate(rescheduleTarget.date)} at{' '}
                {rescheduleTarget.slot}
              </p>

              <DateStrip
                selectedDate={newDate}
                onSelectDate={(d) => {
                  setNewDate(d);
                  setNewSlot(null);
                }}
                holidays={state.holidays}
                availableDays={reschedDoc.availableDays}
              />

              <SlotGrid
                slots={reschedDoc.slots}
                selectedSlot={newSlot}
                onSelectSlot={(s) => setNewSlot(s)}
                isTaken={(s) => isSlotTaken(reschedDoc.id, newDate, s, rescheduleTarget.id)}
                holiday={reschedHoliday}
                doctorAvailableOnDay={reschedAvailDay}
              />

              <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn btn-subtle"
                  onClick={() => setRescheduleTarget(null)}
                >
                  Close
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!newSlot || Boolean(reschedHoliday) || !reschedAvailDay}
                  onClick={handleConfirmReschedule}
                >
                  Save New Slot
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </PreviewStateGate>
  );
}
