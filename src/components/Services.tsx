import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { services, type ServiceId } from '../data/services';

interface ServicesProps {
  onSelectService: (service: ServiceId) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? services : services.slice(0, 3);

  return (
    <section id="services" className="section container-main" aria-labelledby="services-title">
      <div className="section-row">
        <h2 className="section-title" id="services-title">Our services<span>.</span></h2>
        <button
          type="button"
          className="text-link"
          aria-controls="service-list"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <>Show fewer <Minus size={18} /></> : <>View all services <Plus size={18} /></>}
        </button>
      </div>
      <div className="service-grid" id="service-list">
        {visible.map((item) => (
          <a
            key={item.id}
            href="#contact"
            className="service"
            aria-label={'Inquire about ' + item.title}
            onClick={() => onSelectService(item.id)}
          >
            <span className="service-icon" style={{ backgroundPosition: item.icon }} />
            <ArrowUpRight className="service-arrow" size={23} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
