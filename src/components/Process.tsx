import { processSteps } from '../data/process';

export function Process() {
  return (
    <section id="process" className="section container-main" aria-labelledby="process-title">
      <h2 className="section-title" id="process-title">Our process<span>.</span></h2>
      <ol className="process-steps">
        {processSteps.map(({ title, detail }, index) => (
          <li key={title}>
            <span aria-hidden="true">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
