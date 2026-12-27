import { useSiteContent } from '../context/SiteContentContext';

export function Process() {
  const { processSection } = useSiteContent();

  return (
    <section id="process" className="section container-main" aria-labelledby="process-title">
      <h2 className="section-title" id="process-title">{processSection.title}<span>.</span></h2>
      <ol className="process-steps">
        {processSection.steps.map(({ title, detail }, index) => (
          <li key={title + index}>
            <span aria-hidden="true">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
