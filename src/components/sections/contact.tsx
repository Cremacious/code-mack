'use client';

import { useState } from 'react';
import { Check, Send } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { Bubble } from '@/components/decor';

const NEEDS = ['An app', 'A website', 'Hosting', 'Not sure yet'];
const PERKS = ['A clear price for your project', 'A timeline estimate', 'Hosting options if you need them', 'No obligation, no pressure'];

const inputClass =
  'w-full rounded-2xl bg-[color:var(--sky)] border-2 border-transparent px-4 py-3.5 font-semibold text-[color:var(--ink)] placeholder:text-[#7d93b8] focus:outline-none focus:border-[color:var(--ocean)] focus:bg-white transition-colors';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [need, setNeed] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const message = need ? `Looking for: ${need}\n\n${form.message}` : form.message;
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, message }),
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="relative pt-14 pb-28">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-7">
        <Reveal variant="scale">
          <div className="grid lg:grid-cols-[.9fr_1.1fr] rounded-[40px] overflow-hidden shadow-[0_10px_0_rgba(11,46,107,.08),0_40px_80px_-40px_rgba(11,46,107,.5)]">
            <div
              className="relative overflow-hidden text-white p-8 sm:p-12"
              style={{ background: 'linear-gradient(150deg, #ff9a6b, #ff7a59 45%, #ff6b8a)' }}
            >
              <Bubble size={120} style={{ right: -30, bottom: -30 }} />
              <Bubble size={40} motion="bob2" style={{ right: 110, bottom: 90 }} />
              <h2 className="font-display font-extrabold text-[38px] sm:text-[46px] leading-[1.04]">Let&rsquo;s build your project.</h2>
              <p className="text-[17.5px] leading-relaxed font-semibold mt-3.5 text-white/95">
                Need an app, a website, or a cheaper home for the site you already have? Tell us about it.
              </p>
              <ul className="mt-7 grid gap-3">
                {PERKS.map((p) => (
                  <li key={p} className="flex items-center gap-3 font-extrabold text-[15.5px]">
                    <span className="w-[30px] h-[30px] rounded-full bg-white/25 grid place-items-center">
                      <Check className="w-4 h-4" strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 mt-8 relative">
                <div className="bg-white/20 rounded-[18px] px-4 py-3 font-extrabold text-sm">
                  <span className="block font-bold text-xs opacity-85">Based in</span>Sarasota, FL
                </div>
                <div className="bg-white/20 rounded-[18px] px-4 py-3 font-extrabold text-sm">
                  <span className="block font-bold text-xs opacity-85">We reply</span>Within 24 hours
                </div>
              </div>
            </div>

            <div className="bg-white p-8 sm:p-12">
              {status === 'sent' ? (
                <div className="h-full min-h-[380px] flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full grid place-items-center bg-[color:var(--sky)] text-[color:var(--ocean)] mb-5">
                    <Send className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-extrabold text-2xl mb-2">Message sent!</h3>
                  <p className="font-semibold text-[color:var(--ink-2)]">Thanks for reaching out. We&rsquo;ll be in touch within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-[18px]">
                  <fieldset>
                    <legend className="font-extrabold text-sm mb-2">What do you need?</legend>
                    <div className="flex flex-wrap gap-2">
                      {NEEDS.map((n) => {
                        const on = need === n;
                        return (
                          <button
                            key={n}
                            type="button"
                            aria-pressed={on}
                            onClick={() => setNeed(on ? null : n)}
                            className={`font-extrabold text-[13.5px] px-3.5 py-2 rounded-full transition-colors ${
                              on ? 'bg-[color:var(--ink)] text-white' : 'bg-[color:var(--sky)] text-[color:var(--ink-2)] hover:text-[color:var(--ink)]'
                            }`}
                          >
                            {n}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="block font-extrabold text-sm mb-2">Name</span>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        placeholder="Your name"
                        className={inputClass}
                      />
                    </label>
                    <label className="block">
                      <span className="block font-extrabold text-sm mb-2">Email</span>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        placeholder="you@email.com"
                        className={inputClass}
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="block font-extrabold text-sm mb-2">Message</span>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="Tell us about your project: an app, a new website, or hosting for an existing site."
                      className={`${inputClass} resize-none`}
                    />
                  </label>
                  {status === 'error' && (
                    <p className="text-sm font-bold text-[#c2410c]">Something went wrong. Please try again, or email us directly.</p>
                  )}
                  <button type="submit" disabled={status === 'sending'} className="btn btn-coral w-full disabled:opacity-70">
                    {status === 'sending' ? 'Sending…' : <>Send message <Send className="w-4 h-4" /></>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
