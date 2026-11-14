"use client";

import { useState, useEffect, type FormEvent } from "react";
import {
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Send,
  Check,
  Code,
  Briefcase,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const CONTACT_EMAIL = "ahteshamahmed402@gmail.com";

const CHANNELS = [
  {
    icon: Mail,
    label: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+92 318 2158057",
    href: "tel:+923182158057",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Karachi, Pakistan",
    href: null,
  },
];

const SOCIALS = [
  { icon: Code, label: "GitHub", href: "https://github.com/ahteshamahmed12" },
  {
    icon: Briefcase,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ahtesham-ahmed-qadri-a7574125a/",
  },
];

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  /* Auto-reset the "sent" state after 4 seconds, with proper cleanup
     in case the component unmounts before the timer fires. */
  useEffect(() => {
    if (!sent) return;
    const id = setTimeout(() => setSent(false), 4000);
    return () => clearTimeout(id);
  }, [sent]);

  /* No backend on this site, so the form composes a pre-filled mail
     draft. That keeps it genuinely functional instead of pretending
     to POST somewhere that doesn't exist. */
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(
      `${message}\n\n—\n${name}\n${email}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    setSent(true);
  };

  const inputClass =
    "w-full rounded-xl border border-line bg-tint px-4 py-3 text-sm text-ink placeholder:text-faint transition-colors duration-300 focus:border-accent-line focus:bg-accent-soft/40 focus:outline-none";

  return (
    <section id="contact" className="relative scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          icon={MessageSquare}
          title="Let's build"
          highlight="something"
          description="Open to AI engineering roles, contract work, and product collaborations."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-10">
          {/* Details */}
          <Reveal direction="left" className="lg:col-span-2">
            <div className="relative h-full overflow-hidden rounded-2xl border border-line bg-panel/60 p-7 backdrop-blur-sm">
              <span className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-soft blur-[70px]" />

              <h3 className="relative text-lg font-semibold text-ink">
                Get in touch
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted">
                Fastest route is email — I usually reply within a day.
              </p>

              <ul className="relative mt-7 space-y-3">
                {CHANNELS.map((channel) => {
                  const content = (
                    <>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent-line bg-accent-soft text-accent-2 transition-transform duration-300 group-hover:scale-110">
                        <channel.icon size={17} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-medium uppercase tracking-widest text-faint">
                          {channel.label}
                        </span>
                        <span className="block truncate text-sm font-medium text-ink">
                          {channel.value}
                        </span>
                      </span>
                    </>
                  );

                  return (
                    <li key={channel.label}>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          className="group flex items-center gap-3.5 rounded-xl border border-transparent p-2 transition-colors duration-300 hover:border-line hover:bg-tint"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="group flex items-center gap-3.5 p-2">
                          {content}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="relative mt-7 border-t border-line pt-6">
                <p className="text-[11px] font-medium uppercase tracking-widest text-faint">
                  Find me online
                </p>
                <div className="mt-3 flex gap-3">
                  {SOCIALS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-tint text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-line hover:bg-accent-soft hover:text-accent-2"
                    >
                      <social.icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal direction="right" delay={100} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="relative overflow-hidden rounded-2xl border border-line bg-panel/60 p-7 backdrop-blur-sm"
            >
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-edge to-transparent" />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium text-muted"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    required
                    maxLength={80}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Ayesha Khan"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium text-muted"
                  >
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={120}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@company.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-medium text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={6}
                  maxLength={2000}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Tell me about what you're building…"
                  className={`${inputClass} resize-y`}
                />
              </div>

              <button
                type="submit"
                className="btn-3d group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-accent to-accent-2 px-7 py-3.5 text-sm font-semibold text-on-accent transition-shadow duration-300 hover:shadow-[0_16px_40px_-16px_var(--accent-glow)] sm:w-auto"
              >
                {sent ? (
                  <>
                    <Check size={17} strokeWidth={3} />
                    Opening your mail app
                  </>
                ) : (
                  <>
                    Send message
                    <Send
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </>
                )}
              </button>

              <p className="mt-3 text-xs text-faint">
                Opens a pre-filled draft in your mail client.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
