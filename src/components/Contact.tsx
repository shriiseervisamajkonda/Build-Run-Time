import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { buildWhatsAppUrl, siteConfig } from '../config/site';
import { services } from '../data/services';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  description: string;
}

type FormErrors = Partial<Record<keyof ContactFormValues, string>>;

interface ContactProps {
  preselectedService: string;
}

const SERVICE_OPTIONS = [
  ...services.map((s) => s.title),
  'Complete Digital Package / Multiple Services',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: ContactFormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid phone number (7–15 digits).';
  }

  if (!values.service) {
    errors.service = 'Please select the service you need.';
  }

  if (values.description.trim().length < 20) {
    errors.description =
      'Please share at least 20 characters describing your project goals or timeline.';
  }

  return errors;
}

export function Contact({ preselectedService }: ContactProps) {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    phone: '',
    service: '',
    description: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Sync service dropdown when user clicks a service card or portfolio CTA
  useEffect(() => {
    if (!preselectedService) return;
    const matched =
      SERVICE_OPTIONS.find(
        (opt) => opt.toLowerCase() === preselectedService.toLowerCase(),
      ) ??
      SERVICE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(preselectedService.toLowerCase().split(' ')[0] ?? ''),
      ) ??
      '';

    if (matched) {
      setValues((prev) => ({ ...prev, service: matched }));
      setErrors((prev) => ({ ...prev, service: undefined }));
      setSubmittedData(null);
    }
  }, [preselectedService]);

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard permission is unavailable
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  const formatInquiryMessage = (data: ContactFormValues) =>
    [
      `Hello ${siteConfig.companyName} team,`,
      '',
      `Name: ${data.name.trim()}`,
      `Email: ${data.email.trim()}`,
      `Phone: ${data.phone.trim()}`,
      `Service Required: ${data.service}`,
      '',
      'Project Description:',
      data.description.trim(),
    ].join('\n');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateForm(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      if (siteConfig.formEndpoint) {
        const res = await fetch(siteConfig.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(values),
        });
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
      }

      setSubmittedData({ ...values });
      setValues({
        name: '',
        email: '',
        phone: '',
        service: '',
        description: '',
      });
      setErrors({});
    } catch {
      setSubmitError(
        'Could not send directly right now. Please use WhatsApp or Email below—your message is preserved.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="border-t border-slate-100 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact Us"
            title="Ready to Build Something Remarkable?"
            description="Tell us about your idea, timeline, or goals. Reach out via the form below, WhatsApp, or direct email."
          />
        </Reveal>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Channels Column */}
          <Reveal className="space-y-5 lg:col-span-5">
            {/* WhatsApp Card */}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-[0_16px_36px_-16px_rgba(13,148,136,0.2)]"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-gradient text-white shadow-xs">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-semibold tracking-wider text-[#0D9488] uppercase">
                    Instant Messaging
                  </span>
                  <h3 className="mt-0.5 text-lg font-bold text-[#1A1E4E]">Chat on WhatsApp</h3>
                  <p className="mt-1 text-sm text-[#475569]">
                    Quick project estimates, voice notes, or immediate consultation ({siteConfig.phoneDisplay}).
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0D9488]"
                aria-hidden="true"
              />
            </a>

            {/* Email Card */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-300 hover:border-teal-300">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-teal-200/80 bg-teal-50 text-[#0D9488]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-semibold tracking-wider text-[#0D9488] uppercase">
                    Direct Email
                  </span>
                  <h3 className="mt-0.5 text-lg font-bold text-[#1A1E4E]">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="break-all hover:text-[#0D9488]"
                    >
                      {siteConfig.email}
                    </a>
                  </h3>
                  <p className="mt-1 text-sm text-[#475569]">
                    Send RFPs, briefs, or design references anytime.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <a
                      href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                        'New Project Inquiry — Build Run Time',
                      )}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#1A1E4E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0D9488]"
                    >
                      <span>Open Mail App</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#1A1E4E] transition-colors hover:border-teal-300 hover:text-[#0D9488]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* SLA & Expectations Box */}
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#1A1E4E] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
                <span>{siteConfig.responseSla}</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                  <span>Free 30-minute discovery consultation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                  <span>Clear milestone breakdown &amp; transparent pricing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                  <span>NDA-friendly and 100% IP ownership for clients</span>
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Right Validated Contact Form */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_20px_56px_-24px_rgba(26,30,78,0.12)] sm:p-9">
              {submittedData ? (
                <div role="status" aria-live="polite" className="py-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-gradient text-white shadow-sm">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-[#1A1E4E]">
                    Thank you, {submittedData.name}!
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
                    {siteConfig.formEndpoint
                      ? 'Your project inquiry has been submitted. Our team will review your requirements and follow up shortly.'
                      : 'Your project brief is validated and ready. Choose your preferred channel below to dispatch it directly to our team:'}
                  </p>

                  <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-sm text-[#334155]">
                    <div>
                      <span className="font-semibold text-[#1A1E4E]">Service:</span>{' '}
                      {submittedData.service}
                    </div>
                    <div className="mt-1">
                      <span className="font-semibold text-[#1A1E4E]">Contact:</span>{' '}
                      {submittedData.email} • {submittedData.phone}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(formatInquiryMessage(submittedData))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-teal-gradient px-6 py-3 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                        `Project Inquiry: ${submittedData.service} (${submittedData.name})`,
                      )}&body=${encodeURIComponent(formatInquiryMessage(submittedData))}`}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#1A1E4E] transition-colors hover:border-[#0D9488] hover:text-[#0D9488]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="inline-flex items-center rounded-full px-4 py-3 text-sm font-medium text-[#475569] hover:text-[#1A1E4E]"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#1A1E4E]"
                      >
                        Name <span className="text-[#0D9488]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Alex Morgan"
                        value={values.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#1A1E4E] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                            : 'border-slate-200 focus:border-[#0D9488] focus:ring-teal-100'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#1A1E4E]"
                      >
                        Email <span className="text-[#0D9488]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="alex@company.com"
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#1A1E4E] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                          errors.email
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                            : 'border-slate-200 focus:border-[#0D9488] focus:ring-teal-100'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-[#1A1E4E]"
                      >
                        Phone Number <span className="text-[#0D9488]">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={values.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                        className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#1A1E4E] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                          errors.phone
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                            : 'border-slate-200 focus:border-[#0D9488] focus:ring-teal-100'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="contact-phone-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Service Required */}
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-semibold text-[#1A1E4E]"
                      >
                        Service Required <span className="text-[#0D9488]">*</span>
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        required
                        value={values.service}
                        onChange={(e) => handleFieldChange('service', e.target.value)}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'contact-service-error' : undefined}
                        className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#1A1E4E] transition-colors focus:outline-none focus:ring-2 ${
                          errors.service
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                            : 'border-slate-200 focus:border-[#0D9488] focus:ring-teal-100'
                        }`}
                      >
                        <option value="">Select a service...</option>
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p
                          id="contact-service-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Project Description */}
                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="contact-description"
                        className="block text-sm font-semibold text-[#1A1E4E]"
                      >
                        Project Description <span className="text-[#0D9488]">*</span>
                      </label>
                      <span className="font-mono text-[11px] text-slate-400">
                        {values.description.trim().length}/20+ chars
                      </span>
                    </div>
                    <textarea
                      id="contact-description"
                      name="description"
                      rows={4}
                      required
                      placeholder="Tell us about your project, goals, target audience, and preferred timeline..."
                      value={values.description}
                      onChange={(e) => handleFieldChange('description', e.target.value)}
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={
                        errors.description ? 'contact-description-error' : undefined
                      }
                      className={`mt-2 w-full resize-y rounded-xl border bg-white px-4 py-3 text-sm text-[#1A1E4E] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                        errors.description
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                          : 'border-slate-200 focus:border-[#0D9488] focus:ring-teal-100'
                      }`}
                    />
                    {errors.description && (
                      <p
                        id="contact-description-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.description}</span>
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-gradient px-7 py-3.5 text-base font-semibold text-white shadow-[0_12px_28px_-8px_rgba(13,148,136,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-8px_rgba(13,148,136,0.55)] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                    >
                      <span>{submitting ? 'Sending Inquiry...' : 'Submit Inquiry'}</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
