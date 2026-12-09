import { useState } from 'react';
import {
  FileText,
  History,
  Pill,
  ShieldCheck,
  ShieldOff,
  Store,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import {
  ConfirmationDialog,
  EmptyState,
  PreviewStateGate,
  StatusBadge,
  SuccessBanner,
} from '../../components/ui';
import { MedicalReport, Prescription } from '../../types';
import { formatReadableDate } from '../../data/seedData';

export function MyReportsPage() {
  const { state, navigate, updateConsent, uiPreview, setUiPreview } = useHospital();
  const [selectedReport, setSelectedReport] = useState<MedicalReport | null>(null);
  const [confirmRx, setConfirmRx] = useState<{
    rx: Prescription;
    decision: 'consented' | 'declined';
  } | null>(null);
  const [feedback, setFeedback] = useState<string>('');

  if (!state.currentPatient) {
    return (
      <EmptyState
        title="Sign in to view prescriptions & reports"
        description="Your prescriptions, consent choices, and sample diagnostic reports appear here."
        actionLabel="Go to Sign In"
        onAction={() => navigate('patient', 'signin')}
      />
    );
  }

  const patient = state.currentPatient;
  const myPrescriptions = state.prescriptions.filter(
    (p) => p.patientId === patient.id || p.patientMobile === patient.mobile
  );
  const myReports = state.reports.filter((r) => r.patientId === patient.id);
  const myConsentLogs = state.consentHistory.filter(
    (c) =>
      c.patientName === patient.name ||
      myPrescriptions.some((rx) => rx.id === c.prescriptionId)
  );

  const handleConfirmConsent = () => {
    if (!confirmRx) return;
    updateConsent(confirmRx.rx.id, confirmRx.decision);
    setFeedback(
      confirmRx.decision === 'consented'
        ? `Consent recorded! Prescription for ${confirmRx.rx.tokenNumber} has been sent to the Medical Store.`
        : `Choice saved. Prescription for ${confirmRx.rx.tokenNumber} remains patient-only and is hidden from the Medical Store.`
    );
    setConfirmRx(null);
  };

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="No reports or prescriptions found"
    >
      <div className="stack-lg">
        <div className="row-between">
          <div>
            <h1>My Reports &amp; Prescriptions</h1>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Review doctor prescriptions, control medical store consent, and inspect lab reports.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-full-mobile"
            onClick={() => navigate('store', 'prescriptions')}
          >
            <Store size={18} aria-hidden="true" />
            <span>Check Medical Store View</span>
          </button>
        </div>

        {feedback && <SuccessBanner message={feedback} onDismiss={() => setFeedback('')} />}

        {/* Section 1: Prescriptions & Consent Gate */}
        <section className="stack-md">
          <h2>Prescriptions ({myPrescriptions.length})</h2>
          {myPrescriptions.length === 0 ? (
            <EmptyState
              title="No prescriptions yet"
              description="Once a doctor completes your consultation, your prescription appears here for your consent."
            />
          ) : (
            <div className="stack-md">
              {myPrescriptions.map((rx) => (
                <article key={rx.id} className="card stack-md">
                  <div className="row-between">
                    <div>
                      <h3 style={{ margin: 0 }}>
                        <Pill
                          size={18}
                          color="#1D4ED8"
                          aria-hidden="true"
                          style={{ verticalAlign: 'text-bottom', marginRight: '0.375rem' }}
                        />
                        {rx.doctorName} ({rx.departmentName})
                      </h3>
                      <p style={{ margin: 0, color: '#4B5563' }}>
                        Token {rx.tokenNumber} • {formatReadableDate(rx.date)}
                      </p>
                    </div>

                    <div className="row-wrap">
                      {rx.consentStatus === 'pending_consent' && (
                        <StatusBadge status="Pending Consent" />
                      )}
                      {rx.consentStatus === 'consented' && (
                        <>
                          <StatusBadge status="Consented" />
                          {rx.storeStatus && <StatusBadge status={rx.storeStatus} />}
                        </>
                      )}
                      {rx.consentStatus === 'declined' && (
                        <StatusBadge status="Patient-Only" />
                      )}
                    </div>
                  </div>

                  {rx.notes && (
                    <p className="section-offwhite" style={{ margin: 0 }}>
                      <strong>Doctor&apos;s Advice:</strong> {rx.notes}
                    </p>
                  )}

                  <div className="stack-sm">
                    <strong>Medicines Prescribed:</strong>
                    <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
                      {rx.items.map((item) => (
                        <li key={item.id} style={{ marginBottom: '0.25rem' }}>
                          <strong>{item.medicine}</strong> — {item.dosage}, {item.frequency} for{' '}
                          {item.duration}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Consent Action Area */}
                  <div
                    className="section-offwhite row-between"
                    style={{
                      borderColor:
                        rx.consentStatus === 'pending_consent' ? '#FACC15' : '#D1D5DB',
                    }}
                  >
                    <div>
                      {rx.consentStatus === 'pending_consent' && (
                        <p style={{ margin: 0 }}>
                          <strong>Consent required:</strong> The Medical Store cannot see this
                          prescription until you tap consent.
                        </p>
                      )}
                      {rx.consentStatus === 'consented' && (
                        <p style={{ margin: 0 }}>
                          <strong>Shared with Medical Store:</strong> Current store status is{' '}
                          <strong>{rx.storeStatus}</strong>.
                        </p>
                      )}
                      {rx.consentStatus === 'declined' && (
                        <p style={{ margin: 0 }}>
                          <strong>Patient-only copy:</strong> Not shared with the Medical Store.
                        </p>
                      )}
                    </div>

                    <div className="row-wrap">
                      {rx.consentStatus !== 'consented' && (
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => setConfirmRx({ rx, decision: 'consented' })}
                        >
                          <ShieldCheck size={18} aria-hidden="true" />
                          <span>Consent &amp; Share with Store</span>
                        </button>
                      )}
                      {rx.consentStatus === 'pending_consent' && (
                        <button
                          type="button"
                          className="btn btn-subtle"
                          onClick={() => setConfirmRx({ rx, decision: 'declined' })}
                        >
                          <ShieldOff size={18} aria-hidden="true" />
                          <span>Keep Patient-Only Copy</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Section 2: Lab & Uploaded Reports */}
        <section className="stack-md">
          <h2>Diagnostic &amp; Sample Reports ({myReports.length})</h2>
          {myReports.length === 0 ? (
            <EmptyState
              title="No reports uploaded"
              description="Lab reports and consultation uploads will appear here."
            />
          ) : (
            <div className="grid-cards">
              {myReports.map((rep) => (
                <article key={rep.id} className="card stack-sm">
                  <div className="row-between">
                    <h3 style={{ margin: 0, color: '#1D4ED8' }}>
                      <FileText
                        size={18}
                        aria-hidden="true"
                        style={{ verticalAlign: 'text-bottom', marginRight: '0.375rem' }}
                      />
                      {rep.title}
                    </h3>
                    <span style={{ color: '#4B5563', fontWeight: 600 }}>{rep.category}</span>
                  </div>
                  <p style={{ margin: 0, color: '#4B5563' }}>
                    {formatReadableDate(rep.date)} • Uploaded by {rep.uploadedBy}
                  </p>
                  <p style={{ margin: 0 }}>{rep.summary}</p>
                  <div>
                    <button
                      type="button"
                      className="btn btn-subtle"
                      onClick={() => setSelectedReport(rep)}
                    >
                      Open Sample Report ({rep.fileName})
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Section 3: Consent History */}
        <section className="stack-md">
          <div className="row-wrap">
            <History size={20} color="#1D4ED8" aria-hidden="true" />
            <h2 style={{ margin: 0 }}>Consent History</h2>
          </div>
          {myConsentLogs.length === 0 ? (
            <EmptyState
              title="No consent events yet"
              description="Decisions to share or withhold prescriptions are logged here."
            />
          ) : (
            <div className="card stack-sm">
              {myConsentLogs.map((entry) => (
                <div
                  key={entry.id}
                  style={{
                    padding: '0.625rem 0',
                    borderBottom: '1px solid #E5E7EB',
                  }}
                >
                  <div className="row-between">
                    <strong>{entry.action}</strong>
                    <span style={{ color: '#4B5563' }}>{entry.timestamp}</span>
                  </div>
                  <p style={{ margin: '0.25rem 0 0 0', color: '#4B5563' }}>{entry.details}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Sample Report Viewer Modal */}
        {selectedReport && (
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-modal-title"
          >
            <div className="modal-panel stack-md">
              <h2 id="report-modal-title">{selectedReport.title}</h2>
              <p style={{ margin: 0, color: '#4B5563' }}>
                File: <strong>{selectedReport.fileName}</strong> • {selectedReport.category}
              </p>
              <div className="section-offwhite stack-sm">
                <p style={{ margin: 0 }}>
                  <strong>Patient:</strong> {selectedReport.patientName}
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Date:</strong> {formatReadableDate(selectedReport.date)}
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Uploaded By:</strong> {selectedReport.uploadedBy}
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Summary Findings:</strong> {selectedReport.summary}
                </p>
              </div>
              <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setSelectedReport(null)}
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Consent Confirmation Dialog */}
        <ConfirmationDialog
          open={Boolean(confirmRx)}
          title={
            confirmRx?.decision === 'consented'
              ? 'Share prescription with Medical Store?'
              : 'Keep prescription patient-only?'
          }
          message={
            confirmRx?.decision === 'consented'
              ? `By confirming, the Hospital Medical Store will receive your prescription for Token ${confirmRx.rx.tokenNumber} and begin preparing your medicines.`
              : `The Medical Store will NOT see your prescription for Token ${confirmRx?.rx.tokenNumber}. Only you will keep a copy.`
          }
          confirmLabel={
            confirmRx?.decision === 'consented'
              ? 'Yes, Consent & Share'
              : 'Yes, Keep Patient-Only'
          }
          confirmVariant={confirmRx?.decision === 'consented' ? 'primary' : 'danger'}
          onConfirm={handleConfirmConsent}
          onCancel={() => setConfirmRx(null)}
        />
      </div>
    </PreviewStateGate>
  );
}
