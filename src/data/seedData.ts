import { HospitalState } from '../types';

export function getRelativeDateISO(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatReadableDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getDayShortName(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString('en-US', { weekday: 'short' });
}

export const DEFAULT_SLOTS = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '02:00 PM',
  '02:30 PM',
  '03:00 PM',
  '04:00 PM',
];

export function createSeedState(): HospitalState {
  return {
    departments: [
      {
        id: 'dept-gen',
        name: 'General Medicine',
        description: 'Add your outpatient general medicine services and timings.',
        timings: 'Mon–Sat, 9:00 AM – 6:00 PM',
        floor: 'Ground Floor',
      },
      {
        id: 'dept-acu',
        name: 'Acupuncture',
        description: 'Add your acupuncture consultation overview and session details.',
        timings: 'Mon–Sat, 9:30 AM – 5:30 PM',
        floor: 'Integrative Wing',
      },
      {
        id: 'dept-ayu',
        name: 'Ayurveda',
        description: 'Add your Ayurvedic consultation services and guidance.',
        timings: 'Mon–Sat, 9:00 AM – 5:00 PM',
        floor: 'Integrative Wing',
      },
    ],
    doctors: [
      {
        id: 'doc-1',
        name: 'Primary Care Physician',
        departmentId: 'dept-gen',
        qualification: 'Add qualifications',
        experienceYears: 10,
        room: 'Room 101',
        availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        slots: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '02:00 PM', '03:00 PM'],
        bio: 'Replace with your doctor biography, registration details, and areas of practice.',
      },
      {
        id: 'doc-2',
        name: 'Acupuncture Specialist',
        departmentId: 'dept-acu',
        qualification: 'Add qualifications',
        experienceYears: 8,
        room: 'Room 102',
        availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        slots: ['09:30 AM', '10:30 AM', '11:30 AM', '02:00 PM', '03:00 PM'],
        bio: 'Replace with your acupuncture practitioner biography and focus areas.',
      },
      {
        id: 'doc-3',
        name: 'Ayurveda Physician',
        departmentId: 'dept-ayu',
        qualification: 'Add qualifications',
        experienceYears: 12,
        room: 'Room 103',
        availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        slots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:30 PM', '03:30 PM'],
        bio: 'Replace with your Ayurveda physician biography and consultation approach.',
      },
    ],
    appointments: [],
    appointmentRequests: [],
    prescriptions: [],
    reports: [],
    consentHistory: [],
    holidays: [],
    news: [],
    currentPatient: null,
    activeDoctorId: 'doc-1',
    nextTokenSeq: 101,
  };
}
