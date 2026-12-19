import { ArrowUpRight, Check, Copy, MessageCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { buildWhatsAppUrl, siteConfig } from '../config/site';
import { services } from '../data/services';

interface ContactProps {
  service: string;
  onServiceChange: (id: string) => void;
}

const fieldClass =
  'mt-2 block w-full min-w-0 rounded-xl border border-[#cedbea] bg-white px-4 py-3 text-base font-normal placeholder:text-[#728197] focus:border-[#1758e8] focus:outline-2 focus:outline-[#1758e8]/20';

export function Contact({ service, onServiceChange }: ContactProps) {
  const [copyNotice, setCopyNotice] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | { draftFor: string }>('idle');
  const draftReady = typeof status === 'object' && status.draftFor === service;
  const { email, formEndpoint, whatsappNumber } = siteConfig;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyNotice('Copied');
    } catch {
      setCopyNotice('Select the address to copy it.');
    }
    setTimeout(() => setCopyNotice(''), 2500);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const field = (key: string) =>
      form.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement;
    const name = field('name').value.trim();
    const phone = field('phone').value.trim();
    const description = field('description').value.trim();

    const phoneDigits = phone.replace(/[().\s-]/g, '');
    field('name').setCustomValidity(name.length < 2 ? 'Please enter at least two characters.' : '');
    field('phone').setCustomValidity(
      phone && !/^\+?\d{7,15}$/.test(phoneDigits)
        ? 'Enter a phone number with 7 to 15 digits or leave it blank.'
        : '',
    );
    field('description').setCustomValidity(
      description.length < 20 ? 'Please tell us a little more, at least 20 characters.' : '',
    );
    if (!form.reportValidity()) return;

    const serviceName = services.find((item) => item.id === service)?.title ?? 'Multiple services or undecided';
    const data = { name, email: field('email').value.trim(), phone, service: serviceName, description };
    const channel = (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value');

    if (!formEndpoint || channel === 'email' || channel === 'whatsapp') {
      const message = [
        `Hello ${siteConfig.companyName},`,
        '',
        service === 'multiple' ? 'I’d like help choosing a service.' : `I’m interested in ${serviceName}.`,
        description,
        '',
        name,
        data.email,
        phone,
      ].join('\n').trim();

      if (channel === 'whatsapp' && whatsappNumber) {
        window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
      } else {
        const subject = encodeURIComponent(`Project inquiry — ${serviceName}`);
        window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(message)}`;
        setStatus({ draftFor: service });
      }
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error();
      form.reset();
      onServiceChange('');
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className="section bg-[#f2f7ff]" id="contact" aria-labelledby="contact-title">
      <div className="container-main grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="section-title" id="contact-title">
            Let’s talk<span className="text-[#1758e8]">.</span>
          </h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-[#485970]">
            Tell us what you’re working on and where you need a hand.
          </p>
          <div className="mt-6 flex items-center gap-2">
            <a href={`mailto:${email}`} className="break-all text-lg font-semibold hover:text-[#1758e8]">
              {email}
            </a>
            <button
              className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-white hover:text-[#1758e8]"
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              title="Copy email address"
            >
              {copyNotice === 'Copied' ? <Check size={18} /> : <Copy size={17} />}
            </button>
          </div>
          <p className="text-sm text-[#485970]" role="status">{copyNotice}</p>
          {whatsappNumber && (
            <a
              className="mt-3 inline-flex items-center gap-2 font-medium hover:text-[#1758e8]"
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          )}
        </div>

        <form
          className="min-w-0"
          noValidate
          onSubmit={submit}
          onChange={() => setStatus('idle')}
        >
          <fieldset
            className="grid min-w-0 gap-5 text-sm font-semibold text-[#0b1d3a] sm:grid-cols-2"
            disabled={status === 'sending'}
          >
            <label>
              Name
              <input id="contact-name" className={fieldClass} name="name" autoComplete="name" required />
            </label>
            <label>
              Email
              <input
                id="contact-email"
                className={fieldClass}
                type="email"
                name="email"
                autoComplete="email"
                pattern=".+@.+\..{2,}"
                required
              />
            </label>
            <label className="min-w-0">
              Service
              <select
                id="contact-service"
                name="service"
                className={fieldClass}
                value={service}
                onChange={(event) => onServiceChange(event.target.value)}
                required
              >
                <option value="" disabled>Select a service</option>
                {services.map((item) => (
                  <option value={item.id} key={item.id}>{item.title}</option>
                ))}
                <option value="multiple">Multiple services or undecided</option>
              </select>
            </label>
            <label>
              Phone <span className="font-normal text-[#485970]">(optional)</span>
              <input id="contact-phone" className={fieldClass} type="tel" name="phone" autoComplete="tel" />
            </label>
            <label className="sm:col-span-2">
              Project details <span className="font-normal text-[#485970]">(at least 20 characters)</span>
              <textarea
                id="contact-description"
                className={fieldClass}
                name="description"
                rows={4}
                placeholder="What would you like to build?"
                required
              />
            </label>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button className="button button-primary" type="submit">
                {status === 'sending' ? 'Sending…' : formEndpoint ? 'Send inquiry' : 'Continue to email'}
                <ArrowUpRight size={18} />
              </button>
              {whatsappNumber && (
                <button type="submit" value="whatsapp" className="button">
                  Use WhatsApp <MessageCircle size={18} />
                </button>
              )}
              {status === 'error' && (
                <button type="submit" value="email" className="button">Send by email instead</button>
              )}
              {!formEndpoint && !draftReady && (
                <span className="font-normal text-[#485970]">Review and send in your email app.</span>
              )}
            </div>
          </fieldset>
          <div role="status" className="text-sm text-[#485970] [&:not(:empty)]:mt-4">
            {status === 'sent' && !service && 'Thanks for getting in touch. We’ll reply by email.'}
            {draftReady && 'Send the draft in your email app. If it didn’t open, you can email us directly.'}
            {status === 'error' && 'We couldn’t send your inquiry. Please try again or send it by email.'}
          </div>
        </form>
      </div>
    </section>
  );
}
