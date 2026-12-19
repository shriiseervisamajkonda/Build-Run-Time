import { ArrowUpRight } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="section container-main grid gap-7 md:grid-cols-2 md:gap-16" aria-labelledby="about-title">
      <div>
        <p className="eyebrow">About us</p>
        <h2 className="section-title" id="about-title">
          One team, from<br /> idea to launch<span>.</span>
        </h2>
      </div>
      <div className="about-copy" id="why-us">
        <p>
          Build Run Time is an independent design and development studio. We work with founders,
          growing teams, and creators to bring their businesses online.
        </p>
        <p>
          Our designers and developers work together from the first sketch. You get one team
          to share feedback with, a working product to try before launch, and support as your
          business grows.
        </p>
        <a className="text-link" href="#contact">Talk to our team <ArrowUpRight size={18} /></a>
      </div>
    </section>
  );
}
