import { CalendarCheck, PhoneCall } from 'lucide-react';
import { useHospital } from '../context/HospitalContext';

export function FloatingControls() {
  const { buildPageUrl } = useHospital();
  const bookUrl = buildPageUrl('public', 'request-appointment');

  return (
    <>
      {/* Desktop persistent right-edge vertical Book Now tab */}
      <a
        href={bookUrl}
        className="floating-book-tab"
        aria-label="Book an appointment"
      >
        <CalendarCheck size={18} aria-hidden="true" />
        <span>BOOK NOW</span>
      </a>

      {/* Desktop floating red Call button */}
      <a
        href="tel:+918041000108"
        className="floating-call-btn"
        aria-label="Call hospital helpline +91 80 4100 0108"
        title="Call Hospital Helpline (+91 80 4100 0108)"
      >
        <PhoneCall size={24} aria-hidden="true" />
      </a>

      {/* Mobile fixed bottom action bar */}
      <div className="mobile-bottom-bar" role="region" aria-label="Quick contact and booking bar">
        <a href="tel:108" className="btn btn-danger" style={{ flex: 1 }}>
          <PhoneCall size={18} aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a href={bookUrl} className="btn btn-primary" style={{ flex: 1 }}>
          <CalendarCheck size={18} aria-hidden="true" />
          <span>Book Now</span>
        </a>
      </div>
    </>
  );
}
