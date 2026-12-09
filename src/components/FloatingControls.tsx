import { CalendarCheck, PhoneCall } from 'lucide-react';
import { useHospital } from '../context/HospitalContext';
import { SITE_CONTENT } from '../config/siteContent';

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

      {/* Desktop floating gradient Call button */}
      <a
        href={SITE_CONTENT.phoneHref}
        className="floating-call-btn"
        aria-label={`Call ${SITE_CONTENT.phoneDisplay}`}
        title={`Call ${SITE_CONTENT.phoneDisplay}`}
      >
        <PhoneCall size={22} aria-hidden="true" />
      </a>

      {/* Mobile fixed bottom action bar */}
      <div className="mobile-bottom-bar" role="region" aria-label="Quick contact and booking bar">
        <a href={SITE_CONTENT.phoneHref} className="btn btn-secondary" style={{ flex: 1 }}>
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
