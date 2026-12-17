import { useState } from 'react';
import {
  FAQS,
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
} from '../data/hvacData';
import { PlusIcon } from './Icons';

export function FaqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderAnswer = (id: string) => {
    switch (id) {
      case 'hours':
        return (
          <>
            Yes. The Google listing for Prime Service Management shows open 24 hours. For
            a system that fails overnight, call{' '}
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> rather than waiting until morning.
          </>
        );
      case 'areas':
        return (
          <>
            TL Prime serves Gwinnett and the metro Atlanta area. Coverage for a specific
            address is quickest to confirm by call or text with your ZIP code, since the
            exact service boundary is still being confirmed for this site.
          </>
        );
      case 'booking':
        return (
          <>
            The form prepares a prefilled text message to {PHONE_DISPLAY} with your
            service, name, number, and ZIP. You review it and tap send in your own
            messaging app. Nothing is submitted to a server, and you can also just call.
          </>
        );
      case 'cost':
        return (
          <>
            Cost depends on the diagnosis, so no honest number exists before the system is
            checked. Ask for the estimate and your options before authorizing work, and
            confirm any diagnostic fee when you book.
          </>
        );
      case 'replace':
        return (
          <>
            It comes down to age, repair cost, and how often it breaks down. Book a visit,
            get the diagnosis, and compare the repair against replacement with real numbers
            in hand before deciding.
          </>
        );
      case 'reviews':
        return (
          <>
            Prime Service Management holds a 5.0 rating across 15 Google reviews. You can
            read them from the{' '}
            <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
              Google listing
            </a>{' '}
            and see recent work at{' '}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              @tlprimeservice
            </a>{' '}
            on Instagram.
          </>
        );
      default:
        return null;
    }
  };

  return (
    <section id="faq">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="rule" />
          <h2>
            Questions, <em>answered straight</em>
          </h2>
        </div>

        <div className="faq-list">
          {FAQS.map((item) => {
            const isOpen = !!openIds[item.id];
            return (
              <div key={item.id} className={`faq${isOpen ? ' open' : ''}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(item.id)}
                >
                  {item.question}
                  <PlusIcon />
                </button>
                <div className="ans">{renderAnswer(item.id)}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
