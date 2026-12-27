import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext';
import { ServiceIcon } from './ServiceIcon';

interface ServicesProps {
  showAll?: boolean;
}

export function Services({ showAll = false }: ServicesProps) {
  const { servicesSection } = useSiteContent();
  const [expanded, setExpanded] = useState(showAll);
  const activeServices = servicesSection.items.filter((item) => item.visible !== false);
  const visible = showAll || expanded ? activeServices : activeServices.slice(0, 3);

  return (
    <section id="services" className="section container-main" aria-labelledby="services-title">
      <div className="section-row">
        <div>
          <p className="eyebrow">Capabilities</p>
          <h2 className="section-title" id="services-title">
            {servicesSection.title}<span>.</span>
          </h2>
        </div>
        {!showAll && activeServices.length > 3 && (
          <button
            type="button"
            className="text-link"
            aria-controls="service-list"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded
              ? <>{servicesSection.collapseLabel} <Minus size={18} /></>
              : <>{servicesSection.expandLabel} <Plus size={18} /></>}
          </button>
        )}
      </div>
      <div className="service-grid" id="service-list">
        {visible.map((item) => (
          <Link
            key={item.id}
            to={`/contact?service=${encodeURIComponent(item.id)}`}
            className="service"
            aria-label={'Inquire about ' + item.title}
          >
            <ServiceIcon id={item.id} />
            <ArrowUpRight className="service-arrow" size={20} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
