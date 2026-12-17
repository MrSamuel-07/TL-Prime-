import { useRef, useState, type FormEvent } from 'react';
import {
  PHONE_DISPLAY,
  PHONE_SMS,
  PHONE_TEL,
  SERVICE_CHIPS,
  TIMING_OPTIONS,
  type ServiceOption,
} from '../data/hvacData';
import { CopyButton } from './CopyButton';
import { ChatIcon, ClockOutlineIcon, PinIcon } from './Icons';

interface BookingSectionProps {
  selectedService: ServiceOption;
  onSelectService: (service: ServiceOption) => void;
  onTypingChange: (typing: boolean) => void;
}

interface FieldErrors {
  name: boolean;
  phone: boolean;
  zip: boolean;
}

export function BookingSection({
  selectedService,
  onSelectService,
  onTypingChange,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [zip, setZip] = useState('');
  const [when, setWhen] = useState<string>(TIMING_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({
    name: false,
    phone: false,
    zip: false,
  });
  const [preparedBody, setPreparedBody] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const zipRef = useRef<HTMLInputElement>(null);
  const preparedRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    let digits = phone.replace(/\D/g, '');
    if (digits.length === 11 && digits.charAt(0) === '1') {
      digits = digits.slice(1);
    }

    const nameBad = name.trim().length < 2;
    const phoneBad = digits.length !== 10;
    const zipBad = !/^\d{5}$/.test(zip.trim());

    setErrors({ name: nameBad, phone: phoneBad, zip: zipBad });

    if (nameBad || phoneBad || zipBad) {
      setPreparedBody(null);
      if (nameBad) {
        nameRef.current?.focus();
      } else if (phoneBad) {
        phoneRef.current?.focus();
      } else if (zipBad) {
        zipRef.current?.focus();
      }
      return;
    }

    const lines = [
      `Hi TL Prime, I would like to book: ${selectedService}`,
      `Name: ${name.trim()}`,
      `Mobile: ${phone.trim()}`,
      `ZIP: ${zip.trim()}`,
      `Timing: ${when}`,
    ];
    const trimmedNotes = notes.trim();
    if (trimmedNotes) {
      lines.push(`Details: ${trimmedNotes}`);
    }

    const body = lines.join('\n');
    setPreparedBody(body);

    window.requestAnimationFrame(() => {
      preparedRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const smsHref = preparedBody
    ? `${PHONE_SMS}?&body=${encodeURIComponent(preparedBody)}`
    : PHONE_SMS;

  return (
    <section className="book" id="book">
      <div className="wrap book-grid">
        <div className="book-side reveal">
          <div className="rule" />
          <h2>
            Book <em>service</em>
          </h2>
          <p>
            Fill this in and it prepares a text message to TL Prime at {PHONE_DISPLAY}.
            Nothing is sent until you tap send in your own messaging app.
          </p>
          <ul>
            <li>
              <ClockOutlineIcon strokeWidth={1.8} />
              <span>
                <b>Open 24 hours.</b> Nights, weekends, and holidays included in the Google
                listing.
              </span>
            </li>
            <li>
              <PinIcon />
              <span>
                <b>Gwinnett / metro Atlanta.</b> Add your ZIP and confirm coverage for your
                address by text or call.
              </span>
            </li>
            <li>
              <ChatIcon />
              <span>
                <b>Prefer to talk?</b> Call <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> instead.
                Same team, same number.
              </span>
            </li>
          </ul>
        </div>

        <form
          id="bookForm"
          noValidate
          onSubmit={handleSubmit}
          onFocusCapture={() => onTypingChange(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              onTypingChange(false);
            }
          }}
        >
          <h3>Request a visit</h3>
          <p className="form-sub">
            Takes under a minute. Your details go into a text you send yourself.
          </p>

          <fieldset>
            <legend>What do you need?</legend>
            <div className="chips" id="serviceChips">
              {SERVICE_CHIPS.map((chip) => (
                <button
                  key={chip.value}
                  type="button"
                  className="chip"
                  aria-pressed={selectedService === chip.value}
                  onClick={() => onSelectService(chip.value)}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="fields">
            <div className="field">
              <label htmlFor="fName">Your name</label>
              <input
                ref={nameRef}
                id="fName"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Full name"
                value={name}
                aria-invalid={errors.name ? 'true' : undefined}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: false }));
                }}
              />
              <span className={`err${errors.name ? ' show' : ''}`} id="eName">
                Please add your name.
              </span>
            </div>

            <div className="field">
              <label htmlFor="fPhone">Mobile number</label>
              <input
                ref={phoneRef}
                id="fPhone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="(404) 555-0100"
                value={phone}
                aria-invalid={errors.phone ? 'true' : undefined}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: false }));
                }}
              />
              <span className={`err${errors.phone ? ' show' : ''}`} id="ePhone">
                Please add a valid 10-digit number.
              </span>
            </div>

            <div className="field">
              <label htmlFor="fZip">ZIP code</label>
              <input
                ref={zipRef}
                id="fZip"
                name="zip"
                type="text"
                autoComplete="postal-code"
                inputMode="numeric"
                maxLength={5}
                placeholder="300xx"
                value={zip}
                aria-invalid={errors.zip ? 'true' : undefined}
                onChange={(e) => {
                  setZip(e.target.value);
                  if (errors.zip) setErrors((prev) => ({ ...prev, zip: false }));
                }}
              />
              <span className={`err${errors.zip ? ' show' : ''}`} id="eZip">
                Please add your 5-digit ZIP.
              </span>
            </div>

            <div className="field">
              <label htmlFor="fWhen">Preferred timing</label>
              <select
                id="fWhen"
                name="when"
                value={when}
                onChange={(e) => setWhen(e.target.value)}
              >
                {TIMING_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="field full">
              <label htmlFor="fNotes">
                What is happening? <span className="opt-label">(optional)</span>
              </label>
              <textarea
                id="fNotes"
                name="notes"
                placeholder="e.g. AC runs but blows warm air since last night"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn">
              Prepare my text to TL Prime
            </button>
            <p className="consent">
              By preparing this text you agree TL Prime Service Management may reply by call
              or text about your request. Message and data rates may apply. Reply STOP to opt
              out of texts.
            </p>
          </div>

          <div
            ref={preparedRef}
            className={`prepared${preparedBody ? ' show' : ''}`}
            id="prepared"
            role="status"
          >
            <b>Your request is ready, not sent yet.</b>
            <pre id="preparedText">{preparedBody ?? ''}</pre>
            <div className="row">
              <a className="btn small" id="smsLink" href={smsHref}>
                Open text app
              </a>
              <CopyButton
                text={preparedBody ?? ''}
                label="Copy request"
                className="btn ghost small"
                showIcon={false}
              />
              <a className="btn ghost small" href={PHONE_TEL}>
                Call instead
              </a>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
