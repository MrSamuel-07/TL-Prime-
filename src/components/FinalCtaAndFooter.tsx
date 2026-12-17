import {
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
} from '../data/hvacData';
import { CopyButton } from './CopyButton';

export type ModalType = 'privacy' | 'terms' | null;

export function FinalCtaSection() {
  return (
    <section className="final">
      <div className="wrap">
        <div className="rule" />
        <h2>
          Comfort does not keep <em>office hours.</em>
        </h2>
        <p>
          Neither does TL Prime. Call or text any hour for heating and cooling service
          across Gwinnett and metro Atlanta.
        </p>
        <div className="hero-ctas">
          <a className="btn" href={PHONE_TEL}>
            Call {PHONE_DISPLAY}
          </a>
          <a className="btn ghost" href="#book">
            Book service
          </a>
        </div>
        <div className="phone-row">
          <span className="phone-hint">Save the number for the next 2 a.m. failure:</span>
          <CopyButton text={PHONE_DISPLAY} label="Copy number" />
        </div>
      </div>
    </section>
  );
}

interface FooterProps {
  onOpenModal: (modal: Exclude<ModalType, null>, triggerEl: HTMLButtonElement) => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <a className="brand brand-foot" href="#top">
              <span className="mono" aria-hidden="true">
                <span>TL</span>
              </span>
              <span>
                <b>TL Prime Service</b>
                <small>Management &middot; HVAC</small>
              </span>
            </a>
            <p>
              Heating and cooling service for Gwinnett and metro Atlanta, open 24 hours.
              Listed on Google as Prime Service Management.
            </p>
            <p className="foot-phone">
              <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
              <CopyButton text={PHONE_DISPLAY} label="Copy" showIcon={false} />
            </p>
          </div>

          <div>
            <h4>Services</h4>
            <ul>
              <li>
                <a href="#services">AC repair</a>
              </li>
              <li>
                <a href="#services">Heating repair</a>
              </li>
              <li>
                <a href="#services">24-hour emergency service</a>
              </li>
              <li>
                <a href="#services">Maintenance &amp; tune-ups</a>
              </li>
              <li>
                <a href="#services">New systems &amp; replacement</a>
              </li>
            </ul>
          </div>

          <div>
            <h4>Find us</h4>
            <ul>
              <li>Gwinnett / metro Atlanta, GA</li>
              <li>Open 24 hours</li>
              <li>
                <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
                  Google listing &amp; reviews
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  Instagram @tlprimeservice
                </a>
              </li>
              <li>
                <a href="#book">Book service</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="legal">
          <span>
            &copy; <span id="year">{year}</span> TL Prime Service Management. Concept
            preview.
          </span>
          <span>Georgia license #: [to confirm before launch]</span>
          <button
            type="button"
            onClick={(e) => onOpenModal('privacy', e.currentTarget)}
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={(e) => onOpenModal('terms', e.currentTarget)}
          >
            Terms &amp; Conditions
          </button>
        </div>
      </div>
    </footer>
  );
}
