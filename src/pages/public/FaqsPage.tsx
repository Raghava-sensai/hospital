import { CalendarCheck, HelpCircle, PhoneCall } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { PreviewStateGate } from '../../components/ui';

const FAQ_GROUPS = [
  {
    group: 'Appointments & Booking',
    items: [
      {
        q: 'Is a Quick Appointment Request immediately confirmed?',
        a: 'No. A quick request notifies our reception desk so staff can confirm availability and call you back. If you want an instant confirmed slot and queue token, sign in to the Patient area and complete the 4-step booking flow.',
      },
      {
        q: 'How do cancellations and rescheduling work?',
        a: 'In Patient → My Appointments, cancelling an appointment frees the time slot immediately for other patients. You can also reschedule to any open white slot.',
      },
    ],
  },
  {
    group: 'Consultations & Visit Preparation',
    items: [
      {
        q: 'What should I bring to my visit?',
        a: 'Please bring your token number (if booked online), any recent lab or ECG reports, and a list of medicines you currently take.',
      },
      {
        q: 'Can the doctor call me for a follow-up?',
        a: 'Yes. Doctors can initiate a simulated call from their schedule and attach prescriptions or consultation notes directly to your record.',
      },
    ],
  },
  {
    group: 'Acupuncture & Ayurveda',
    items: [
      {
        q: 'Do I need a referral for Acupuncture or Ayurveda?',
        a: 'No referral is required. You can book directly with our Integrative Wing practitioners or request a consultation.',
      },
      {
        q: 'What if I have an urgent or emergency symptom?',
        a: 'Do not wait for an online booking request. Call 108 or +91 80 4100 0108 immediately for 24×7 emergency medical care.',
      },
    ],
  },
  {
    group: 'Privacy & Prescription Consent',
    items: [
      {
        q: 'Does the Medical Store automatically receive my prescription?',
        a: 'No. Your prescription stays private in Patient → My Reports until you tap Consent & Share with Store. Choosing Keep Patient-Only Copy prevents the store from seeing it.',
      },
    ],
  },
];

export function FaqsPage() {
  const { buildPageUrl, uiPreview, setUiPreview } = useHospital();

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="No patient resources available"
    >
      <div className="stack-lg">
        <div className="row-between">
          <div>
            <h1>Patient Resources &amp; FAQs</h1>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Answers about appointments, preparing for your consultation, integrative therapies,
              and consent privacy.
            </p>
          </div>
          <a
            href={buildPageUrl('public', 'request-appointment')}
            className="btn btn-primary btn-full-mobile"
          >
            <CalendarCheck size={18} aria-hidden="true" />
            <span>Request Appointment</span>
          </a>
        </div>

        <div className="stack-lg">
          {FAQ_GROUPS.map((section) => (
            <section key={section.group} className="stack-sm">
              <div className="row-wrap">
                <HelpCircle size={20} color="#1D4ED8" aria-hidden="true" />
                <h2 style={{ margin: 0 }}>{section.group}</h2>
              </div>
              <div className="stack-sm">
                {section.items.map((item) => (
                  <article key={item.q} className="card stack-sm">
                    <h3 style={{ margin: 0, color: '#1D4ED8' }}>{item.q}</h3>
                    <p style={{ margin: 0 }}>{item.a}</p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="section-offwhite row-between">
          <div>
            <h2 style={{ margin: 0 }}>Still have questions?</h2>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Call our helpdesk (+91 80 4100 0200) or send us an enquiry.
            </p>
          </div>
          <div className="row-wrap">
            <a href="tel:108" className="btn btn-danger">
              <PhoneCall size={18} aria-hidden="true" />
              <span>Emergency: 108</span>
            </a>
            <a href={buildPageUrl('public', 'contact')} className="btn btn-secondary">
              Contact Us
            </a>
          </div>
        </section>
      </div>
    </PreviewStateGate>
  );
}
