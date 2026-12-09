import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Inbox,
  Lock,
  Package,
  RefreshCw,
  ShieldCheck,
  ShieldOff,
  Stethoscope,
  Ticket,
  Upload,
  User,
  XCircle,
} from 'lucide-react';
import { Appointment, Department, Doctor, Holiday, UiStatePreview } from '../types';
import { formatReadableDate, getDayShortName, getRelativeDateISO } from '../data/seedData';

export type BadgeStatus =
  | 'Confirmed'
  | 'Completed'
  | 'Dispensed'
  | 'Consented'
  | 'Published'
  | 'Waiting'
  | 'In Consultation'
  | 'Pending Consent'
  | 'Preparing'
  | 'New'
  | 'Notice'
  | 'Cancelled'
  | 'Patient-Only'
  | 'Error';

export function StatusBadge({ status }: { status: BadgeStatus }) {
  let colorClass = 'status-yellow';
  let Icon = Clock;

  switch (status) {
    case 'Confirmed':
    case 'Completed':
    case 'Dispensed':
    case 'Consented':
    case 'Published':
      colorClass = 'status-green';
      Icon = status === 'Consented' ? ShieldCheck : CheckCircle2;
      break;
    case 'Waiting':
    case 'In Consultation':
    case 'Pending Consent':
    case 'Preparing':
    case 'New':
    case 'Notice':
      colorClass = 'status-yellow';
      Icon =
        status === 'Preparing'
          ? Package
          : status === 'New'
            ? Inbox
            : status === 'Notice'
              ? AlertCircle
              : Clock;
      break;
    case 'Cancelled':
    case 'Error':
      colorClass = 'status-red';
      Icon = status === 'Error' ? AlertCircle : XCircle;
      break;
    case 'Patient-Only':
      colorClass = 'status-red';
      Icon = ShieldOff;
      break;
  }

  return (
    <span className={`status-badge ${colorClass}`} role="status">
      <Icon size={16} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export function DoctorCard({
  doctor,
  departmentName,
  actionLabel,
  onAction,
  selected,
  actionVariant = 'secondary',
}: {
  doctor: Doctor;
  departmentName: string;
  actionLabel?: string;
  onAction?: () => void;
  selected?: boolean;
  actionVariant?: 'primary' | 'secondary';
}) {
  return (
    <article
      className="card stack-sm"
      style={
        selected
          ? { borderColor: '#1D4ED8', borderWidth: '2px', backgroundColor: '#F7F9FC' }
          : undefined
      }
    >
      <div className="row-between">
        <div>
          <h3>{doctor.name}</h3>
          <p style={{ color: '#1D4ED8', fontWeight: 600, marginBottom: '0.25rem' }}>
            {departmentName}
          </p>
        </div>
        <span
          style={{
            backgroundColor: '#F7F9FC',
            border: '1px solid #D1D5DB',
            borderRadius: '8px',
            padding: '0.25rem 0.625rem',
            fontWeight: 600,
          }}
        >
          {doctor.room}
        </span>
      </div>

      <p style={{ color: '#4B5563', marginBottom: '0.25rem' }}>
        {doctor.qualification} • {doctor.experienceYears} yrs experience
      </p>
      <p style={{ marginBottom: '0.25rem' }}>{doctor.bio}</p>
      <p style={{ color: '#4B5563', marginBottom: '0.5rem' }}>
        <strong>Available:</strong> {doctor.availableDays.join(', ')}
      </p>

      {actionLabel && onAction && (
        <div>
          <button
            type="button"
            className={`btn ${actionVariant === 'primary' ? 'btn-primary' : 'btn-secondary'} btn-full-mobile`}
            onClick={onAction}
          >
            <Stethoscope size={18} aria-hidden="true" />
            <span>{actionLabel}</span>
          </button>
        </div>
      )}
    </article>
  );
}

export function DateStrip({
  selectedDate,
  onSelectDate,
  holidays,
  availableDays,
}: {
  selectedDate: string;
  onSelectDate: (isoDate: string) => void;
  holidays: Holiday[];
  availableDays?: string[];
}) {
  const days = Array.from({ length: 7 }, (_, i) => {
    const iso = getRelativeDateISO(i);
    const shortDay = getDayShortName(iso);
    const dateNum = iso.split('-')[2];
    const monthLabel = new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', {
      month: 'short',
    });
    const holiday = holidays.find((h) => h.date === iso);
    const unavailable = availableDays ? !availableDays.includes(shortDay) : false;

    return {
      iso,
      label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : shortDay,
      sub: `${dateNum} ${monthLabel}`,
      holiday,
      unavailable,
    };
  });

  return (
    <div className="stack-sm">
      <div className="date-strip" role="listbox" aria-label="Select appointment date">
        {days.map((d) => {
          const isSelected = selectedDate === d.iso;
          const isBlocked = Boolean(d.holiday) || d.unavailable;
          return (
            <button
              key={d.iso}
              type="button"
              role="option"
              aria-selected={isSelected}
              className={`date-chip ${isSelected ? 'selected' : ''} ${isBlocked && !isSelected ? 'holiday' : ''}`}
              onClick={() => onSelectDate(d.iso)}
              title={d.holiday ? `Holiday: ${d.holiday.label}` : d.unavailable ? 'Doctor off day' : d.iso}
            >
              <span>{d.label}</span>
              <span style={{ fontSize: '0.875rem', opacity: isSelected ? 0.95 : 0.85 }}>{d.sub}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function SlotGrid({
  slots,
  selectedSlot,
  onSelectSlot,
  isTaken,
  holiday,
  doctorAvailableOnDay,
}: {
  slots: string[];
  selectedSlot: string | null;
  onSelectSlot: (slot: string) => void;
  isTaken: (slot: string) => boolean;
  holiday?: Holiday;
  doctorAvailableOnDay: boolean;
}) {
  if (holiday) {
    return (
      <div className="banner-warning" role="alert">
        <AlertCircle size={20} aria-hidden="true" />
        <span>
          Hospital Holiday ({holiday.label}). Please choose another date.
        </span>
      </div>
    );
  }

  if (!doctorAvailableOnDay) {
    return (
      <EmptyState
        title="Doctor not scheduled on this day"
        description="Please pick another highlighted date from the date strip above."
      />
    );
  }

  if (slots.length === 0) {
    return (
      <EmptyState
        title="No slots configured"
        description="Admin has not added consultation slots for this doctor yet."
      />
    );
  }

  return (
    <div className="stack-sm">
      <div className="row-wrap" style={{ fontSize: '0.9375rem', color: '#4B5563' }}>
        <span>Legend:</span>
        <span>⬜ Open</span>
        <span style={{ color: '#1D4ED8', fontWeight: 600 }}>🟦 Selected</span>
        <span style={{ color: '#6B7280', fontWeight: 600 }}>⬛ Taken</span>
      </div>
      <div className="slot-grid" role="group" aria-label="Time slots">
        {slots.map((slot) => {
          const taken = isTaken(slot);
          const selected = selectedSlot === slot && !taken;
          return (
            <button
              key={slot}
              type="button"
              disabled={taken}
              aria-pressed={selected}
              className={`slot-btn ${selected ? 'selected' : ''} ${taken ? 'taken' : ''}`}
              onClick={() => onSelectSlot(slot)}
            >
              {taken ? <Lock size={16} aria-hidden="true" /> : <Clock size={16} aria-hidden="true" />}
              <span>{slot}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function TokenCard({
  appointment,
  doctor,
  department,
  highlight,
}: {
  appointment: Appointment;
  doctor?: Doctor;
  department?: Department;
  highlight?: boolean;
}) {
  return (
    <div
      className="token-card"
      style={highlight ? { borderColor: '#15803D', backgroundColor: '#FFFFFF' } : undefined}
    >
      <div className="row-between">
        <div className="token-number-box">
          <Ticket size={22} aria-hidden="true" />
          <span>Token {appointment.tokenNumber}</span>
        </div>
        <StatusBadge status={appointment.status} />
      </div>

      <div className="stack-sm">
        <p style={{ margin: 0 }}>
          <strong>Patient:</strong> {appointment.patientName} ({appointment.patientMobile})
        </p>
        <p style={{ margin: 0 }}>
          <strong>Doctor:</strong> {doctor?.name || 'Assigned Doctor'} •{' '}
          {department?.name || 'Department'} ({doctor?.room || 'OPD'})
        </p>
        <p style={{ margin: 0 }}>
          <strong>When:</strong> {formatReadableDate(appointment.date)} at {appointment.slot} ({appointment.type})
        </p>
        {appointment.reason && (
          <p style={{ margin: 0, color: '#4B5563' }}>
            <strong>Visit note:</strong> {appointment.reason}
          </p>
        )}
      </div>
    </div>
  );
}

export interface QueueRowAction {
  label: string;
  variant?: 'primary' | 'secondary' | 'subtle' | 'danger';
  onClick: (apt: Appointment) => void;
  disabled?: (apt: Appointment) => boolean;
}

export function QueueTable({
  appointments,
  doctors,
  departments,
  actions,
}: {
  appointments: Appointment[];
  doctors: Doctor[];
  departments: Department[];
  actions?: QueueRowAction[];
}) {
  if (appointments.length === 0) {
    return (
      <EmptyState
        title="No appointments in this queue"
        description="There are no tokens matching the current filter."
      />
    );
  }

  return (
    <>
      {/* Mobile cards */}
      <div className="queue-mobile-list">
        {appointments.map((apt) => {
          const doc = doctors.find((d) => d.id === apt.doctorId);
          const dept = departments.find((d) => d.id === apt.departmentId);
          return (
            <div key={apt.id} className="card stack-sm">
              <div className="row-between">
                <strong style={{ fontSize: '1.125rem', color: '#1D4ED8' }}>
                  {apt.tokenNumber}
                </strong>
                <StatusBadge status={apt.status} />
              </div>
              <p style={{ margin: 0 }}>
                <User size={16} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
                <strong>{apt.patientName}</strong> ({apt.patientMobile})
              </p>
              <p style={{ margin: 0, color: '#4B5563' }}>
                {doc?.name || 'Doctor'} • {dept?.name || 'Dept'}
              </p>
              <p style={{ margin: 0, color: '#4B5563' }}>
                <Calendar size={16} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
                {formatReadableDate(apt.date)} • {apt.slot} ({apt.type})
              </p>
              {actions && actions.length > 0 && (
                <div className="row-wrap" style={{ paddingTop: '0.25rem' }}>
                  {actions.map((act) => (
                    <button
                      key={act.label}
                      type="button"
                      disabled={act.disabled?.(apt)}
                      className={`btn btn-${act.variant || 'subtle'}`}
                      onClick={() => act.onClick(apt)}
                    >
                      {act.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop striped table */}
      <div className="queue-table-wrap">
        <table className="queue-table">
          <thead>
            <tr>
              <th>Token</th>
              <th>Patient</th>
              <th>Doctor &amp; Dept</th>
              <th>Date &amp; Slot</th>
              <th>Type</th>
              <th>Status</th>
              {actions && actions.length > 0 && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {appointments.map((apt) => {
              const doc = doctors.find((d) => d.id === apt.doctorId);
              const dept = departments.find((d) => d.id === apt.departmentId);
              return (
                <tr key={apt.id}>
                  <td>
                    <strong style={{ color: '#1D4ED8' }}>{apt.tokenNumber}</strong>
                  </td>
                  <td>
                    <div>
                      <strong>{apt.patientName}</strong>
                    </div>
                    <div style={{ color: '#4B5563' }}>{apt.patientMobile}</div>
                  </td>
                  <td>
                    <div>{doc?.name || 'Doctor'}</div>
                    <div style={{ color: '#4B5563' }}>{dept?.name || 'Department'}</div>
                  </td>
                  <td>
                    <div>{formatReadableDate(apt.date)}</div>
                    <div style={{ color: '#4B5563' }}>{apt.slot}</div>
                  </td>
                  <td>{apt.type}</td>
                  <td>
                    <StatusBadge status={apt.status} />
                  </td>
                  {actions && actions.length > 0 && (
                    <td>
                      <div className="row-wrap">
                        {actions.map((act) => (
                          <button
                            key={act.label}
                            type="button"
                            disabled={act.disabled?.(apt)}
                            className={`btn btn-${act.variant || 'subtle'}`}
                            onClick={() => act.onClick(apt)}
                          >
                            {act.label}
                          </button>
                        ))}
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export function UploadBox({
  uploadedFile,
  onFileSelected,
  onClear,
}: {
  uploadedFile: { title: string; fileName: string; summary: string } | null;
  onFileSelected: (file: { title: string; fileName: string; summary: string }) => void;
  onClear: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [customTitle, setCustomTitle] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onFileSelected({
      title: customTitle.trim() || file.name.replace(/\.[^.]+$/, ''),
      fileName: file.name,
      summary: `Pretend diagnostic report attached during consultation (${Math.max(12, Math.round(file.size / 1024))} KB).`,
    });
  };

  const attachSample = () => {
    onFileSelected({
      title: customTitle.trim() || 'Point-of-Care Blood Sugar & Vitals Sheet',
      fileName: 'poc_vitals_sample.pdf',
      summary: 'Random Blood Sugar: 112 mg/dL, SpO2: 99%, Temp: 98.8°F. Simulated upload attached.',
    });
  };

  return (
    <div className="upload-box">
      <Upload size={28} color="#1D4ED8" aria-hidden="true" />
      <div className="stack-sm" style={{ width: '100%', maxWidth: '420px' }}>
        <strong>Pretend Report Upload Box</strong>
        <p style={{ color: '#4B5563', margin: 0 }}>
          Attach a sample PDF/image or pick a local file (stored in prototype memory only).
        </p>
        <input
          type="text"
          className="form-input"
          placeholder="Optional report title (e.g. ECG / Blood Panel)"
          value={customTitle}
          onChange={(e) => setCustomTitle(e.target.value)}
          aria-label="Report title"
        />
        <input
          ref={inputRef}
          type="file"
          style={{ display: 'none' }}
          accept=".pdf,.png,.jpg,.jpeg,.txt"
          onChange={handleFileChange}
        />
        <div className="row-wrap" style={{ justifyContent: 'center' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => inputRef.current?.click()}
          >
            <Upload size={18} aria-hidden="true" />
            <span>Choose File</span>
          </button>
          <button type="button" className="btn btn-subtle" onClick={attachSample}>
            <FileText size={18} aria-hidden="true" />
            <span>Attach Sample Report</span>
          </button>
        </div>
      </div>

      {uploadedFile && (
        <div
          className="card"
          style={{ width: '100%', textAlign: 'left', borderColor: '#15803D' }}
        >
          <div className="row-between">
            <div>
              <strong>{uploadedFile.title}</strong>
              <p style={{ margin: 0, color: '#4B5563' }}>{uploadedFile.fileName}</p>
            </div>
            <button type="button" className="btn btn-subtle" onClick={onClear}>
              Remove
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function ConfirmationDialog({
  open,
  title,
  message,
  confirmLabel,
  confirmVariant = 'danger',
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  confirmVariant?: 'primary' | 'danger';
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="confirm-dialog-title">
      <div className="modal-panel stack-md">
        <h2 id="confirm-dialog-title">{title}</h2>
        <p style={{ margin: 0 }}>{message}</p>
        <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-subtle" onClick={onCancel}>
            Keep / Back
          </button>
          <button
            type="button"
            className={`btn ${confirmVariant === 'danger' ? 'btn-danger' : 'btn-primary'}`}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="state-box">
      <Inbox size={32} color="#1D4ED8" aria-hidden="true" />
      <h3 style={{ margin: 0 }}>{title}</h3>
      <p style={{ margin: 0, color: '#4B5563', maxWidth: '460px' }}>{description}</p>
      {actionLabel && onAction && (
        <button type="button" className="btn btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function LoadingState({ message = 'Loading screen data...' }: { message?: string }) {
  return (
    <div className="state-box" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <h3 style={{ margin: 0 }}>{message}</h3>
      <p style={{ margin: 0, color: '#4B5563' }}>Please wait a moment.</p>
    </div>
  );
}

export function ErrorState({
  title = 'Something went wrong',
  description = 'Simulated error state: could not reach prototype service. Please try again.',
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="stack-md">
      <div className="banner-error" role="alert">
        <div className="row-wrap">
          <AlertCircle size={22} aria-hidden="true" />
          <strong>{title}</strong>
        </div>
        <StatusBadge status="Error" />
      </div>
      <div className="state-box">
        <p style={{ margin: 0 }}>{description}</p>
        {onRetry && (
          <button type="button" className="btn btn-primary" onClick={onRetry}>
            <RefreshCw size={18} aria-hidden="true" />
            <span>Retry</span>
          </button>
        )}
      </div>
    </div>
  );
}

export function SuccessBanner({
  message,
  onDismiss,
}: {
  message: string;
  onDismiss?: () => void;
}) {
  return (
    <div className="banner-success" role="status">
      <div className="row-wrap">
        <CheckCircle2 size={20} aria-hidden="true" />
        <strong>{message}</strong>
      </div>
      {onDismiss && (
        <button
          type="button"
          className="btn btn-subtle"
          onClick={onDismiss}
          style={{ minHeight: '44px' }}
        >
          Dismiss
        </button>
      )}
    </div>
  );
}

export function PreviewStateGate({
  uiPreview,
  onResetPreview,
  emptyTitle,
  children,
}: {
  uiPreview: UiStatePreview;
  onResetPreview: () => void;
  emptyTitle?: string;
  children: React.ReactNode;
}) {
  if (uiPreview === 'loading') {
    return <LoadingState message="Simulated Loading Screen..." />;
  }
  if (uiPreview === 'error') {
    return (
      <ErrorState
        title="Simulated Error Screen"
        description="This previews how network or booking failures appear in red (#B91C1C) with a retry button."
        onRetry={onResetPreview}
      />
    );
  }
  if (uiPreview === 'empty') {
    return (
      <EmptyState
        title={emptyTitle || 'Simulated Empty Screen'}
        description="This previews how a screen looks when there are no records to display yet."
        actionLabel="Return to Normal Data"
        onAction={onResetPreview}
      />
    );
  }
  return <>{children}</>;
}
