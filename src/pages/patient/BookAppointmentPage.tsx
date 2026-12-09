import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import {
  DateStrip,
  DoctorCard,
  EmptyState,
  LoadingState,
  PreviewStateGate,
  SlotGrid,
  SuccessBanner,
  TokenCard,
} from '../../components/ui';
import {
  formatReadableDate,
  getDayShortName,
  getRelativeDateISO,
} from '../../data/seedData';
import { Appointment } from '../../types';

export function BookAppointmentPage() {
  const {
    state,
    navigate,
    selectedDoctorFilter,
    setSelectedDoctorFilter,
    isSlotTaken,
    isHoliday,
    bookAppointment,
    uiPreview,
    setUiPreview,
  } = useHospital();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [departmentId, setDepartmentId] = useState<string>('');
  const [doctorId, setDoctorId] = useState<string>('');
  const [date, setDate] = useState<string>(getRelativeDateISO(0));
  const [slot, setSlot] = useState<string | null>(null);
  const [reason, setReason] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [confirming, setConfirming] = useState<boolean>(false);
  const [confirmedApt, setConfirmedApt] = useState<Appointment | null>(null);

  // If user came from Public -> Doctors with a specific doctor selected, jump straight to Step 3!
  useEffect(() => {
    if (selectedDoctorFilter) {
      const doc = state.doctors.find((d) => d.id === selectedDoctorFilter);
      if (doc) {
        setDepartmentId(doc.departmentId);
        setDoctorId(doc.id);
        setStep(3);
      }
      setSelectedDoctorFilter(null);
    }
  }, [selectedDoctorFilter, setSelectedDoctorFilter, state.doctors]);

  if (!state.currentPatient) {
    return (
      <EmptyState
        title="Sign in to book an appointment"
        description="Please sign in with your mobile number and any pretend code first."
        actionLabel="Go to Patient Sign In"
        onAction={() => navigate('patient', 'signin')}
      />
    );
  }

  const patient = state.currentPatient;
  const selectedDepartment = state.departments.find((d) => d.id === departmentId);
  const doctorsInDept = state.doctors.filter((d) => d.departmentId === departmentId);
  const selectedDoctor = state.doctors.find((d) => d.id === doctorId);
  const holiday = isHoliday(date);
  const doctorAvailableOnDay = selectedDoctor
    ? selectedDoctor.availableDays.includes(getDayShortName(date))
    : false;

  const handleConfirm = () => {
    if (!selectedDepartment || !selectedDoctor || !slot) {
      setError('Please select a department, doctor, and open time slot.');
      return;
    }
    if (isSlotTaken(selectedDoctor.id, date, slot)) {
      setError('This slot was just taken. Please pick another open slot.');
      setStep(3);
      setSlot(null);
      return;
    }
    setError('');
    setConfirming(true);

    window.setTimeout(() => {
      const created = bookAppointment({
        patientId: patient.id,
        patientName: patient.name,
        patientMobile: patient.mobile,
        departmentId: selectedDepartment.id,
        doctorId: selectedDoctor.id,
        date,
        slot,
        type: 'Online',
        reason: reason.trim() || 'OPD Consultation',
      });
      setConfirming(false);
      setConfirmedApt(created);
    }, 400);
  };

  const resetWizard = () => {
    setConfirmedApt(null);
    setStep(1);
    setDepartmentId('');
    setDoctorId('');
    setDate(getRelativeDateISO(0));
    setSlot(null);
    setReason('');
    setError('');
  };

  if (confirmedApt) {
    return (
      <PreviewStateGate
        uiPreview={uiPreview}
        onResetPreview={() => setUiPreview('normal')}
        emptyTitle="No confirmation details"
      >
        <div className="stack-lg" style={{ maxWidth: '680px', margin: '0 auto' }}>
          <SuccessBanner
            message={`Slot blocked & Token ${confirmedApt.tokenNumber} issued!`}
          />

          <div className="stack-sm">
            <h1>Booking Confirmed</h1>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Your chosen slot ({confirmedApt.slot} on {formatReadableDate(confirmedApt.date)}) is
              now blocked in grey and cannot be picked again unless cancelled.
            </p>
          </div>

          <TokenCard
            appointment={confirmedApt}
            doctor={selectedDoctor}
            department={selectedDepartment}
            highlight
          />

          <div className="row-wrap">
            <button
              type="button"
              className="btn btn-primary btn-full-mobile"
              onClick={() => navigate('patient', 'appointments')}
            >
              <CalendarCheck size={18} aria-hidden="true" />
              <span>View My Appointments</span>
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-full-mobile"
              onClick={resetWizard}
            >
              Book Another Slot
            </button>
          </div>
        </div>
      </PreviewStateGate>
    );
  }

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="No departments available for booking"
    >
      <div className="stack-lg">
        <div>
          <h1>Book Appointment</h1>
          <p style={{ margin: 0, color: '#4B5563' }}>
            Booking for <strong>{patient.name}</strong> ({patient.mobile}) • 4 steps
          </p>
        </div>

        {/* 4-Step Indicator */}
        <div className="stepper" aria-label="Booking progress">
          {[
            { n: 1, label: '1. Department' },
            { n: 2, label: '2. Doctor' },
            { n: 3, label: '3. Slot' },
            { n: 4, label: '4. Confirm' },
          ].map((item) => (
            <div
              key={item.n}
              className={`step-item ${step === item.n ? 'active' : step > item.n ? 'done' : ''}`}
            >
              {item.label}
            </div>
          ))}
        </div>

        {error && (
          <div className="banner-error" role="alert">
            <div className="row-wrap">
              <AlertCircle size={20} aria-hidden="true" />
              <span>{error}</span>
            </div>
          </div>
        )}

        {confirming ? (
          <LoadingState message="Blocking slot and issuing token..." />
        ) : (
          <>
            {/* STEP 1: DEPARTMENT */}
            {step === 1 && (
              <section className="stack-md">
                <h2>Step 1: Choose Department</h2>
                <div className="grid-cards">
                  {state.departments.map((dept) => {
                    const isSelected = departmentId === dept.id;
                    return (
                      <button
                        key={dept.id}
                        type="button"
                        className="card stack-sm"
                        style={{
                          textAlign: 'left',
                          borderColor: isSelected ? '#1D4ED8' : '#D1D5DB',
                          borderWidth: isSelected ? '2px' : '1px',
                          backgroundColor: isSelected ? '#F7F9FC' : '#FFFFFF',
                        }}
                        onClick={() => {
                          setDepartmentId(dept.id);
                          setDoctorId('');
                          setSlot(null);
                          setError('');
                        }}
                      >
                        <div className="row-between">
                          <span style={{ fontWeight: 700, color: '#1D4ED8', fontSize: '1.125rem' }}>
                            <Building2
                              size={18}
                              aria-hidden="true"
                              style={{ verticalAlign: 'text-bottom', marginRight: '0.375rem' }}
                            />
                            {dept.name}
                          </span>
                          {isSelected && <CheckCircle2 size={20} color="#15803D" />}
                        </div>
                        <p style={{ margin: 0 }}>{dept.description}</p>
                        <p style={{ margin: 0, color: '#4B5563' }}>{dept.timings}</p>
                      </button>
                    );
                  })}
                </div>

                <div>
                  <button
                    type="button"
                    className="btn btn-primary btn-full-mobile"
                    disabled={!departmentId}
                    onClick={() => setStep(2)}
                  >
                    <span>Next: Choose Doctor</span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </section>
            )}

            {/* STEP 2: DOCTOR */}
            {step === 2 && (
              <section className="stack-md">
                <div className="row-between">
                  <h2 style={{ margin: 0 }}>
                    Step 2: Choose Doctor ({selectedDepartment?.name})
                  </h2>
                  <button
                    type="button"
                    className="btn btn-subtle"
                    onClick={() => setStep(1)}
                  >
                    <ArrowLeft size={18} aria-hidden="true" />
                    <span>Change Department</span>
                  </button>
                </div>

                {doctorsInDept.length === 0 ? (
                  <EmptyState
                    title="No doctors in this department yet"
                    description="Please choose another department or add a doctor in Admin Setup."
                    actionLabel="Back to Departments"
                    onAction={() => setStep(1)}
                  />
                ) : (
                  <>
                    <div className="grid-cards">
                      {doctorsInDept.map((doc) => (
                        <DoctorCard
                          key={doc.id}
                          doctor={doc}
                          departmentName={selectedDepartment?.name || 'OPD'}
                          selected={doctorId === doc.id}
                          actionLabel={doctorId === doc.id ? 'Selected' : 'Choose Doctor'}
                          actionVariant="secondary"
                          onAction={() => {
                            setDoctorId(doc.id);
                            setSlot(null);
                            setError('');
                          }}
                        />
                      ))}
                    </div>

                    <div>
                      <button
                        type="button"
                        className="btn btn-primary btn-full-mobile"
                        disabled={!doctorId}
                        onClick={() => setStep(3)}
                      >
                        <span>Next: Pick Date &amp; Slot</span>
                        <ArrowRight size={18} aria-hidden="true" />
                      </button>
                    </div>
                  </>
                )}
              </section>
            )}

            {/* STEP 3: DATE & SLOT */}
            {step === 3 && selectedDoctor && (
              <section className="stack-md">
                <div className="row-between">
                  <div>
                    <h2 style={{ margin: 0 }}>Step 3: Pick Date &amp; Time Slot</h2>
                    <p style={{ margin: 0, color: '#4B5563' }}>
                      {selectedDoctor.name} • {selectedDepartment?.name} ({selectedDoctor.room})
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-subtle"
                    onClick={() => setStep(2)}
                  >
                    <ArrowLeft size={18} aria-hidden="true" />
                    <span>Change Doctor</span>
                  </button>
                </div>

                <div className="card stack-md">
                  <div className="stack-sm">
                    <h3>Choose Date</h3>
                    <DateStrip
                      selectedDate={date}
                      onSelectDate={(newDate) => {
                        setDate(newDate);
                        setSlot(null);
                        setError('');
                      }}
                      holidays={state.holidays}
                      availableDays={selectedDoctor.availableDays}
                    />
                  </div>

                  <div className="stack-sm">
                    <h3>Available Slots for {formatReadableDate(date)}</h3>
                    <SlotGrid
                      slots={selectedDoctor.slots}
                      selectedSlot={slot}
                      onSelectSlot={(s) => {
                        setSlot(s);
                        setError('');
                      }}
                      isTaken={(s) => isSlotTaken(selectedDoctor.id, date, s)}
                      holiday={holiday}
                      doctorAvailableOnDay={doctorAvailableOnDay}
                    />
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    className="btn btn-primary btn-full-mobile"
                    disabled={!slot || Boolean(holiday) || !doctorAvailableOnDay}
                    onClick={() => setStep(4)}
                  >
                    <span>Next: Review &amp; Confirm</span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </section>
            )}

            {/* STEP 4: CONFIRM */}
            {step === 4 && selectedDoctor && selectedDepartment && slot && (
              <section className="stack-md" style={{ maxWidth: '680px' }}>
                <div className="row-between">
                  <h2 style={{ margin: 0 }}>Step 4: Confirm Appointment</h2>
                  <button
                    type="button"
                    className="btn btn-subtle"
                    onClick={() => setStep(3)}
                  >
                    <ArrowLeft size={18} aria-hidden="true" />
                    <span>Change Slot</span>
                  </button>
                </div>

                <div className="section-offwhite stack-sm">
                  <p style={{ margin: 0 }}>
                    <strong>Patient:</strong> {patient.name} ({patient.mobile})
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>Department:</strong> {selectedDepartment.name}
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>Doctor:</strong> {selectedDoctor.name} ({selectedDoctor.room})
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>Date &amp; Time:</strong> {formatReadableDate(date)} at{' '}
                    <span style={{ color: '#1D4ED8', fontWeight: 700 }}>{slot}</span>
                  </p>
                </div>

                <div className="form-field">
                  <label htmlFor="visit-reason" className="form-label">
                    Reason for Visit (Optional)
                  </label>
                  <input
                    id="visit-reason"
                    type="text"
                    className="form-input"
                    placeholder="e.g. Fever since yesterday, routine BP check"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                  />
                </div>

                <div>
                  <button
                    type="button"
                    className="btn btn-primary btn-full-mobile"
                    onClick={handleConfirm}
                  >
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>Confirm &amp; Get Token</span>
                  </button>
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </PreviewStateGate>
  );
}
