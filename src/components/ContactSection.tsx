import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Copy, Loader2, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolio';

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'error';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [honey, setHoney] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [fallbackHref, setFallbackHref] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;

    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle');
      setStatusMessage(null);
      setFallbackHref(null);
      return;
    }

    if (honey.trim()) {
      return;
    }

    const mailtoFallback = buildMailtoHref(PROFILE.email, values);
    setStatus('sending');
    setStatusMessage(null);
    setFallbackHref(null);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          _subject: `Portfolio inquiry from ${values.name.trim()}`,
          _replyto: values.email.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      const isSuccess =
        response.ok && (data?.success === true || data?.success === 'true');

      if (isSuccess) {
        setStatus('sent');
        setStatusMessage(`Message sent directly to ${PROFILE.email}. I’ll reply soon.`);
        setValues({ name: '', email: '', message: '' });
        return;
      }

      const rawMessage = data?.message ?? '';
      if (/activat/i.test(rawMessage)) {
        setStatus('error');
        setStatusMessage(
          `One-time setup needed: please click the activation link FormSubmit sent to ${PROFILE.email}, then try again.`,
        );
        setFallbackHref(mailtoFallback);
        return;
      }

      throw new Error(rawMessage || 'Failed to send message.');
    } catch {
      setStatus('error');
      setStatusMessage(
        'Could not send automatically right now. You can send it directly from your email app instead.',
      );
      setFallbackHref(mailtoFallback);
    }
  };

  const updateField = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status !== 'idle') {
      setStatus('idle');
      setStatusMessage(null);
      setFallbackHref(null);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-black/10 bg-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[380px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(237,28,36,0.16)_0%,rgba(255,107,44,0.10)_48%,transparent_75%)] blur-3xl"
      />
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 py-20 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#C8102E]">Contact</p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,4.4vw,3.4rem)] leading-[1.03] font-extrabold tracking-[-0.035em] text-[#0E1118]">
              Let’s build something{' '}
              <span className="radeon-text-gradient">sharp.</span>
            </h2>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-[#454E5F] md:text-base">
              {PROFILE.availability} Email is the fastest way to reach me.
            </p>

            <ul className="mt-10 divide-y divide-black/10 border-y border-black/10">
              <li className="flex flex-wrap items-center justify-between gap-4 py-5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex flex-col gap-0.5 transition-colors hover:text-[#D9480F]"
                >
                  <span className="text-sm font-semibold text-[#0E1118] group-hover:text-[#D9480F]">
                    Email
                  </span>
                  <span className="font-mono text-xs text-[#4D5566] break-all">
                    {PROFILE.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-black/15 bg-[#F7F8FC] px-3 py-1.5 text-xs font-semibold text-[#0E1118] whitespace-nowrap shrink-0 transition-colors hover:border-[#D9480F] hover:text-[#D9480F]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0E7490]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </li>

              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-[#0E7490]"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-[#0E1118] group-hover:text-[#0E7490]">
                      LinkedIn
                    </span>
                    <span className="font-mono text-xs text-[#4D5566] break-all">
                      {PROFILE.linkedinDisplay}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#4D5566] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0E7490]"
                    aria-hidden="true"
                  />
                </a>
              </li>

              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-[#6D28D9]"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-[#0E1118] group-hover:text-[#6D28D9]">
                      GitHub
                    </span>
                    <span className="font-mono text-xs text-[#4D5566] break-all">
                      {PROFILE.githubDisplay}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#4D5566] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#6D28D9]"
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-black/10 bg-[#F7F8FC] p-6 shadow-[0_20px_50px_-30px_rgba(200,16,46,0.2)] md:p-8"
            >
              <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0E1118]">
                Send a message
              </h3>
              <p className="mt-1.5 text-sm text-[#4D5566]">
                Messages are sent directly to {PROFILE.email}.
              </p>

              <input
                type="text"
                name="_honey"
                value={honey}
                onChange={(event) => setHoney(event.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#0E1118]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-md border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#0E1118] placeholder:text-[#8A92A1] transition-colors focus:border-[#C8102E] focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#C8102E]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#0E1118]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-md border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#0E1118] placeholder:text-[#8A92A1] transition-colors focus:border-[#C8102E] focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#C8102E]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#0E1118]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(event) => updateField('message', event.target.value)}
                    placeholder="Tell me about the internship, project, or collaboration..."
                    className="mt-1.5 w-full resize-y rounded-md border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#0E1118] placeholder:text-[#8A92A1] transition-colors focus:border-[#C8102E] focus:outline-none"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#C8102E]">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="radeon-btn inline-flex min-h-[44px] items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send</span>
                    </>
                  )}
                </button>
              </div>

              {status === 'sent' && statusMessage && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#0E7490]/25 bg-[#ECFEFF] p-4 text-sm text-[#0E1118]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0E7490]"
                    aria-hidden="true"
                  />
                  <p className="font-medium">{statusMessage}</p>
                </div>
              )}

              {status === 'error' && statusMessage && (
                <div
                  role="alert"
                  className="mt-5 rounded-lg border border-[#C8102E]/25 bg-[#FFF1F3] p-4 text-sm text-[#0E1118]"
                >
                  <p className="font-medium">{statusMessage}</p>
                  {fallbackHref && (
                    <a
                      href={fallbackHref}
                      className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#C8102E] underline underline-offset-4 hover:text-[#EA580C]"
                    >
                      <span>Open in your email app</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
