import { useEffect, useState } from 'react';
import { Mic, MicOff, PhoneOff, Stethoscope, Video, VideoOff } from 'lucide-react';
import { Appointment, Doctor } from '../types';

export function PretendCallModal({
  appointment,
  doctor,
  onClose,
  onOpenConsultation,
}: {
  appointment: Appointment | null;
  doctor?: Doctor;
  onClose: () => void;
  onOpenConsultation: (appointmentId: string) => void;
}) {
  const [seconds, setSeconds] = useState(0);
  const [muted, setMuted] = useState(false);
  const [videoOn, setVideoOn] = useState(true);

  useEffect(() => {
    if (!appointment) {
      setSeconds(0);
      return;
    }
    const timer = window.setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [appointment]);

  if (!appointment) return null;

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pretend-call-title"
    >
      <div className="modal-panel stack-md" style={{ borderColor: '#1D4ED8', borderWidth: '2px' }}>
        <div className="row-between">
          <div>
            <span
              style={{
                backgroundColor: '#15803D',
                color: '#FFFFFF',
                padding: '0.25rem 0.625rem',
                borderRadius: '999px',
                fontWeight: 600,
                display: 'inline-block',
                marginBottom: '0.5rem',
              }}
            >
              Pretend Call Connected • {mins}:{secs}
            </span>
            <h2 id="pretend-call-title">{appointment.patientName}</h2>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Token {appointment.tokenNumber} • {appointment.patientMobile}
            </p>
          </div>
        </div>

        <div
          className="section-offwhite stack-sm"
          style={{ textAlign: 'center', padding: '1.75rem 1rem' }}
        >
          <div
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              backgroundColor: '#1D4ED8',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto',
              fontSize: '1.5rem',
              fontWeight: 700,
            }}
          >
            {appointment.patientName.slice(0, 2).toUpperCase()}
          </div>
          <p style={{ margin: 0, fontWeight: 600 }}>
            {videoOn ? 'Simulated Audio + Video Consultation Active' : 'Camera Off — Audio Only'}
          </p>
          <p style={{ margin: 0, color: '#4B5563' }}>
            With {doctor?.name || 'Consulting Doctor'} ({doctor?.room || 'OPD'})
          </p>
          {appointment.reason && (
            <p style={{ margin: 0, color: '#1F2937' }}>
              <strong>Chief complaint:</strong> {appointment.reason}
            </p>
          )}
        </div>

        <div className="row-wrap" style={{ justifyContent: 'center' }}>
          <button
            type="button"
            className="btn btn-subtle"
            onClick={() => setMuted((m) => !m)}
          >
            {muted ? <MicOff size={18} /> : <Mic size={18} />}
            <span>{muted ? 'Unmute' : 'Mute'}</span>
          </button>

          <button
            type="button"
            className="btn btn-subtle"
            onClick={() => setVideoOn((v) => !v)}
          >
            {videoOn ? <Video size={18} /> : <VideoOff size={18} />}
            <span>{videoOn ? 'Camera On' : 'Camera Off'}</span>
          </button>
        </div>

        <div className="row-between" style={{ paddingTop: '0.5rem' }}>
          <button type="button" className="btn btn-danger" onClick={onClose}>
            <PhoneOff size={18} aria-hidden="true" />
            <span>End Call</span>
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onOpenConsultation(appointment.id)}
          >
            <Stethoscope size={18} aria-hidden="true" />
            <span>Open Consultation</span>
          </button>
        </div>
      </div>
    </div>
  );
}
