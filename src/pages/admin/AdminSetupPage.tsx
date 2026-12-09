import React, { useState } from 'react';
import {
  Building2,
  CalendarOff,
  Clock,
  Plus,
  Trash2,
  UserPlus,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import {
  ConfirmationDialog,
  EmptyState,
  PreviewStateGate,
  SuccessBanner,
} from '../../components/ui';
import { DEFAULT_SLOTS, formatReadableDate, getRelativeDateISO } from '../../data/seedData';
import { Holiday } from '../../types';

type AdminTab = 'staff' | 'departments' | 'schedules' | 'holidays';

const ALL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function AdminSetupPage() {
  const {
    state,
    addDoctor,
    addDepartment,
    updateDoctorSchedule,
    addHoliday,
    removeHoliday,
    uiPreview,
    setUiPreview,
  } = useHospital();

  const [tab, setTab] = useState<AdminTab>('staff');
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');

  // Add Doctor state
  const [docName, setDocName] = useState('');
  const [docDept, setDocDept] = useState(state.departments[0]?.id || '');
  const [docQual, setDocQual] = useState('MBBS, MD');
  const [docExp, setDocExp] = useState('7');
  const [docRoom, setDocRoom] = useState('OPD-115');
  const [docBio, setDocBio] = useState('');

  // Add Department state
  const [deptName, setDeptName] = useState('');
  const [deptDesc, setDeptDesc] = useState('');
  const [deptTimings, setDeptTimings] = useState('Mon–Sat, 9:00 AM – 5:00 PM');
  const [deptFloor, setDeptFloor] = useState('1st Floor, Wing B');

  // Schedule editor state
  const [schedDocId, setSchedDocId] = useState(state.doctors[0]?.id || '');
  const selectedSchedDoc = state.doctors.find((d) => d.id === schedDocId);
  const [editDays, setEditDays] = useState<string[]>(
    selectedSchedDoc?.availableDays || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  );
  const [editSlots, setEditSlots] = useState<string[]>(
    selectedSchedDoc?.slots || DEFAULT_SLOTS.slice(0, 6)
  );
  const [newSlotInput, setNewSlotInput] = useState('');

  // Holiday state
  const [holidayDate, setHolidayDate] = useState(getRelativeDateISO(3));
  const [holidayLabel, setHolidayLabel] = useState('');
  const [deleteHolidayTarget, setDeleteHolidayTarget] = useState<Holiday | null>(null);

  const handleSelectSchedDoc = (id: string) => {
    setSchedDocId(id);
    const doc = state.doctors.find((d) => d.id === id);
    if (doc) {
      setEditDays(doc.availableDays);
      setEditSlots(doc.slots);
    }
  };

  const handleAddDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim() || !docDept) {
      setError('Doctor name and department are required.');
      return;
    }
    setError('');
    const created = addDoctor({
      name: docName.trim().startsWith('Dr.') ? docName.trim() : `Dr. ${docName.trim()}`,
      departmentId: docDept,
      qualification: docQual.trim() || 'MBBS, MD',
      experienceYears: Math.max(1, Number(docExp) || 5),
      room: docRoom.trim() || 'OPD-120',
      availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      slots: ['09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '02:30 PM', '03:00 PM'],
      bio: docBio.trim() || 'Consultant specialist available for outpatient appointments.',
    });
    setFeedback(`Added ${created.name} (${created.room}). Now bookable in Patient & Doctors pages.`);
    setDocName('');
    setDocBio('');
  };

  const handleAddDepartment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deptName.trim()) {
      setError('Department name is required.');
      return;
    }
    setError('');
    const created = addDepartment({
      name: deptName.trim(),
      description: deptDesc.trim() || 'Specialized outpatient consultation services.',
      timings: deptTimings.trim() || 'Mon–Sat, 9:00 AM – 5:00 PM',
      floor: deptFloor.trim() || '1st Floor',
    });
    setFeedback(`Added department "${created.name}".`);
    setDeptName('');
    setDeptDesc('');
  };

  const toggleDay = (day: string) => {
    setEditDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const toggleSlot = (slot: string) => {
    setEditSlots((prev) =>
      prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot]
    );
  };

  const handleAddCustomSlot = () => {
    const clean = newSlotInput.trim().toUpperCase();
    if (!clean) return;
    if (!editSlots.includes(clean)) {
      setEditSlots((prev) => [...prev, clean]);
    }
    setNewSlotInput('');
  };

  const handleSaveSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schedDocId) return;
    updateDoctorSchedule(schedDocId, editDays, editSlots);
    setFeedback(`Updated available days & slots for ${selectedSchedDoc?.name || 'doctor'}.`);
  };

  const handleAddHoliday = (e: React.FormEvent) => {
    e.preventDefault();
    if (!holidayDate || !holidayLabel.trim()) {
      setError('Please pick a date and enter a holiday reason.');
      return;
    }
    setError('');
    addHoliday(holidayDate, holidayLabel.trim());
    setFeedback(
      `Holiday set for ${formatReadableDate(holidayDate)} (${holidayLabel.trim()}). Booking slots on this date are now blocked.`
    );
    setHolidayLabel('');
  };

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="Admin configuration unavailable"
    >
      <div className="stack-lg">
        <div>
          <h1>Admin Setup</h1>
          <p style={{ margin: 0, color: '#4B5563' }}>
            Add doctors, manage departments, configure OPD time slots, and declare holidays.
          </p>
        </div>

        {feedback && <SuccessBanner message={feedback} onDismiss={() => setFeedback('')} />}
        {error && (
          <div className="banner-error" role="alert">
            <span>{error}</span>
          </div>
        )}

        {/* Section Tabs */}
        <div className="tabs-row" role="tablist" aria-label="Admin setup sections">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'staff'}
            className={`tab-btn ${tab === 'staff' ? 'active' : ''}`}
            onClick={() => {
              setTab('staff');
              setError('');
            }}
          >
            <UserPlus size={18} aria-hidden="true" />
            <span>Staff / Doctors ({state.doctors.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'departments'}
            className={`tab-btn ${tab === 'departments' ? 'active' : ''}`}
            onClick={() => {
              setTab('departments');
              setError('');
            }}
          >
            <Building2 size={18} aria-hidden="true" />
            <span>Departments ({state.departments.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'schedules'}
            className={`tab-btn ${tab === 'schedules' ? 'active' : ''}`}
            onClick={() => {
              setTab('schedules');
              setError('');
            }}
          >
            <Clock size={18} aria-hidden="true" />
            <span>Slots &amp; Schedules</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'holidays'}
            className={`tab-btn ${tab === 'holidays' ? 'active' : ''}`}
            onClick={() => {
              setTab('holidays');
              setError('');
            }}
          >
            <CalendarOff size={18} aria-hidden="true" />
            <span>Holidays ({state.holidays.length})</span>
          </button>
        </div>

        {/* TAB 1: STAFF / DOCTORS */}
        {tab === 'staff' && (
          <div className="stack-lg">
            <form className="card stack-md" onSubmit={handleAddDoctor}>
              <h2 style={{ margin: 0 }}>Add a Doctor</h2>
              <div className="grid-cards">
                <div className="form-field">
                  <label htmlFor="admin-doc-name" className="form-label">
                    Doctor Name
                  </label>
                  <input
                    id="admin-doc-name"
                    type="text"
                    className="form-input"
                    placeholder="e.g. Dr. Siddharth Bose"
                    value={docName}
                    onChange={(e) => setDocName(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="admin-doc-dept" className="form-label">
                    Department
                  </label>
                  <select
                    id="admin-doc-dept"
                    className="form-select"
                    value={docDept}
                    onChange={(e) => setDocDept(e.target.value)}
                  >
                    {state.departments.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="admin-doc-qual" className="form-label">
                    Qualification
                  </label>
                  <input
                    id="admin-doc-qual"
                    type="text"
                    className="form-input"
                    value={docQual}
                    onChange={(e) => setDocQual(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="admin-doc-room" className="form-label">
                    OPD Room &amp; Experience (yrs)
                  </label>
                  <div className="row-wrap">
                    <input
                      id="admin-doc-room"
                      type="text"
                      className="form-input"
                      style={{ flex: 1 }}
                      value={docRoom}
                      onChange={(e) => setDocRoom(e.target.value)}
                    />
                    <input
                      aria-label="Experience years"
                      type="number"
                      className="form-input"
                      style={{ width: '96px' }}
                      value={docExp}
                      onChange={(e) => setDocExp(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="admin-doc-bio" className="form-label">
                  Short Profile Bio
                </label>
                <input
                  id="admin-doc-bio"
                  type="text"
                  className="form-input"
                  placeholder="Clinical focus areas"
                  value={docBio}
                  onChange={(e) => setDocBio(e.target.value)}
                />
              </div>

              <div>
                <button type="submit" className="btn btn-primary btn-full-mobile">
                  <UserPlus size={18} aria-hidden="true" />
                  <span>Add Doctor to Hospital</span>
                </button>
              </div>
            </form>

            <div className="stack-sm">
              <h2>Active Doctors ({state.doctors.length})</h2>
              <div className="grid-cards">
                {state.doctors.map((d) => (
                  <div key={d.id} className="card stack-sm">
                    <div className="row-between">
                      <strong>{d.name}</strong>
                      <span>{d.room}</span>
                    </div>
                    <p style={{ margin: 0, color: '#1D4ED8', fontWeight: 600 }}>
                      {state.departments.find((dep) => dep.id === d.departmentId)?.name}
                    </p>
                    <p style={{ margin: 0, color: '#4B5563' }}>
                      {d.qualification} • {d.slots.length} daily slots
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DEPARTMENTS */}
        {tab === 'departments' && (
          <div className="stack-lg">
            <form className="card stack-md" onSubmit={handleAddDepartment}>
              <h2 style={{ margin: 0 }}>Add a Department</h2>
              <div className="grid-cards">
                <div className="form-field">
                  <label htmlFor="admin-dept-name" className="form-label">
                    Department Name
                  </label>
                  <input
                    id="admin-dept-name"
                    type="text"
                    className="form-input"
                    placeholder="e.g. ENT & Head Neck"
                    value={deptName}
                    onChange={(e) => setDeptName(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="admin-dept-floor" className="form-label">
                    Floor / Wing
                  </label>
                  <input
                    id="admin-dept-floor"
                    type="text"
                    className="form-input"
                    value={deptFloor}
                    onChange={(e) => setDeptFloor(e.target.value)}
                  />
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="admin-dept-timings" className="form-label">
                  OPD Timings
                </label>
                <input
                  id="admin-dept-timings"
                  type="text"
                  className="form-input"
                  value={deptTimings}
                  onChange={(e) => setDeptTimings(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="admin-dept-desc" className="form-label">
                  Description
                </label>
                <input
                  id="admin-dept-desc"
                  type="text"
                  className="form-input"
                  placeholder="Services covered in this department"
                  value={deptDesc}
                  onChange={(e) => setDeptDesc(e.target.value)}
                />
              </div>
              <div>
                <button type="submit" className="btn btn-primary btn-full-mobile">
                  <Plus size={18} aria-hidden="true" />
                  <span>Add Department</span>
                </button>
              </div>
            </form>

            <div className="grid-cards">
              {state.departments.map((dept) => (
                <div key={dept.id} className="card stack-sm">
                  <h3 style={{ color: '#1D4ED8', margin: 0 }}>{dept.name}</h3>
                  <p style={{ margin: 0 }}>{dept.description}</p>
                  <p style={{ margin: 0, color: '#4B5563' }}>
                    {dept.timings} • {dept.floor}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: SCHEDULES & SLOTS */}
        {tab === 'schedules' && (
          <form className="card stack-md" onSubmit={handleSaveSchedule}>
            <h2 style={{ margin: 0 }}>Set Doctor Days &amp; Slots</h2>

            <div className="form-field">
              <label htmlFor="sched-doc-select" className="form-label">
                Select Doctor
              </label>
              <select
                id="sched-doc-select"
                className="form-select"
                value={schedDocId}
                onChange={(e) => handleSelectSchedDoc(e.target.value)}
              >
                {state.doctors.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.room})
                  </option>
                ))}
              </select>
            </div>

            <div className="stack-sm">
              <span className="form-label">Available Days</span>
              <div className="row-wrap">
                {ALL_DAYS.map((day) => {
                  const active = editDays.includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      className={`role-pill ${active ? 'active' : ''}`}
                      onClick={() => toggleDay(day)}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="stack-sm">
              <span className="form-label">Active Consultation Slots</span>
              <div className="slot-grid">
                {Array.from(new Set([...DEFAULT_SLOTS, ...editSlots])).map((s) => {
                  const active = editSlots.includes(s);
                  return (
                    <button
                      key={s}
                      type="button"
                      className={`slot-btn ${active ? 'selected' : ''}`}
                      onClick={() => toggleSlot(s)}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>

              <div className="row-wrap" style={{ paddingTop: '0.5rem' }}>
                <input
                  type="text"
                  className="form-input"
                  style={{ maxWidth: '220px' }}
                  placeholder="Add custom slot (e.g. 05:00 PM)"
                  value={newSlotInput}
                  onChange={(e) => setNewSlotInput(e.target.value)}
                  aria-label="Custom slot time"
                />
                <button
                  type="button"
                  className="btn btn-subtle"
                  onClick={handleAddCustomSlot}
                >
                  Add Custom Slot
                </button>
              </div>
            </div>

            <div>
              <button type="submit" className="btn btn-primary btn-full-mobile">
                Save Doctor Schedule
              </button>
            </div>
          </form>
        )}

        {/* TAB 4: HOLIDAYS */}
        {tab === 'holidays' && (
          <div className="stack-lg">
            <form className="card stack-md" onSubmit={handleAddHoliday}>
              <h2 style={{ margin: 0 }}>Set Hospital Holiday</h2>
              <div className="grid-cards">
                <div className="form-field">
                  <label htmlFor="holiday-date" className="form-label">
                    Holiday Date
                  </label>
                  <input
                    id="holiday-date"
                    type="date"
                    className="form-input"
                    value={holidayDate}
                    onChange={(e) => setHolidayDate(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="holiday-label" className="form-label">
                    Holiday Reason / Title
                  </label>
                  <input
                    id="holiday-label"
                    type="text"
                    className="form-input"
                    placeholder="e.g. Republic Day / OPD Closed"
                    value={holidayLabel}
                    onChange={(e) => setHolidayLabel(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <button type="submit" className="btn btn-primary btn-full-mobile">
                  <CalendarOff size={18} aria-hidden="true" />
                  <span>Add Holiday</span>
                </button>
              </div>
            </form>

            {state.holidays.length === 0 ? (
              <EmptyState
                title="No holidays set"
                description="All upcoming dates are open for OPD bookings."
              />
            ) : (
              <div className="stack-sm">
                <h2>Configured Holidays</h2>
                {state.holidays.map((hol) => (
                  <div key={hol.id} className="card row-between">
                    <div>
                      <strong>{formatReadableDate(hol.date)}</strong>
                      <p style={{ margin: 0, color: '#4B5563' }}>{hol.label}</p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-subtle"
                      style={{ color: '#B91C1C', borderColor: '#B91C1C' }}
                      onClick={() => setDeleteHolidayTarget(hol)}
                    >
                      <Trash2 size={18} aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <ConfirmationDialog
          open={Boolean(deleteHolidayTarget)}
          title="Delete hospital holiday?"
          message={
            deleteHolidayTarget
              ? `Remove holiday on ${formatReadableDate(deleteHolidayTarget.date)} (${deleteHolidayTarget.label})? Slots on that date will reopen.`
              : ''
          }
          confirmLabel="Delete Holiday"
          confirmVariant="danger"
          onConfirm={() => {
            if (!deleteHolidayTarget) return;
            removeHoliday(deleteHolidayTarget.id);
            setFeedback(`Removed holiday on ${formatReadableDate(deleteHolidayTarget.date)}.`);
            setDeleteHolidayTarget(null);
          }}
          onCancel={() => setDeleteHolidayTarget(null)}
        />
      </div>
    </PreviewStateGate>
  );
}
