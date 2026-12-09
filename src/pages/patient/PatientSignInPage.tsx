import React, { useState } from 'react';
import { AlertCircle, LogOut, UserCheck } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { LoadingState, PreviewStateGate, SuccessBanner } from '../../components/ui';

export function PatientSignInPage() {
  const { state, signInPatient, signOutPatient, navigate, uiPreview, setUiPreview } =
    useHospital();
  const [mobile, setMobile] = useState(state.currentPatient?.mobile || '9876543210');
  const [name, setName] = useState(state.currentPatient?.name || 'Rohan Sharma');
  const [code, setCode] = useState('1234');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = mobile.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!code.trim()) {
      setError('Please enter any pretend verification code (e.g. 1234).');
      return;
    }

    setError('');
    setSubmitting(true);
    window.setTimeout(() => {
      signInPatient(digits, name);
      setSubmitting(false);
      navigate('patient', 'book');
    }, 350);
  };

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="Sign in unavailable"
    >
      <div className="stack-lg" style={{ maxWidth: '540px', margin: '0 auto' }}>
        <div>
          <h1>Patient Sign In</h1>
          <p style={{ margin: 0, color: '#4B5563' }}>
            Enter your mobile number and any pretend code to test booking, tokens, and consent.
          </p>
        </div>

        {state.currentPatient && (
          <SuccessBanner
            message={`Signed in as ${state.currentPatient.name} (${state.currentPatient.mobile})`}
          />
        )}

        {submitting ? (
          <LoadingState message="Verifying pretend code..." />
        ) : (
          <form className="card stack-md" onSubmit={handleSubmit} noValidate>
            {error && (
              <div className="banner-error" role="alert">
                <div className="row-wrap">
                  <AlertCircle size={20} aria-hidden="true" />
                  <span>{error}</span>
                </div>
              </div>
            )}

            <div className="form-field">
              <label htmlFor="patient-mobile" className="form-label">
                Mobile Number
              </label>
              <input
                id="patient-mobile"
                type="tel"
                className="form-input"
                placeholder="10-digit mobile number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
              <span className="form-hint">
                Use 9876543210 for pre-loaded demo appointments &amp; reports, or any 10-digit
                number.
              </span>
            </div>

            <div className="form-field">
              <label htmlFor="patient-name" className="form-label">
                Patient Name (Optional)
              </label>
              <input
                id="patient-name"
                type="text"
                className="form-input"
                placeholder="e.g. Rohan Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="patient-code" className="form-label">
                Pretend Verification Code
              </label>
              <input
                id="patient-code"
                type="text"
                className="form-input"
                placeholder="Enter any code, e.g. 1234"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
              <span className="form-hint">
                Prototype note: no SMS is sent — any non-empty code signs you in.
              </span>
            </div>

            <button type="submit" className="btn btn-primary btn-full-mobile">
              <UserCheck size={18} aria-hidden="true" />
              <span>Sign In &amp; Continue</span>
            </button>

            {state.currentPatient && (
              <div className="row-between" style={{ paddingTop: '0.5rem' }}>
                <button
                  type="button"
                  className="btn btn-subtle"
                  onClick={() => navigate('patient', 'appointments')}
                >
                  Go to My Appointments
                </button>
                <button
                  type="button"
                  className="btn btn-subtle"
                  onClick={signOutPatient}
                >
                  <LogOut size={18} aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </form>
        )}
      </div>
    </PreviewStateGate>
  );
}
