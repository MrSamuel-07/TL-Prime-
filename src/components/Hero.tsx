import { useState } from 'react';
import { PHONE_DISPLAY, PHONE_TEL } from '../data/hvacData';
import { CopyButton } from './CopyButton';
import { PhoneIcon } from './Icons';

export function Hero() {
  const [temp, setTemp] = useState(72);

  const angle = -120 + ((temp - 60) / 26) * 240;
  const note =
    temp <= 68
      ? 'Crisp and cool. We keep it there.'
      : temp <= 74
        ? 'Prime comfort. We keep it there.'
        : temp <= 79
          ? 'Warm and easy. We keep it there.'
          : 'That is a system working hard. Talk to us.';

  return (
    <div className="hero">
      <div className="wrap hero-grid">
        <div>
          <div className="hero-meta">
            <span className="pill">
              <span className="star" aria-hidden="true">
                &#9733;
              </span>{' '}
              5.0 &middot; 15 Google reviews
            </span>
            <span className="pill">
              <span className="dot" aria-hidden="true" /> Open 24 hours
            </span>
            <span className="pill">Gwinnett / Atlanta, GA</span>
          </div>

          <h1>
            Heating &amp; cooling, handled at a <em>prime</em> standard.
          </h1>
          <p className="hero-sub">
            TL Prime Service Management keeps homes across Gwinnett and metro Atlanta
            comfortable around the clock. When the system quits at 2 a.m., one call reaches
            a team that is already awake.
          </p>

          <div className="hero-ctas">
            <a className="btn" href={PHONE_TEL}>
              <PhoneIcon />
              Call now
            </a>
            <a className="btn ghost" href="#book">
              Book service
            </a>
          </div>

          <div className="phone-row">
            <a className="num" href={PHONE_TEL}>
              {PHONE_DISPLAY}
            </a>
            <CopyButton text={PHONE_DISPLAY} label="Copy number" />
          </div>
        </div>

        <div className="hero-visual">
          <figure className="frame">
            <img
              src="/assets/hero-hvac.jpg"
              alt="HVAC technician checking refrigerant pressures on a residential air conditioner"
            />
            <figcaption>
              Placeholder photo. Swap in real TL Prime job photos before launch.
            </figcaption>
          </figure>

          <div className="dial-card">
            <div className="dial" aria-hidden="true">
              <svg viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="rgba(244,238,225,.15)"
                  strokeWidth={2}
                />
                <path
                  d="M14 74 A45 45 0 1 1 86 74"
                  fill="none"
                  stroke="#c9a24b"
                  strokeWidth={3}
                  strokeLinecap="round"
                />
                <g className="needle" transform={`rotate(${angle} 50 50)`}>
                  <line
                    x1="50"
                    y1="50"
                    x2="50"
                    y2="16"
                    stroke="#e6c87a"
                    strokeWidth={3}
                    strokeLinecap="round"
                  />
                </g>
                <circle cx="50" cy="50" r="5" fill="#c9a24b" />
              </svg>
            </div>
            <div>
              <label htmlFor="tempDial">Your comfort point</label>
              <div className="dial-read">
                <b id="tempRead">{temp}&deg;</b>
                <span id="tempNote">{note}</span>
              </div>
              <input
                type="range"
                id="tempDial"
                min={60}
                max={86}
                value={temp}
                step={1}
                aria-label="Set your comfort temperature"
                onChange={(e) => setTemp(Number(e.target.value))}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
