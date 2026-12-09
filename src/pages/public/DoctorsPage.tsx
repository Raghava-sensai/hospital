import { useState } from 'react';
import { CalendarCheck, Search, User } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { DoctorCard, EmptyState, PreviewStateGate } from '../../components/ui';

export function DoctorsPage() {
  const {
    state,
    navigate,
    openDoctorProfile,
    setSelectedDoctorFilter,
    uiPreview,
    setUiPreview,
  } = useHospital();
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDoctors = state.doctors.filter((doc) => {
    const matchesDept = departmentFilter === 'all' || doc.departmentId === departmentFilter;
    const q = searchQuery.trim().toLowerCase();
    const deptName =
      state.departments.find((d) => d.id === doc.departmentId)?.name.toLowerCase() || '';
    const matchesSearch =
      !q ||
      doc.name.toLowerCase().includes(q) ||
      doc.qualification.toLowerCase().includes(q) ||
      deptName.includes(q);
    return matchesDept && matchesSearch;
  });

  const handleBookDoctor = (doctorId: string) => {
    setSelectedDoctorFilter(doctorId);
    navigate('patient', state.currentPatient ? 'book' : 'signin');
  };

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="No doctors found"
    >
      <div className="stack-lg">
        <div className="row-between">
          <div>
            <h1>Our Doctors</h1>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Search by department, inspect practitioner profiles, or select a doctor to book.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-full-mobile"
            onClick={() => {
              setSelectedDoctorFilter(null);
              navigate('patient', state.currentPatient ? 'book' : 'signin');
            }}
          >
            <CalendarCheck size={18} aria-hidden="true" />
            <span>Book Any Doctor</span>
          </button>
        </div>

        {/* Search & Department Filter */}
        <section className="section-offwhite grid-cards">
          <div className="form-field">
            <label htmlFor="doc-dept-filter" className="form-label">
              Filter by Department
            </label>
            <select
              id="doc-dept-filter"
              className="form-select"
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
            >
              <option value="all">All Departments ({state.doctors.length})</option>
              {state.departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="doc-search" className="form-label">
              Search Doctor or Specialty
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="doc-search"
                type="text"
                className="form-input"
                placeholder="e.g. Dr. Ananya, Acupuncture, Ayurveda..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
              />
              <Search
                size={18}
                color="#4B5563"
                aria-hidden="true"
                style={{ position: 'absolute', left: '0.75rem', top: '13px' }}
              />
            </div>
          </div>
        </section>

        {filteredDoctors.length === 0 ? (
          <EmptyState
            title="No matching doctors"
            description="Try clearing your search text or selecting All Departments."
            actionLabel="Show All Doctors"
            onAction={() => {
              setDepartmentFilter('all');
              setSearchQuery('');
            }}
          />
        ) : (
          <div className="grid-cards">
            {filteredDoctors.map((doc) => {
              const deptName =
                state.departments.find((d) => d.id === doc.departmentId)?.name || 'OPD';
              return (
                <div key={doc.id} className="stack-sm">
                  <DoctorCard
                    doctor={doc}
                    departmentName={deptName}
                    actionLabel="Select for Booking"
                    onAction={() => handleBookDoctor(doc.id)}
                  />
                  <div>
                    <button
                      type="button"
                      className="btn btn-subtle"
                      onClick={() => openDoctorProfile(doc.id)}
                    >
                      <User size={18} aria-hidden="true" />
                      <span>View Full Doctor Profile</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </PreviewStateGate>
  );
}
