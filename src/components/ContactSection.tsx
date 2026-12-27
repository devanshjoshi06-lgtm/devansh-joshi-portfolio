import React, { useState, useRef, useEffect } from 'react';
import { person } from '../content';
import { Mail, Phone, CheckCircle2, Send, Copy, Check, Globe, ChevronDown, ExternalLink } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppButton';

const BehanceIcon: React.FC<{ className?: string }> = ({ className = 'size-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M8.84 10.835c.868-.422 1.384-1.158 1.384-2.164 0-1.996-1.487-2.671-3.364-2.671H2v11.838h5.004c2.164 0 3.741-1.028 3.741-3.307 0-1.423-.658-2.461-1.905-2.696zM4.343 7.839h2.251c.855 0 1.464.262 1.464 1.189 0 .828-.563 1.242-1.417 1.242H4.343V7.839zm2.495 8.158H4.343v-3.095h2.541c1.054 0 1.688.458 1.688 1.547 0 1.077-.704 1.548-1.734 1.548zM14.791 7.674h4.716V6.26h-4.716v1.414zm2.404 1.473c-2.671 0-4.479 1.988-4.479 4.544 0 2.662 1.747 4.442 4.443 4.442 2.025 0 3.493-.967 4.075-2.704h-2.067c-.276.622-.949.948-1.925.948-1.266 0-2.066-.742-2.171-2.055h6.284c.104-3.133-1.454-5.175-4.16-5.175zm-2.111 3.702c.13-1.069.855-1.919 2.066-1.919 1.163 0 1.889.814 1.983 1.919h-4.049z" />
  </svg>
);

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'size-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = 'size-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [lastSubmission, setLastSubmission] = useState<{
    service: string;
    name: string;
    email: string;
    message: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [mailMenuOpen, setMailMenuOpen] = useState(false);
  const mailMenuRef = useRef<HTMLDivElement>(null);
  const [selectedService, setSelectedService] = useState('Social & Mail Creatives');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  useEffect(() => {
    if (!mailMenuOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (mailMenuRef.current && !mailMenuRef.current.contains(e.target as Node)) {
        setMailMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMailMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mailMenuOpen]);

  const mailSubject = encodeURIComponent('Design Project Inquiry');
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${person.email}&su=${mailSubject}`;
  const outlookWebUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${person.email}&subject=${mailSubject}`;
  const mailtoUrl = `mailto:${person.email}?subject=${mailSubject}`;

  const crafts = [
    'Social & Mail Creatives',
    'Brochures & Visiting Cards',
    'Event Posters & Certificates',
    'PPT Decks & PDFs',
    'Photo Retouch & Redrawing',
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(person.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(person.phoneRaw);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const buildWhatsAppInquiryUrl = (
    payload = { service: selectedService, ...formData }
  ) => {
    const text = [
      `Hi Devansh! I'd like to discuss a design project.`,
      ``,
      `*Service:* ${payload.service}`,
      `*Name:* ${payload.name || 'Not provided'}`,
      `*Email:* ${payload.email || 'Not provided'}`,
      `*Brief:* ${payload.message || 'Not provided'}`,
    ].join('\n');
    return `https://wa.me/91${person.phoneRaw}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setSubmitError(null);

    const payload = {
      service: selectedService,
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${person.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Portfolio Inquiry: ${payload.service} — ${payload.name}`,
          _template: 'table',
          _captcha: 'false',
          service: payload.service,
          name: payload.name,
          email: payload.email,
          message: payload.message,
        }),
      });

      const data = await res.json().catch(() => ({}));
      const isOk =
        res.ok && (data?.success === true || data?.success === 'true' || data?.success === undefined);

      if (!isOk) {
        throw new Error(
          typeof data?.message === 'string' && data.message
            ? data.message
            : 'Could not deliver via email right now.'
        );
      }

      setLastSubmission(payload);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      setSubmitError(
        msg && msg.toLowerCase().includes('activation')
          ? `One-time setup: Please check ${person.email} and click "Activate Form" in the FormSubmit email, then try again (or send via WhatsApp below).`
          : 'Email delivery could not be reached right now — you can send your brief directly on WhatsApp below.'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <footer id="contact" className="relative z-30 border-t border-line/80 bg-field/40 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-20 pb-12 select-none">
      <div className="mx-auto max-w-[1720px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left Column: Highlighted Headline + Clean Contact Tiles */}
          <div className="space-y-6 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-line/80 bg-field/80 px-3.5 py-1 font-mono text-xs font-semibold tracking-wider text-mute uppercase backdrop-blur-md">
              <Mail className="size-3.5 text-disc" />
              <span>Let’s Collaborate</span>
            </span>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-ink leading-[1.03]">
              LET’S BUILD SOMETHING <span className="text-disc">BOLD.</span>
            </h2>

            <p className="font-sans text-base leading-relaxed text-mute">
              Need crisp brand visuals, social creatives, or print collateral? Reach out directly—I reply within 24 hours.
            </p>

            {/* Email & Phone Copy Cards */}
            <div className="space-y-3 pt-1">
              <div className="relative z-20 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 rounded-2xl border border-line/80 bg-page/80 px-4 py-3.5 backdrop-blur-sm">
                <a
                  href={mailtoUrl}
                  className="inline-flex min-w-0 items-center gap-2.5 font-mono text-xs sm:text-sm font-bold text-ink hover:text-disc transition-colors truncate select-all"
                  title="Email via Outlook or Default Mail App"
                >
                  <Mail className="size-4 text-disc shrink-0" />
                  <span className="truncate">{person.email}</span>
                </a>
                <div className="flex shrink-0 items-center gap-2">
                  <div ref={mailMenuRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setMailMenuOpen((v) => !v)}
                      aria-expanded={mailMenuOpen}
                      aria-haspopup="menu"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-disc px-3 py-1.5 font-mono text-xs font-bold text-white hover:bg-disc/90 transition-all active:scale-95 cursor-pointer"
                      title="Compose in Gmail or Outlook"
                    >
                      <Mail className="size-3.5" />
                      <span>Mail</span>
                      <ChevronDown className={`size-3 transition-transform duration-200 ${mailMenuOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {mailMenuOpen && (
                      <div
                        role="menu"
                        className="absolute left-0 sm:left-auto sm:right-0 top-full mt-2 w-56 rounded-2xl border border-line/80 bg-field/95 p-1.5 shadow-2xl backdrop-blur-xl z-50"
                      >
                        <a
                          role="menuitem"
                          href={gmailUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setMailMenuOpen(false)}
                          className="flex items-center justify-between rounded-xl px-3 py-2 font-mono text-xs font-semibold text-ink hover:bg-disc hover:text-white transition-colors"
                        >
                          <span>Open in Gmail</span>
                          <ExternalLink className="size-3 opacity-70" />
                        </a>
                        <a
                          role="menuitem"
                          href={outlookWebUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setMailMenuOpen(false)}
                          className="flex items-center justify-between rounded-xl px-3 py-2 font-mono text-xs font-semibold text-ink hover:bg-disc hover:text-white transition-colors"
                        >
                          <span>Open in Outlook Web</span>
                          <ExternalLink className="size-3 opacity-70" />
                        </a>
                        <a
                          role="menuitem"
                          href={mailtoUrl}
                          onClick={() => setMailMenuOpen(false)}
                          className="flex items-center justify-between rounded-xl px-3 py-2 font-mono text-xs font-semibold text-ink hover:bg-disc hover:text-white transition-colors"
                        >
                          <span>Outlook / Mail App</span>
                          <Mail className="size-3 opacity-70" />
                        </a>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line/80 bg-field px-3 py-1.5 font-mono text-xs font-bold text-ink hover:bg-disc hover:text-white transition-all active:scale-95 cursor-pointer"
                  >
                    {copiedEmail ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
                    <span>{copiedEmail ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 rounded-2xl border border-line/80 bg-page/80 px-4 py-3.5 backdrop-blur-sm">
                <a
                  href={`tel:${person.phone}`}
                  className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-sm font-bold text-ink hover:text-disc transition-colors select-all"
                >
                  <Phone className="size-4 text-disc shrink-0" />
                  <span>{person.phone}</span>
                </a>
                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={person.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-1.5 font-mono text-xs font-bold text-white hover:bg-[#22c35e] transition-all active:scale-95"
                    title="Chat on WhatsApp"
                  >
                    <WhatsAppIcon className="size-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line/80 bg-field px-3 py-1.5 font-mono text-xs font-bold text-ink hover:bg-disc hover:text-white transition-all active:scale-95 cursor-pointer"
                  >
                    {copiedPhone ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
                    <span>{copiedPhone ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Location & Brand-Colored Social Icon Links */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-mute">
                <Globe className="size-3.5 text-disc" />
                <span>{person.location} ({person.timezone})</span>
              </span>

              <div className="flex items-center gap-2.5">
                <a
                  href={person.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Behance"
                  title="Behance"
                  className="flex size-10 items-center justify-center rounded-xl bg-[#1769FF] text-white shadow-sm transition-all duration-200 hover:scale-110 hover:bg-[#1769FF]/90 active:scale-95"
                >
                  <BehanceIcon className="size-5" />
                </a>

                <a
                  href={person.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                  className="flex size-10 items-center justify-center rounded-xl text-white shadow-sm transition-all duration-200 hover:scale-110 active:scale-95"
                  style={{
                    background:
                      'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                  }}
                >
                  <InstagramIcon className="size-5" />
                </a>

                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="flex size-10 items-center justify-center rounded-xl bg-[#0A66C2] text-white shadow-sm transition-all duration-200 hover:scale-110 hover:bg-[#0A66C2]/90 active:scale-95"
                >
                  <LinkedInIcon className="size-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Streamlined Quick Project Brief */}
          <div className="rounded-3xl border border-line/80 bg-page/90 p-7 sm:p-9 shadow-2xl lg:col-span-7 backdrop-blur-xl">
            {submitted ? (
              <div className="flex h-full min-h-[340px] flex-col items-center justify-center text-center space-y-4">
                <div className="flex size-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                  <CheckCircle2 className="size-9" />
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-black text-ink">
                  Inquiry Sent!
                </h3>
                <p className="max-w-md font-sans text-sm sm:text-base text-mute leading-relaxed">
                  Thanks {lastSubmission?.name || 'friend'}! Your brief for{' '}
                  <strong>{lastSubmission?.service || selectedService}</strong> has been emailed to{' '}
                  <span className="text-ink font-medium">{person.email}</span>.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppInquiryUrl(
                      lastSubmission || { service: selectedService, ...formData }
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 font-mono text-xs font-bold uppercase text-white shadow-md hover:bg-[#22c55e] transition-all"
                  >
                    <WhatsAppIcon className="size-4" />
                    <span>Also Send on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-full border border-line px-6 py-2.5 font-mono text-xs font-bold uppercase text-ink hover:bg-field transition-all cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-display text-2xl font-black tracking-tight text-ink">
                  Start a Conversation
                </h3>

                {/* Quick Discipline Selector */}
                <div>
                  <label className="block font-mono text-xs font-bold tracking-wider text-mute uppercase mb-2.5">
                    What do you need designed?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {crafts.map((craft) => (
                      <button
                        key={craft}
                        type="button"
                        onClick={() => setSelectedService(craft)}
                        className={`rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition-all cursor-pointer ${
                          selectedService === craft
                            ? 'bg-disc text-white shadow-md'
                            : 'border border-line/70 bg-field/80 text-mute hover:text-ink'
                        }`}
                      >
                        {craft}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl border border-line bg-field px-4 py-3 font-sans text-sm outline-none transition-colors focus:border-disc text-ink placeholder:text-mute"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email *"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-xl border border-line bg-field px-4 py-3 font-sans text-sm outline-none transition-colors focus:border-disc text-ink placeholder:text-mute"
                  />
                </div>

                {/* Brief */}
                <textarea
                  rows={3}
                  required
                  placeholder="Tell me briefly about your brand, deliverables, or timeline..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-xl border border-line bg-field px-4 py-3 font-sans text-sm outline-none transition-colors focus:border-disc text-ink resize-none placeholder:text-mute"
                />

                {submitError && (
                  <p className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 font-sans text-xs text-amber-500">
                    {submitError}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-disc py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-disc/90 hover:shadow-xl active:scale-98 disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="size-4" />
                    <span>{sending ? 'Sending...' : 'Send via Email'}</span>
                  </button>

                  <a
                    href={buildWhatsAppInquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#22c55e] hover:shadow-xl active:scale-98 cursor-pointer"
                  >
                    <WhatsAppIcon className="size-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Clean Centered Footer Colophon */}
        <div className="mt-14 flex items-center justify-center border-t border-line/60 pt-7 text-center text-xs text-mute font-mono">
          <div className="flex items-center justify-center gap-2">
            <span className="size-2 rounded-full bg-disc" />
            <span>© {Math.max(2027, new Date().getFullYear())} Devansh Joshi · Graphic Designer, Mumbai</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
