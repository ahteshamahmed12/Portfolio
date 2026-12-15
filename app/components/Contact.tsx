"use client";

import { useState, useEffect, type FormEvent } from "react";
import { ArrowUpRight, Check, Send } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const CONTACT_EMAIL = "ahteshamahmed402@gmail.com";
const RESUME_URL = "/Ahtesham_Ahmed_Resume.pdf";

const CHANNELS = [
  { label: "Phone", value: "+92 318 2158057", href: "tel:+923182158057", external: false },
  {
    label: "LinkedIn",
    value: "ahtesham-ahmed-qadri",
    href: "https://www.linkedin.com/in/ahtesham-ahmed-qadri-a7574125a/",
    external: true,
  },
  { label: "GitHub", value: "ahteshamahmed12", href: "https://github.com/ahteshamahmed12", external: true },
  { label: "CV", value: "Download PDF", href: RESUME_URL, external: false, download: true },
  { label: "Location", value: "Karachi, PK · Open to onsite work", href: null, external: false },
];

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  /* Auto-reset the "sent" state after 4 seconds, with cleanup in case
     the component unmounts before the timer fires. */
  useEffect(() => {
    if (!sent) return;
    const id = setTimeout(() => setSent(false), 4000);
    return () => clearTimeout(id);
  }, [sent]);

  /* No backend on this site, so the form composes a pre-filled mail
     draft rather than pretending to POST somewhere. */
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n—\n${name}\n${email}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputClass =
    "w-full rounded-xl border border-line-strong bg-canvas px-3.5 py-2.5 text-base text-ink placeholder:text-faint transition-colors duration-150 hover:border-faint focus:border-ink focus:outline-none";

  return (
    <section id="contact" className="scroll-mt-16 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="08"
          eyebrow="Contact"
          title="Let's build something"
          description="Open to onsite full-stack and agentic AI roles in Karachi, and product collaborations. Email is fastest; I usually reply within a day."
        />

        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          {/* Details */}
          <Reveal className="md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-4">
            <p className="label">Email</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="link mt-2 inline-block break-all text-xl font-semibold tracking-[-0.02em] sm:text-2xl"
            >
              {CONTACT_EMAIL}
            </a>

            <dl className="mt-8 border-t border-line">
              {CHANNELS.map((channel) => (
                <div key={channel.label} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-line py-3">
                  <dt className="label pt-0.5">{channel.label}</dt>
                  <dd className="text-sm text-ink">
                    {channel.href ? (
                      <a
                        href={channel.href}
                        className="link inline-flex items-center gap-1"
                        {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        {...(channel.download ? { download: true } : {})}
                      >
                        {channel.value}
                        {channel.external && <ArrowUpRight size={13} />}
                      </a>
                    ) : (
                      channel.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Form */}
          <Reveal delay={80} className="md:col-span-8 md:col-start-4 lg:col-span-5 lg:col-start-8">
            <form onSubmit={handleSubmit} className="cell rounded-2xl border border-line bg-surface p-6 sm:p-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="label mb-2 block">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={80}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Ayesha Khan"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="label mb-2 block">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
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
                <label htmlFor="contact-message" className="label mb-2 block">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  maxLength={2000}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Tell me about what you're building…"
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-xs text-faint">Opens a pre-filled draft in your mail app.</p>
                <button type="submit" className="btn btn-primary group w-full sm:w-auto">
                  {sent ? (
                    <>
                      <Check size={16} strokeWidth={2.5} />
                      Opening mail app
                    </>
                  ) : (
                    <>
                      Send message
                      <Send size={15} className="transition-transform duration-150 group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
