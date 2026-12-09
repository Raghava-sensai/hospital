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
  const today = getRelativeDateISO(0);
  const tomorrow = getRelativeDateISO(1);
  const dayAfter = getRelativeDateISO(2);
  const holidayDate = getRelativeDateISO(4);

  return {
    departments: [
      {
        id: 'dept-gen',
        name: 'General Medicine',
        description: 'Primary consultations, fever clinic, chronic care & health checkups.',
        timings: 'Mon–Sat, 8:30 AM – 6:00 PM',
        floor: 'Ground Floor, Wing A',
      },
      {
        id: 'dept-cardio',
        name: 'Cardiology',
        description: 'Heart health, ECG screening, blood pressure & lipid management.',
        timings: 'Mon–Fri, 9:00 AM – 4:30 PM',
        floor: '2nd Floor, Wing B',
      },
      {
        id: 'dept-peds',
        name: 'Pediatrics',
        description: 'Child wellness, vaccinations, growth monitoring & acute care.',
        timings: 'Mon–Sat, 9:00 AM – 5:00 PM',
        floor: '1st Floor, Wing A',
      },
      {
        id: 'dept-ortho',
        name: 'Orthopedics',
        description: 'Joint pain, sports injuries, fracture care & physiotherapy advice.',
        timings: 'Tue–Sat, 10:00 AM – 5:00 PM',
        floor: '1st Floor, Wing C',
      },
      {
        id: 'dept-derm',
        name: 'Dermatology',
        description: 'Skin, hair, allergy evaluation and minor dermatological procedures.',
        timings: 'Mon, Wed, Fri, 10:00 AM – 4:00 PM',
        floor: '2nd Floor, Wing A',
      },
      {
        id: 'dept-acu',
        name: 'Acupuncture',
        description: 'Integrative acupuncture consultations for musculoskeletal comfort, stress & recovery.',
        timings: 'Mon–Sat, 9:30 AM – 5:30 PM',
        floor: '1st Floor, Integrative Wing',
      },
      {
        id: 'dept-ayu',
        name: 'Ayurveda',
        description: 'Traditional Ayurvedic consultations, lifestyle guidance & supportive therapies.',
        timings: 'Mon–Sat, 9:00 AM – 5:00 PM',
        floor: '1st Floor, Integrative Wing',
      },
    ],
    doctors: [
      {
        id: 'doc-1',
        name: 'Dr. Ananya Rao',
        departmentId: 'dept-gen',
        qualification: 'MBBS, MD (Internal Medicine)',
        experienceYears: 12,
        room: 'OPD-102',
        availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        slots: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '02:00 PM', '02:30 PM', '03:00 PM'],
        bio: 'Specializes in preventive medicine, diabetes care, and acute infections.',
      },
      {
        id: 'doc-2',
        name: 'Dr. Vikram Mehta',
        departmentId: 'dept-cardio',
        qualification: 'MBBS, DM (Cardiology)',
        experienceYears: 16,
        room: 'OPD-204',
        availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        slots: ['09:30 AM', '10:00 AM', '10:30 AM', '11:30 AM', '02:00 PM', '03:00 PM', '04:00 PM'],
        bio: 'Senior cardiologist focusing on non-invasive diagnostics and hypertension.',
      },
      {
        id: 'doc-3',
        name: 'Dr. Priya Nair',
        departmentId: 'dept-peds',
        qualification: 'MBBS, MD (Pediatrics)',
        experienceYears: 9,
        room: 'OPD-110',
        availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        slots: ['09:00 AM', '09:30 AM', '10:30 AM', '11:00 AM', '02:30 PM', '03:00 PM'],
        bio: 'Dedicated to newborn care, childhood immunization, and respiratory health.',
      },
      {
        id: 'doc-4',
        name: 'Dr. Arjun Kulkarni',
        departmentId: 'dept-ortho',
        qualification: 'MBBS, MS (Orthopedics)',
        experienceYears: 14,
        room: 'OPD-118',
        availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        slots: ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '02:00 PM', '03:00 PM'],
        bio: 'Focuses on knee and spine rehabilitation and minimally invasive joint care.',
      },
      {
        id: 'doc-5',
        name: 'Dr. Meera Iyer',
        departmentId: 'dept-derm',
        qualification: 'MBBS, MD (Dermatology)',
        experienceYears: 8,
        room: 'OPD-209',
        availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        slots: ['10:00 AM', '11:00 AM', '11:30 AM', '02:30 PM', '03:00 PM', '04:00 PM'],
        bio: 'Clinical dermatologist treating eczema, acne, and allergic skin disorders.',
      },
      {
        id: 'doc-6',
        name: 'Dr. Kavita Menon',
        departmentId: 'dept-acu',
        qualification: 'BNYS, PG Dip. (Medical Acupuncture)',
        experienceYears: 11,
        room: 'INT-104',
        availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        slots: ['09:30 AM', '10:30 AM', '11:30 AM', '02:00 PM', '03:00 PM', '04:00 PM'],
        bio: 'Integrative practitioner focusing on sterile needle acupuncture, chronic back/neck comfort, and stress management.',
      },
      {
        id: 'doc-7',
        name: 'Dr. Raghavendra Joshi',
        departmentId: 'dept-ayu',
        qualification: 'BAMS, MD (Ayurveda — Kayachikitsa)',
        experienceYears: 15,
        room: 'INT-108',
        availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        slots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:30 PM', '03:30 PM', '04:30 PM'],
        bio: 'Senior Ayurveda physician offering prakriti assessment, digestive & joint wellness, and supportive lifestyle plans.',
      },
    ],
    appointmentRequests: [],
    appointments: [
      {
        id: 'apt-101',
        tokenNumber: 'T-101',
        patientId: 'pat-demo',
        patientName: 'Rohan Sharma',
        patientMobile: '9876543210',
        departmentId: 'dept-gen',
        doctorId: 'doc-1',
        date: today,
        slot: '09:30 AM',
        status: 'Waiting',
        type: 'Online',
        reason: 'Persistent mild fever and seasonal cough',
        createdAt: `${today}T08:15:00`,
      },
      {
        id: 'apt-102',
        tokenNumber: 'T-102',
        patientId: 'pat-2',
        patientName: 'Kavita Deshmukh',
        patientMobile: '9822011223',
        departmentId: 'dept-gen',
        doctorId: 'doc-1',
        date: today,
        slot: '10:00 AM',
        status: 'Confirmed',
        type: 'Walk-in',
        reason: 'Routine blood pressure review',
        createdAt: `${today}T08:40:00`,
      },
      {
        id: 'apt-103',
        tokenNumber: 'T-103',
        patientId: 'pat-3',
        patientName: 'Suresh Verma',
        patientMobile: '9811122233',
        departmentId: 'dept-cardio',
        doctorId: 'doc-2',
        date: today,
        slot: '10:00 AM',
        status: 'Completed',
        type: 'Online',
        reason: 'Chest discomfort follow-up & ECG review',
        createdAt: `${today}T07:50:00`,
      },
      {
        id: 'apt-104',
        tokenNumber: 'T-104',
        patientId: 'pat-demo',
        patientName: 'Rohan Sharma',
        patientMobile: '9876543210',
        departmentId: 'dept-cardio',
        doctorId: 'doc-2',
        date: tomorrow,
        slot: '10:30 AM',
        status: 'Confirmed',
        type: 'Online',
        reason: 'Annual preventive heart checkup',
        createdAt: `${today}T09:05:00`,
      },
      {
        id: 'apt-105',
        tokenNumber: 'T-105',
        patientId: 'pat-4',
        patientName: 'Neha Joshi',
        patientMobile: '9845098450',
        departmentId: 'dept-peds',
        doctorId: 'doc-3',
        date: dayAfter,
        slot: '09:30 AM',
        status: 'Confirmed',
        type: 'Online',
        reason: 'Childhood vaccination schedule',
        createdAt: `${today}T09:20:00`,
      },
    ],
    prescriptions: [
      {
        id: 'rx-201',
        appointmentId: 'apt-103',
        tokenNumber: 'T-103',
        patientId: 'pat-3',
        patientName: 'Suresh Verma',
        patientMobile: '9811122233',
        doctorId: 'doc-2',
        doctorName: 'Dr. Vikram Mehta',
        departmentName: 'Cardiology',
        date: today,
        notes: 'Blood pressure stable at 128/82 mmHg. Continue morning walk and low-sodium diet.',
        items: [
          {
            id: 'item-1',
            medicine: 'Amlodipine 5 mg',
            dosage: '1 tablet',
            frequency: 'Once daily (Morning)',
            duration: '30 days',
          },
          {
            id: 'item-2',
            medicine: 'Atorvastatin 10 mg',
            dosage: '1 tablet',
            frequency: 'Once daily (Night)',
            duration: '30 days',
          },
        ],
        consentStatus: 'consented',
        storeStatus: 'Preparing',
        createdAt: `${today}T10:25:00`,
        consentedAt: `${today}T10:28:00`,
      },
      {
        id: 'rx-202',
        appointmentId: 'apt-101',
        tokenNumber: 'T-101',
        patientId: 'pat-demo',
        patientName: 'Rohan Sharma',
        patientMobile: '9876543210',
        doctorId: 'doc-1',
        doctorName: 'Dr. Ananya Rao',
        departmentName: 'General Medicine',
        date: today,
        notes: 'Viral upper respiratory symptoms. Stay hydrated and rest for 2 days.',
        items: [
          {
            id: 'item-3',
            medicine: 'Paracetamol 500 mg',
            dosage: '1 tablet',
            frequency: 'Every 8 hours if fever > 100°F',
            duration: '3 days',
          },
          {
            id: 'item-4',
            medicine: 'Cetirizine 10 mg',
            dosage: '1 tablet',
            frequency: 'Once daily at bedtime',
            duration: '5 days',
          },
        ],
        consentStatus: 'pending_consent',
        storeStatus: null,
        createdAt: `${today}T09:50:00`,
      },
    ],
    reports: [
      {
        id: 'rep-1',
        appointmentId: 'apt-101',
        patientId: 'pat-demo',
        patientName: 'Rohan Sharma',
        title: 'Complete Blood Count (CBC)',
        category: 'Lab Report',
        uploadedBy: 'Central Diagnostics Lab',
        date: getRelativeDateISO(-3),
        fileName: 'cbc_rohan_sharma_sample.pdf',
        summary: 'Hemoglobin 14.2 g/dL, WBC 7,400 /µL, Platelets 2.4 Lakh/µL. All values within normal reference range.',
      },
      {
        id: 'rep-2',
        appointmentId: 'apt-103',
        patientId: 'pat-3',
        patientName: 'Suresh Verma',
        title: '12-Lead Resting ECG',
        category: 'Imaging',
        uploadedBy: 'Dr. Vikram Mehta',
        date: today,
        fileName: 'ecg_suresh_verma_today.pdf',
        summary: 'Normal sinus rhythm, heart rate 74 bpm. No acute ST-T changes observed.',
      },
    ],
    consentHistory: [
      {
        id: 'con-1',
        prescriptionId: 'rx-201',
        patientName: 'Suresh Verma',
        action: 'Shared with Medical Store',
        timestamp: `${today} 10:28 AM`,
        details: 'Patient consented to send prescription RX-201 to Hospital Medical Store.',
      },
      {
        id: 'con-2',
        prescriptionId: 'rx-202',
        patientName: 'Rohan Sharma',
        action: 'Awaiting Patient Decision',
        timestamp: `${today} 09:50 AM`,
        details: 'Prescription RX-202 created by Dr. Ananya Rao. Not yet shared with Medical Store.',
      },
    ],
    holidays: [
      {
        id: 'hol-1',
        date: holidayDate,
        label: 'Hospital Annual Maintenance & Public Holiday',
      },
    ],
    news: [
      {
        id: 'news-1',
        title: 'Free Weekend Heart & Blood Pressure Screening Camp',
        category: 'Health Camp',
        summary:
          'Walk-in blood pressure, ECG, and fasting sugar checks this Saturday from 9:00 AM to 1:00 PM at Wing B.',
        content:
          'Arogya Care Hospital is organizing a community preventive cardiology screening camp this Saturday in Wing B (2nd Floor). Senior Cardiologist Dr. Vikram Mehta and the nursing team will provide free blood pressure checks, BMI evaluation, and basic ECG screening for adults aged 35 and above.\n\nNo prior appointment is required for screening, though patients needing follow-up OPD consultations may book a token online or at the Reception desk.',
        author: 'Cardiology Department',
        publishedDate: today,
        status: 'Published',
        createdAt: `${today}T08:00:00`,
      },
      {
        id: 'news-2',
        title: 'Seasonal Flu Vaccination Drive Open for Children & Seniors',
        category: 'Vaccination Drive',
        summary:
          'Updated seasonal influenza shots are now available daily in the Pediatrics & General Medicine immunization corner.',
        content:
          'To help families stay protected during seasonal weather shifts, Arogya Care Hospital has opened a dedicated immunization desk on the 1st Floor (Wing A) from Monday to Saturday, 9:00 AM to 4:30 PM.\n\nParents can book a Pediatrics slot with Dr. Priya Nair or speak with the Reception desk for walk-in vaccine administration.',
        author: 'Pediatrics Wing',
        publishedDate: getRelativeDateISO(-1),
        status: 'Published',
        createdAt: `${getRelativeDateISO(-1)}T10:30:00`,
      },
      {
        id: 'news-3',
        title: 'Patient Consent Gate Live for All Digital Prescriptions',
        category: 'Hospital Notice',
        summary:
          'Your digital prescriptions stay private until you explicitly tap Consent to share them with the Medical Store.',
        content:
          'In line with our patient-first privacy policy, prescriptions written by doctors are first delivered to your Patient → My Reports screen. The hospital Medical Store can only view and prepare your medicines after you tap Consent & Share.\n\nIf you prefer to purchase medicines elsewhere, simply select Keep Patient-Only Copy.',
        author: 'Hospital Administration',
        publishedDate: getRelativeDateISO(-2),
        status: 'Notice',
        createdAt: `${getRelativeDateISO(-2)}T09:15:00`,
      },
    ],
    currentPatient: {
      id: 'pat-demo',
      name: 'Rohan Sharma',
      mobile: '9876543210',
      age: 32,
      gender: 'Male',
    },
    activeDoctorId: 'doc-1',
    nextTokenSeq: 106,
  };
}
