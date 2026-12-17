import { useState } from 'react';
import { PHONE_DISPLAY, PHONE_TEL } from '../data/hvacData';
import { PhoneIcon } from './Icons';

export function Header() {
  const [showConceptBar, setShowConceptBar] = useState(true);

  return (
    <>
      {showConceptBar && (
        <div className="concept" id="conceptBar">
          <div className="wrap">
            <p>
              <strong>Concept preview</strong> for TL Prime Service Management. Photos,
              license number, and final details are placeholders to confirm before launch.
            </p>
            <button
              type="button"
              id="conceptClose"
              aria-label="Dismiss concept notice"
              onClick={() => setShowConceptBar(false)}
            >
              &times;
            </button>
          </div>
        </div>
      )}

      <header>
        <div className="wrap head">
          <a className="brand" href="#top" aria-label="TL Prime Service Management home">
            <span className="mono" aria-hidden="true">
              <span>TL</span>
            </span>
            <span>
              <b>TL Prime Service</b>
              <small>Management &middot; HVAC</small>
            </span>
          </a>

          <nav className="main" aria-label="Main">
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#reviews">Reviews</a>
            <a href="#faq">FAQ</a>
          </nav>

          <div className="head-call">
            <a className="btn small" href={PHONE_TEL}>
              <PhoneIcon />
              <span className="lbl">Call</span> {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
