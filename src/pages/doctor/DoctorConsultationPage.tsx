import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Plus,
  Send,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import {
  EmptyState,
  LoadingState,
  PreviewStateGate,
  StatusBadge,
  SuccessBanner,
  UploadBox,
} from '../../components/ui';
import { Prescription, PrescriptionItem } from '../../types';
import { formatReadableDate } from '../../data/seedData';

export function DoctorConsultationPage() {
  const {
    state,
    activeConsultationId,
    openConsultation,
    saveConsultation,
    navigate,
    uiPreview,
    setUiPreview,
  } = useHospital();

  const appointment =
    state.appointments.find((a) => a.id === activeConsultationId) ||
    state.appointments.find(
      (a) =>
        a.doctorId === state.activeDoctorId &&
        a.status !== 'Cancelled' &&
        a.status !== 'Completed'
    ) ||
    state.appointments.find((a) => a.status !== 'Cancelled');

  const [notes, setNotes] = useState(
    'Patient examined. Vitals stable. Advised adequate rest, hydration, and follow-up if symptoms persist.'
  );
  const [items, setItems] = useState<PrescriptionItem[]>([
    {
      id: 'med-1',
      medicine: 'Paracetamol 500 mg',
      dosage: '1 tablet',
      frequency: 'Twice daily after meals',
      duration: '3 days',
    },
  ]);
  const [uploadedReport, setUploadedReport] = useState<{
    title: string;
    fileName: string;
    summary: string;
  } | null>(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedRx, setSavedRx] = useState<Prescription | null>(null);

  if (!appointment) {
    return (
      <EmptyState
        title="No active appointment selected"
        description="Pick a patient from Today's Patients to start a consultation."
        actionLabel="Go to Today's Patients"
        onAction={() => navigate('doctor', 'today')}
      />
    );
  }

  const doctor = state.doctors.find((d) => d.id === appointment.doctorId);
  const department = state.departments.find((d) => d.id === appointment.departmentId);

  const addMedicineRow = () => {
    setItems((prev) => [
      ...prev,
      {
        id: `med-${Date.now()}`,
        medicine: '',
        dosage: '1 tablet',
        frequency: 'Once daily',
        duration: '5 days',
      },
    ]);
  };

  const updateItem = (id: string, field: keyof PrescriptionItem, value: string) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, [field]: value } : it)));
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validItems = items.filter((i) => i.medicine.trim().length > 0);
    if (!notes.trim()) {
      setError('Please enter consultation notes.');
      return;
    }
    if (validItems.length === 0) {
      setError('Please add at least one medicine to the prescription.');
      return;
    }

    setError('');
    setSaving(true);
    window.setTimeout(() => {
      const rx = saveConsultation({
        appointmentId: appointment.id,
        notes: notes.trim(),
        items: validItems,
        reportUpload: uploadedReport
          ? {
              title: uploadedReport.title,
              category: 'Consultation Upload',
              fileName: uploadedReport.fileName,
              summary: uploadedReport.summary,
            }
          : undefined,
      });
      setSaving(false);
      setSavedRx(rx);
    }, 400);
  };

  if (savedRx) {
    return (
      <PreviewStateGate
        uiPreview={uiPreview}
        onResetPreview={() => setUiPreview('normal')}
        emptyTitle="Consultation not found"
      >
        <div className="stack-lg" style={{ maxWidth: '720px', margin: '0 auto' }}>
          <SuccessBanner
            message={`Consultation completed for Token ${savedRx.tokenNumber}. Prescription sent to patient for consent!`}
          />

          <div className="card stack-md">
            <div className="row-between">
              <h1 style={{ margin: 0 }}>Prescription Sent to Patient</h1>
              <StatusBadge status="Pending Consent" />
            </div>

            <p style={{ margin: 0 }}>
              <strong>Important privacy step:</strong> As required by the consent policy,{' '}
              <strong>the Medical Store cannot see this prescription yet</strong>. The patient must
              open <strong>Patient → My Reports</strong> and tap <em>Consent &amp; Share</em>.
            </p>

            <div className="section-offwhite stack-sm">
              <p style={{ margin: 0 }}>
                <strong>Patient:</strong> {savedRx.patientName} ({savedRx.patientMobile})
              </p>
              <p style={{ margin: 0 }}>
                <strong>Notes:</strong> {savedRx.notes}
              </p>
              <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
                {savedRx.items.map((it) => (
                  <li key={it.id}>
                    {it.medicine} — {it.dosage}, {it.frequency} ({it.duration})
                  </li>
                ))}
              </ul>
            </div>

            <div className="row-wrap">
              <button
                type="button"
                className="btn btn-primary btn-full-mobile"
                onClick={() => navigate('patient', 'reports')}
              >
                <ShieldCheck size={18} aria-hidden="true" />
                <span>Simulate Patient Consent Screen</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-full-mobile"
                onClick={() => {
                  setSavedRx(null);
                  navigate('doctor', 'today');
                }}
              >
                Back to Today&apos;s Patients
              </button>
            </div>
          </div>
        </div>
      </PreviewStateGate>
    );
  }

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="No consultation loaded"
    >
      <div className="stack-lg">
        <div className="row-between">
          <div>
            <h1>Consultation — Token {appointment.tokenNumber}</h1>
            <p style={{ margin: 0, color: '#4B5563' }}>
              {appointment.patientName} ({appointment.patientMobile}) •{' '}
              {formatReadableDate(appointment.date)} at {appointment.slot}
            </p>
          </div>

          <button
            type="button"
            className="btn btn-subtle"
            onClick={() => navigate('doctor', 'today')}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            <span>Back to Patient List</span>
          </button>
        </div>

        <section className="section-offwhite row-between">
          <div>
            <strong>Consulting Doctor:</strong> {doctor?.name} ({department?.name})
          </div>
          <div className="row-wrap">
            <label htmlFor="consult-apt-switch" className="form-label">
              Switch Token:
            </label>
            <select
              id="consult-apt-switch"
              className="form-select"
              style={{ width: '100%', maxWidth: '300px' }}
              value={appointment.id}
              onChange={(e) => openConsultation(e.target.value)}
            >
              {state.appointments
                .filter((a) => a.status !== 'Cancelled')
                .map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.tokenNumber} — {a.patientName} ({a.status})
                  </option>
                ))}
            </select>
          </div>
        </section>

        {saving ? (
          <LoadingState message="Saving consultation and sending prescription to patient..." />
        ) : (
          <form className="stack-lg" onSubmit={handleSubmit}>
            {error && (
              <div className="banner-error" role="alert">
                <div className="row-wrap">
                  <AlertCircle size={20} aria-hidden="true" />
                  <span>{error}</span>
                </div>
              </div>
            )}

            <section className="card stack-sm">
              <label htmlFor="clinical-notes" className="form-label">
                Clinical Notes &amp; Diagnosis
              </label>
              <textarea
                id="clinical-notes"
                className="form-textarea"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Enter symptoms, examination findings, and follow-up instructions..."
              />
            </section>

            <section className="card stack-md">
              <div className="row-between">
                <h2 style={{ margin: 0 }}>Prescription</h2>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={addMedicineRow}
                >
                  <Plus size={18} aria-hidden="true" />
                  <span>Add Medicine</span>
                </button>
              </div>

              <div className="stack-md">
                {items.map((item, idx) => (
                  <div key={item.id} className="section-offwhite stack-sm">
                    <div className="row-between">
                      <strong>Medicine #{idx + 1}</strong>
                      {items.length > 1 && (
                        <button
                          type="button"
                          className="btn btn-subtle"
                          style={{ color: '#B91C1C' }}
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove medicine ${idx + 1}`}
                        >
                          <Trash2 size={18} aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>

                    <div className="grid-cards">
                      <div className="form-field">
                        <label className="form-label">Medicine Name &amp; Strength</label>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="e.g. Amoxicillin 500 mg"
                          value={item.medicine}
                          onChange={(e) => updateItem(item.id, 'medicine', e.target.value)}
                        />
                      </div>
                      <div className="form-field">
                        <label className="form-label">Dosage</label>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="e.g. 1 tablet / 5 ml"
                          value={item.dosage}
                          onChange={(e) => updateItem(item.id, 'dosage', e.target.value)}
                        />
                      </div>
                      <div className="form-field">
                        <label className="form-label">Frequency</label>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="e.g. Twice daily"
                          value={item.frequency}
                          onChange={(e) => updateItem(item.id, 'frequency', e.target.value)}
                        />
                      </div>
                      <div className="form-field">
                        <label className="form-label">Duration</label>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="e.g. 5 days"
                          value={item.duration}
                          onChange={(e) => updateItem(item.id, 'duration', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="card stack-sm">
              <h2 style={{ margin: 0 }}>Optional Report Upload</h2>
              <UploadBox
                uploadedFile={uploadedReport}
                onFileSelected={(file) => setUploadedReport(file)}
                onClear={() => setUploadedReport(null)}
              />
            </section>

            <div>
              <button type="submit" className="btn btn-primary btn-full-mobile">
                <Send size={18} aria-hidden="true" />
                <span>Send Prescription (Requires Patient Consent for Store)</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </PreviewStateGate>
  );
}
