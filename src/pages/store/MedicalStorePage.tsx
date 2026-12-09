import { useState } from 'react';
import { CheckCircle2, Lock, Package, Pill, ShieldCheck } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import {
  EmptyState,
  PreviewStateGate,
  StatusBadge,
  SuccessBanner,
} from '../../components/ui';
import { StoreStatus } from '../../types';
import { formatReadableDate } from '../../data/seedData';

export function MedicalStorePage() {
  const { state, advancePrescriptionStatus, navigate, uiPreview, setUiPreview } = useHospital();
  const [activeTab, setActiveTab] = useState<StoreStatus>('New');
  const [feedback, setFeedback] = useState('');

  const consentedPrescriptions = state.prescriptions.filter(
    (rx) => rx.consentStatus === 'consented' && rx.storeStatus !== null
  );
  const awaitingConsentCount = state.prescriptions.filter(
    (rx) => rx.consentStatus === 'pending_consent'
  ).length;

  const listForTab = consentedPrescriptions.filter((rx) => rx.storeStatus === activeTab);

  const counts: Record<StoreStatus, number> = {
    New: consentedPrescriptions.filter((r) => r.storeStatus === 'New').length,
    Preparing: consentedPrescriptions.filter((r) => r.storeStatus === 'Preparing').length,
    Dispensed: consentedPrescriptions.filter((r) => r.storeStatus === 'Dispensed').length,
  };

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="No consented prescriptions in medical store"
    >
      <div className="stack-lg">
        <div className="row-between">
          <div>
            <h1>Medical Store — Prescriptions</h1>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Move consented prescriptions from <strong>New</strong> → <strong>Preparing</strong>{' '}
              → <strong>Dispensed</strong>.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-full-mobile"
            onClick={() => navigate('patient', 'reports')}
          >
            <ShieldCheck size={18} aria-hidden="true" />
            <span>Open Patient Consent View</span>
          </button>
        </div>

        <div className="section-offwhite row-wrap">
          <Lock size={20} color="#1D4ED8" aria-hidden="true" />
          <p style={{ margin: 0 }}>
            <strong>Privacy Gate Active:</strong> Only prescriptions where the patient tapped
            Consent appear here.{' '}
            {awaitingConsentCount > 0
              ? `${awaitingConsentCount} ${awaitingConsentCount === 1 ? 'prescription is' : 'prescriptions are'} currently held back awaiting patient consent.`
              : 'All pending prescriptions have been reviewed by patients.'}
          </p>
        </div>

        {feedback && <SuccessBanner message={feedback} onDismiss={() => setFeedback('')} />}

        <div className="tabs-row" role="tablist" aria-label="Prescription queue status">
          {(['New', 'Preparing', 'Dispensed'] as StoreStatus[]).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              <span>
                {tab} ({counts[tab]})
              </span>
            </button>
          ))}
        </div>

        {listForTab.length === 0 ? (
          <EmptyState
            title={`No prescriptions in "${activeTab}"`}
            description={
              activeTab === 'New'
                ? 'When a patient consents to share a prescription in My Reports, it arrives here under New.'
                : `Move items from the previous stage to view them under ${activeTab}.`
            }
          />
        ) : (
          <div className="stack-md">
            {listForTab.map((rx) => (
              <article key={rx.id} className="card stack-md">
                <div className="row-between">
                  <div>
                    <h2 style={{ margin: 0 }}>
                      <Pill
                        size={18}
                        color="#1D4ED8"
                        aria-hidden="true"
                        style={{ verticalAlign: 'text-bottom', marginRight: '0.375rem' }}
                      />
                      Token {rx.tokenNumber} — {rx.patientName}
                    </h2>
                    <p style={{ margin: 0, color: '#4B5563' }}>
                      {rx.doctorName} ({rx.departmentName}) • {formatReadableDate(rx.date)} •{' '}
                      {rx.patientMobile}
                    </p>
                  </div>

                  <div className="row-wrap">
                    <StatusBadge status="Consented" />
                    {rx.storeStatus && <StatusBadge status={rx.storeStatus} />}
                  </div>
                </div>

                <div className="section-offwhite stack-sm">
                  <strong>Medicines to Dispense:</strong>
                  <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
                    {rx.items.map((item) => (
                      <li key={item.id}>
                        <strong>{item.medicine}</strong> — {item.dosage}, {item.frequency} for{' '}
                        {item.duration}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="row-wrap">
                  {rx.storeStatus === 'New' && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        advancePrescriptionStatus(rx.id, 'Preparing');
                        setFeedback(`Moved ${rx.tokenNumber} (${rx.patientName}) to Preparing.`);
                        setActiveTab('Preparing');
                      }}
                    >
                      <Package size={18} aria-hidden="true" />
                      <span>Start Preparing</span>
                    </button>
                  )}

                  {rx.storeStatus === 'Preparing' && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        advancePrescriptionStatus(rx.id, 'Dispensed');
                        setFeedback(`Marked ${rx.tokenNumber} (${rx.patientName}) as Dispensed.`);
                        setActiveTab('Dispensed');
                      }}
                    >
                      <CheckCircle2 size={18} aria-hidden="true" />
                      <span>Mark Dispensed</span>
                    </button>
                  )}

                  {rx.storeStatus === 'Dispensed' && (
                    <p style={{ margin: 0, color: '#15803D', fontWeight: 600 }}>
                      Completed &amp; handed over to patient.
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </PreviewStateGate>
  );
}
