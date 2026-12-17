import {
  PHONE_DISPLAY,
  PHONE_TEL,
  SYMPTOMS,
  type ServiceOption,
} from '../data/hvacData';
import { ServiceKindIcon } from './Icons';

interface SymptomsSectionProps {
  selectedService: ServiceOption;
  hasPickedSymptom: boolean;
  onSelectSymptom: (service: ServiceOption) => void;
}

export function SymptomsSection({
  selectedService,
  hasPickedSymptom,
  onSelectSymptom,
}: SymptomsSectionProps) {
  return (
    <section id="problem">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="rule" />
          <h2>
            When the house won&rsquo;t hold <em>temperature</em>
          </h2>
          <p>
            Pick what you are dealing with. We will carry it into your booking so the visit
            starts with the right information.
          </p>
        </div>

        <div className="symptoms">
          {SYMPTOMS.map((item) => {
            const isSelected = hasPickedSymptom && selectedService === item.service;
            return (
              <button
                key={item.title}
                type="button"
                className="symptom reveal"
                aria-pressed={isSelected}
                onClick={() => onSelectSymptom(item.service)}
              >
                <ServiceKindIcon kind={item.icon} strokeWidth={1.8} />
                <b>{item.title}</b>
                <span>{item.description}</span>
              </button>
            );
          })}
        </div>

        <p className="symptom-note" id="symptomNote">
          {hasPickedSymptom ? (
            <>
              Selected: <strong>{selectedService}</strong>.{' '}
              <a href="#book">Continue to booking</a> or call{' '}
              <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>.
            </>
          ) : (
            <>
              Not sure what it is? <a href={PHONE_TEL}>Call {PHONE_DISPLAY}</a> and describe
              it. That is enough to start.
            </>
          )}
        </p>
      </div>
    </section>
  );
}
