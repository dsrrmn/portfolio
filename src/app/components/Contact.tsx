import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { MaskedReveal, VIEWPORT_CONFIG } from './EditorialReveal';

const EMAIL_ADDRESS = 'desir.arm4n@proton.me';

export function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL_ADDRESS;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error ? err.message : 'Failed to send message',
      );
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto border-x border-border px-6 sm:px-10 lg:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Details & Copy Email (5 cols) */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary mb-4">
              05 / CONTACT
            </p>
            <MaskedReveal className="mb-5">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                Get In Touch
              </h2>
            </MaskedReveal>
            <p className="text-base text-muted-foreground leading-relaxed max-w-xl mb-8">
              I&apos;m taking on freelance projects. If you have something in
              mind, let&apos;s talk. Whether you need a quick prototype or a
              full build, say hi — I&apos;ll get back to you.
            </p>

            <div className="border-t border-border divide-y divide-border">
              {/* Email + One-Click Copy */}
              <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <Mail
                    size={16}
                    className="text-primary mt-1 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground mb-1">
                      EMAIL
                    </div>
                    <a
                      href={`mailto:${EMAIL_ADDRESS}`}
                      className="inline-flex min-h-11 md:min-h-8 items-center py-2 -my-2 font-mono text-sm text-foreground hover:text-primary transition-colors break-all"
                    >
                      {EMAIL_ADDRESS}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-11 md:min-h-9 items-center gap-1.5 self-start sm:self-center border border-input bg-card px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] text-foreground hover:border-foreground transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check size={13} className="text-primary" />
                      <span className="text-primary font-medium">Copied ✓</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="py-5 flex items-start gap-3">
                <Phone
                  size={16}
                  className="text-primary mt-1 flex-shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground mb-1">
                    PHONE
                  </div>
                  <a
                    href="tel:+639606587513"
                    className="inline-flex min-h-11 md:min-h-8 items-center py-2 -my-2 font-mono text-sm text-foreground hover:text-primary transition-colors"
                  >
                    +(63) 960 658 7513
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="py-5 flex items-start gap-3">
                <MapPin
                  size={16}
                  className="text-primary mt-1 flex-shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground mb-1">
                    LOCATION
                  </div>
                  <p className="text-sm text-foreground">
                    Legazpi · Available for remote work worldwide
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Inquiry Form (7 cols) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 border border-border bg-card"
          >
            <div className="flex items-center justify-between border-b border-border px-6 sm:px-8 py-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              <span>INQUIRY DISPATCH</span>
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 lg:p-10 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground mb-2"
                  >
                    01 // Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    disabled={status === 'loading'}
                    placeholder="Your name"
                    className="w-full border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring focus-visible:outline-none transition-colors disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground mb-2"
                  >
                    02 // Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={status === 'loading'}
                    placeholder="your@email.com"
                    className="w-full border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring focus-visible:outline-none transition-colors disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground mb-2"
                >
                  03 // Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  disabled={status === 'loading'}
                  placeholder="Tell me about your project, timeline, or idea..."
                  className="w-full border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring focus-visible:outline-none transition-colors resize-none disabled:opacity-60"
                />
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="border border-emerald-600/40 bg-emerald-500/10 px-4 py-3 font-mono text-xs text-emerald-700 dark:text-emerald-300"
                >
                  Message sent! I&apos;ll get back to you soon.
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="border border-destructive/40 bg-destructive/10 px-4 py-3 font-mono text-xs text-destructive"
                >
                  {errorMessage}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-border">
                <p className="font-mono text-xs text-muted-foreground">
                  Direct dispatch · Typical reply within 24h
                </p>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex min-h-11 items-center justify-center gap-2.5 bg-primary px-8 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>
                    {status === 'loading' ? 'Sending...' : 'Send message'}
                  </span>
                  {status !== 'loading' && <ArrowRight size={15} />}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
