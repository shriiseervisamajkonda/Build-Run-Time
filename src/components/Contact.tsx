import { ArrowUpRight, Check, Copy, MessageCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { siteConfig } from '../config/site';
import { useSiteContent } from '../context/SiteContentContext';
import { ServiceSelect } from './ServiceSelect';

interface ContactProps {
  service: string;
  initialEmail?: string;
  onServiceChange: (id: string) => void;
}

const fieldClass =
  'mt-2 block w-full min-w-0 rounded-xl border border-[#cddbe8] bg-white px-4 py-3 text-base font-normal text-[#081d3e] placeholder:text-[#728197] transition focus:border-[#0092a0] focus:ring-3 focus:ring-[#0092a0]/15 focus-visible:outline-none';

export function Contact({ service, initialEmail = '', onServiceChange }: ContactProps) {
  const { brand, contactSection, servicesSection } = useSiteContent();
  const [copyNotice, setCopyNotice] = useState('');
  const [serviceError, setServiceError] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | { draftFor: string }>('idle');
  const draftReady = typeof status === 'object' && status.draftFor === service;

  const email = brand.email;
  const whatsappNumber = brand.whatsappNumber.trim();
  const { formEndpoint } = siteConfig;
  const activeServices = servicesSection.items.filter((item) => item.visible !== false);

  function buildDynamicWhatsAppUrl(message = `Hi ${brand.companyName}! I'd like to discuss a project.`) {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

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
    if (!field('name').reportValidity() || !field('email').reportValidity()) return;
    if (!service) {
      setServiceError('Please choose a service or select "Multiple services or undecided".');
      document.getElementById('contact-service')?.focus();
      return;
    }
    setServiceError('');

    if (!form.reportValidity()) return;

    const serviceName =
      activeServices.find((item) => item.id === service)?.title ?? 'Multiple services or undecided';
    const honeypot = (form.elements.namedItem('_gotcha') as HTMLInputElement | null)?.value || '';
    const data = {
      name,
      email: field('email').value.trim(),
      phone,
      service: serviceName,
      description,
      _gotcha: honeypot,
    };
    const channel = (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value');

    if (!formEndpoint || channel === 'email' || channel === 'whatsapp') {
      const message = [
        `Hello ${brand.companyName},`,
        '',
        service === 'multiple' ? 'I’d like help choosing a service.' : `I’m interested in ${serviceName}.`,
        description,
        '',
        name,
        data.email,
        phone,
      ].join('\n').trim();

      if (channel === 'whatsapp' && whatsappNumber) {
        window.open(buildDynamicWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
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
    <section className="section bg-[#f5f9fc]" id="contact" aria-labelledby="contact-title">
      <div className="container-main grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <p className="eyebrow">{contactSection.eyebrow}</p>
          <h2 className="section-title" id="contact-title">
            {contactSection.title}<span className="text-[#01b7be]">.</span>
          </h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-[#52647d]">
            {contactSection.subtitle}
          </p>
          <div className="mt-6 flex items-center gap-2">
            <a href={`mailto:${email}`} className="break-all text-lg font-semibold hover:text-[#008694]">
              {email}
            </a>
            <button
              className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-white hover:text-[#008694]"
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              title="Copy email address"
            >
              {copyNotice === 'Copied' ? <Check size={18} /> : <Copy size={17} />}
            </button>
          </div>
          <p className="text-sm text-[#52647d]" role="status">{copyNotice}</p>
          {whatsappNumber && (
            <a
              className="mt-3 inline-flex items-center gap-2 font-medium hover:text-[#008694]"
              href={buildDynamicWhatsAppUrl()}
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
            className="grid min-w-0 gap-5 text-sm font-semibold text-[#081d3e] sm:grid-cols-2"
            disabled={status === 'sending'}
          >
            {/* Invisible spam-bot honeypot field */}
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="sr-only"
            />
            <label>
              Name
              <input id="contact-name" className={fieldClass} name="name" autoComplete="name" maxLength={120} required />
            </label>
            <label>
              Email
              <input
                id="contact-email"
                className={fieldClass}
                type="email"
                name="email"
                defaultValue={initialEmail}
                autoComplete="email"
                pattern=".+@.+\..{2,}"
                maxLength={180}
                required
              />
            </label>
            <div className="min-w-0">
              <label htmlFor="contact-service" className="block">
                Service
              </label>
              <ServiceSelect
                id="contact-service"
                value={service}
                disabled={status === 'sending'}
                invalid={Boolean(serviceError)}
                options={[
                  ...activeServices.map((item) => ({ value: item.id, label: item.title })),
                  { value: 'multiple', label: 'Multiple services or undecided' },
                ]}
                onChange={(next) => {
                  setServiceError('');
                  onServiceChange(next);
                }}
              />
              {serviceError && (
                <p className="mt-1.5 text-xs font-medium text-[#c93434]" role="alert">
                  {serviceError}
                </p>
              )}
            </div>
            <label>
              Phone <span className="font-normal text-[#52647d]">(optional)</span>
              <input id="contact-phone" className={fieldClass} type="tel" name="phone" autoComplete="tel" maxLength={30} />
            </label>
            <label className="sm:col-span-2">
              Project details <span className="font-normal text-[#52647d]">(at least 20 characters)</span>
              <textarea
                id="contact-description"
                className={fieldClass}
                name="description"
                rows={4}
                maxLength={4000}
                placeholder="What would you like to build?"
                required
              />
            </label>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button className="button button-primary" type="submit">
                {status === 'sending' ? 'Sending…' : formEndpoint ? 'Send inquiry' : contactSection.submitLabel}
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
                <span className="font-normal text-[#52647d]">Review and send in your email app.</span>
              )}
            </div>
          </fieldset>
          <div role="status" className="text-sm text-[#52647d] [&:not(:empty)]:mt-4">
            {status === 'sent' && !service && 'Thanks for getting in touch. We’ll reply by email.'}
            {draftReady && 'Send the draft in your email app. If it didn’t open, you can email us directly.'}
            {status === 'error' && 'We couldn’t send your inquiry. Please try again or send it by email.'}
          </div>
        </form>
      </div>
    </section>
  );
}
