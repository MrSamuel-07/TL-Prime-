import { SERVICES, type ServiceOption } from '../data/hvacData';
import { ServiceKindIcon } from './Icons';

interface ServicesSectionProps {
  onBookService: (service: ServiceOption) => void;
}

export function ServicesSection({ onBookService }: ServicesSectionProps) {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="rule" />
          <h2>
            Service, <em>done properly</em>
          </h2>
          <p>
            Cooling, heating, and the maintenance that keeps both ready. Choose a service
            and it will be preselected in the booking form.
          </p>
        </div>

        <div className="svc-grid">
          {SERVICES.map((svc) => (
            <article key={svc.title} className="svc reveal">
              <ServiceKindIcon kind={svc.icon} strokeWidth={1.7} />
              <h3>{svc.title}</h3>
              <p>{svc.description}</p>
              <button type="button" onClick={() => onBookService(svc.service)}>
                {svc.ctaLabel} &rarr;
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
