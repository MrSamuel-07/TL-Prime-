import { useEffect, useRef } from 'react';
import type { ModalType } from './FinalCtaAndFooter';

interface LegalModalProps {
  activeModal: ModalType;
  onClose: () => void;
}

export function LegalModal({ activeModal, onClose }: LegalModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeModal) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const isPrivacy = activeModal === 'privacy';
  const titleId = isPrivacy ? 'privacyTitle' : 'termsTitle';

  return (
    <div
      className="modal open"
      id={isPrivacy ? 'privacyModal' : 'termsModal'}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        {isPrivacy ? (
          <>
            <h3 id="privacyTitle">Privacy Policy</h3>
            <p>
              This concept page does not run a server, set tracking cookies, or store
              anything you type. The booking form only prepares a text message on your own
              device; your details reach TL Prime Service Management only if you choose to
              send that text or call.
            </p>
            <p>
              If you contact TL Prime by call or text, your name, number, ZIP code, and
              service details are used to respond to your request, schedule service, and
              keep service records. Reply STOP to opt out of text messages at any time.
            </p>
            <p>
              Links to Google and Instagram leave this page and are governed by those
              services&rsquo; own privacy policies. Final privacy terms to be confirmed by
              the business before launch.
            </p>
          </>
        ) : (
          <>
            <h3 id="termsTitle">Terms &amp; Conditions</h3>
            <p>
              This is a concept preview website. Business details shown here, including
              hours, service area, and ratings, are drawn from the public Google and
              Instagram listings and must be confirmed by TL Prime Service Management before
              launch. The Georgia license number is a placeholder pending confirmation.
            </p>
            <ul>
              <li>
                Booking requests prepared on this page are not confirmed appointments until
                TL Prime replies and agrees a time with you.
              </li>
              <li>
                Repair and installation pricing is provided after diagnosis and agreed
                before work begins. Confirm any diagnostic fee when booking.
              </li>
              <li>
                Emergency availability follows the 24-hour listing; response times vary with
                demand, weather, and distance.
              </li>
              <li>
                Photos on this concept page are placeholders and do not depict TL Prime jobs
                or staff.
              </li>
            </ul>
            <p>Final terms to be confirmed by the business before launch.</p>
          </>
        )}
        <button
          ref={closeBtnRef}
          type="button"
          className="btn small close"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
}
