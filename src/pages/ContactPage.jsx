import { useState } from 'react';

const WHATSAPP_URL =
  "https://wa.me/919388599000?text=Hi%20Blue%20Spice%2C%20I%20have%20a%20question%20about...";

export default function ContactPage() {
  const [data, setData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');


  const set = (k, v) => setData((d) => ({ ...d, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!data.name.trim() || !data.email.trim() || !data.message.trim()) return;
    setSubmitting(true);
    setErrorMsg('');
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          access_key: "4a1b9f71-877f-47ce-9627-e818691a2b11",
          subject: "New Contact Form Message",
          from_name: "Blue Spice Holidays Website",
          replyto: data.email,
          name: data.name,
          email: data.email,
          phone: data.phone || 'N/A',
          message: data.message,
        })
      });
      if (response.ok) {
        setSubmitted(true);
      } else {
        setErrorMsg('Failed to send message. Please try again or reach us on WhatsApp.');
      }
    } catch (err) {
      setErrorMsg('Network error. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-brand-surface pt-24 min-h-screen text-brand-ink">
      <section className="relative bg-brand-ink text-white py-24 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/30 via-brand-ink to-brand-ink opacity-90 z-0" />
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <img
            src="/android-chrome-192x192.png"
            alt="Blue Spice Holidays Logo"
            className="w-14 h-14 object-contain rounded-lg bg-white/10 p-2 border border-white/20 shadow-lg mb-5"
          />
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand-accent/20 text-brand-accent border border-brand-accent/30">
            Get In Touch
          </span>
          <h1 className="serif-font text-4xl sm:text-5xl font-bold mt-4 leading-tight">
            Talk to a <span className="accent-serif text-brand-accent">Travel Specialist</span>
          </h1>
          <p className="mt-4 text-white/70 max-w-2xl mx-auto text-base sm:text-lg">
            Reach us by phone, WhatsApp, or send a message below and we'll get back to you within one working day.
          </p>
        </div>
      </section>

      <section className="py-20 max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Direct contact details */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">Direct Lines</span>
            <h2 className="serif-font text-2xl sm:text-3xl font-bold text-brand-ink mt-2 mb-8">Reach Us Directly</h2>

            <div className="space-y-4">
              <a
                href="tel:+919388599000"
                className="flex items-center gap-4 p-5 rounded-premium border border-brand-surface-cool bg-white hover:border-brand-ink transition-colors"
                data-umami-event="Phone Contact Page Click"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-accent/10 text-brand-accent">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h1.5a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106a1.125 1.125 0 00-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97a1.125 1.125 0 00.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
                </span>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-wider text-brand-muted">Call Us</p>
                  <p className="text-sm font-semibold text-brand-ink mt-0.5">+91 93885 99000</p>
                </div>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-premium border border-brand-surface-cool bg-white hover:border-brand-ink transition-colors"
                data-umami-event="WhatsApp Contact Page Click"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-accent/10 text-brand-accent">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Z" /></svg>
                </span>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-wider text-brand-muted">WhatsApp</p>
                  <p className="text-sm font-semibold text-brand-ink mt-0.5">Chat with a specialist</p>
                </div>
              </a>

              <a
                href="https://www.google.com/maps?cid=13268797669224766123"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-premium border border-brand-surface-cool bg-white hover:border-brand-ink transition-colors"
                data-umami-event="Office Map Contact Page Click"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-accent/10 text-brand-accent">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                </span>
                <address className="not-italic">
                  <p className="text-[10px] uppercase font-bold tracking-wider text-brand-muted">Our Office</p>
                  <p className="text-sm font-semibold text-brand-ink mt-0.5">Shreeji, Temple Road, Kadavanthra, Kochi, Kerala 682020</p>
                </address>
              </a>

              {/* Separate, Noticeable Social Media Buttons */}
              <div className="pt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-3">Connect On Social Media</p>
                <div className="space-y-3">
                  
                  {/* Instagram Button */}
                  <a
                    href="https://www.instagram.com/bluespiceholidays/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-4 rounded-premium border border-pink-200/80 bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50 hover:border-pink-400 hover:shadow-md transition-all duration-300"
                    data-umami-event="Instagram Contact Page Click"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white shadow-sm group-hover:scale-105 transition-transform">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                        </svg>
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                          Instagram
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-pink-100 text-pink-700 font-semibold">@bluespiceholidays</span>
                        </p>
                        <p className="text-xs text-slate-600">Follow tour highlights, photos & reels</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-pink-600 group-hover:translate-x-1 transition-transform flex items-center gap-1 shrink-0">
                      Follow <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                    </span>
                  </a>

                  {/* YouTube Button */}
                  <a
                    href="https://www.youtube.com/@bluespicetours"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-4 rounded-premium border border-red-200/80 bg-gradient-to-r from-red-50 to-rose-50 hover:border-red-400 hover:shadow-md transition-all duration-300"
                    data-umami-event="YouTube Contact Page Click"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FF0000] text-white shadow-sm group-hover:scale-105 transition-transform">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                          YouTube
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-red-100 text-red-700 font-semibold">@bluespicetours</span>
                        </p>
                        <p className="text-xs text-slate-600">Watch video vlogs & travel reviews</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-red-600 group-hover:translate-x-1 transition-transform flex items-center gap-1 shrink-0">
                      Subscribe <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                    </span>
                  </a>

                  {/* Facebook Button */}
                  <a
                    href="https://www.facebook.com/bluespiceholidayz/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-4 rounded-premium border border-blue-200/80 bg-gradient-to-r from-blue-50 to-sky-50 hover:border-blue-400 hover:shadow-md transition-all duration-300"
                    data-umami-event="Facebook Contact Page Click"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1877F2] text-white shadow-sm group-hover:scale-105 transition-transform">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                          Facebook
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-semibold">@bluespiceholidayz</span>
                        </p>
                        <p className="text-xs text-slate-600">Join our traveler community</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-blue-600 group-hover:translate-x-1 transition-transform flex items-center gap-1 shrink-0">
                      Visit <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                    </span>
                  </a>

                </div>
              </div>
            </div>
          </div>

          {/* Message form */}
          <div className="rounded-premium border border-brand-surface-cool bg-white p-6 sm:p-8 shadow-soft" aria-live="polite">
            {submitted ? (
              <div className="flex flex-col items-start justify-center py-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-premium bg-brand-accent/10 text-brand-accent">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                </div>
                <h3 className="serif-font mt-5 text-xl font-semibold text-brand-ink">Message received, {data.name.split(' ')[0]}.</h3>
                <p className="mt-2 text-sm text-brand-muted">We'll get back to you within one working day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-lg font-display font-medium text-brand-ink border-b border-brand-surface-cool pb-4">Send Us a Message</h3>
                {errorMsg && <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg p-4">{errorMsg}</div>}
                <div>
                  <label htmlFor="contact-name" className="block text-[10px] font-semibold uppercase tracking-wider text-brand-muted mb-1">Name *</label>
                  <input id="contact-name" name="name" required autoComplete="name" type="text" value={data.name} onChange={(e) => set('name', e.target.value)}
                    className="w-full bg-brand-surface border border-brand-surface-cool rounded-sm px-4 py-3 text-sm focus:border-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-[10px] font-semibold uppercase tracking-wider text-brand-muted mb-1">Email *</label>
                    <input id="contact-email" name="email" required autoComplete="email" type="email" value={data.email} onChange={(e) => set('email', e.target.value)}
                      className="w-full bg-brand-surface border border-brand-surface-cool rounded-sm px-4 py-3 text-sm focus:border-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2" />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-[10px] font-semibold uppercase tracking-wider text-brand-muted mb-1">Phone</label>
                    <input id="contact-phone" name="phone" autoComplete="tel" type="tel" value={data.phone} onChange={(e) => set('phone', e.target.value)}
                      className="w-full bg-brand-surface border border-brand-surface-cool rounded-sm px-4 py-3 text-sm focus:border-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2" />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-[10px] font-semibold uppercase tracking-wider text-brand-muted mb-1">Message *</label>
                  <textarea id="contact-message" name="message" required rows="4" value={data.message} onChange={(e) => set('message', e.target.value)}
                    className="w-full bg-brand-surface border border-brand-surface-cool rounded-sm px-4 py-3 text-sm focus:border-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 resize-none" />
                </div>
                <button type="submit" disabled={submitting}
                  className="w-full bg-brand-ink text-white font-bold uppercase tracking-wider text-xs py-4 rounded-premium hover:bg-brand-accent hover:text-brand-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:opacity-50"
                  data-umami-event="Submit Contact Form">
                  {submitting ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
