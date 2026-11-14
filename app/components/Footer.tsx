"use client";

import React, { useState, useEffect } from 'react';
import {
    Code,
    Briefcase,
    Mail,
    MapPin,
    Phone,
    Heart,
    ArrowUpRight,
    Send,
} from 'lucide-react';

const CONTACT_EMAIL = 'ahteshamahmed402@gmail.com';

interface SocialLink {
    name: string;
    href: string;
    external: boolean;
    icon: React.ReactNode;
}

interface FooterLink {
    name: string;
    href: string;
}

const Footer = () => {
    const [currentYear, setCurrentYear] = useState(2025);

    useEffect(() => {
        // Deferred to avoid Next.js "unstable value" prerender error.
        // queueMicrotask satisfies react-hooks/set-state-in-effect.
        queueMicrotask(() => setCurrentYear(new Date().getFullYear()));
    }, []);

    const socialLinks: SocialLink[] = [
        { name: 'GitHub', href: 'https://github.com/ahteshamahmed12', external: true, icon: <Code size={20} /> },
        { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ahtesham-ahmed-qadri-a7574125a/', external: true, icon: <Briefcase size={20} /> },
        { name: 'Email', href: `mailto:${CONTACT_EMAIL}`, external: false, icon: <Mail size={20} /> },
    ];

    const quickLinks: FooterLink[] = [
        { name: 'Home', href: '#home' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Certificate', href: '#certificate' },
        { name: 'About', href: '#about' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <footer className='relative bg-canvas text-muted overflow-hidden'>

            {/* Top glow line — mirrors header's bottom glow */}
            <div className='footer-glow-top' />

            {/* Ambient background orbs */}
            <div className='absolute top-10 -left-20 w-72 h-72 bg-accent-soft rounded-full blur-[100px] pointer-events-none footer-orb' />
            <div className='absolute bottom-10 -right-20 w-60 h-60 bg-accent-2/6 rounded-full blur-[80px] pointer-events-none footer-orb-delayed' />

            {/* Main footer content */}
            <div className='relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-8'>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8'>

                    {/* Brand column */}
                    <div className='footer-fade-in space-y-5'>
                        <a href="#home" className='group inline-block'>
                            <h2 className='text-2xl font-bold text-ink transition-all duration-500 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:from-accent group-hover:via-accent-2 group-hover:to-accent'>
                                Ahtesham Ahmed
                            </h2>
                        </a>
                        <p className='text-sm text-muted leading-relaxed max-w-xs'>
                            Crafting digital experiences with clean code and creative design. Always learning, always building.
                        </p>

                        {/* Social icons */}
                        <div className='flex items-center gap-3 pt-2'>
                            {socialLinks.map((social, index) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    {...(social.external
                                        ? { target: '_blank', rel: 'noopener noreferrer' }
                                        : {})}
                                    aria-label={social.name}
                                    className='social-icon group relative w-10 h-10 flex items-center justify-center rounded-xl border border-line bg-tint text-muted transition-all duration-300 hover:text-ink hover:border-accent-line hover:bg-accent-soft hover:scale-110 hover:-translate-y-0.5'
                                    style={{ animationDelay: `${index * 80}ms` }}
                                >
                                    {social.icon}
                                    {/* Glow behind icon */}
                                    <span className='absolute inset-0 rounded-xl bg-accent-soft/0 blur-lg transition-all duration-300 group-hover:bg-accent-soft -z-10' />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links column */}
                    <div className='footer-fade-in' style={{ animationDelay: '150ms' }}>
                        <h3 className='text-sm font-semibold text-ink uppercase tracking-widest mb-5 flex items-center gap-2'>
                            <span className='w-8 h-px bg-linear-to-r from-accent to-transparent' />
                            Quick Links
                        </h3>
                        <ul className='space-y-3'>
                            {quickLinks.map((link, index) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className='group flex items-center gap-2 text-sm text-muted transition-all duration-300 hover:text-ink hover:translate-x-1'
                                        style={{ transitionDelay: `${index * 30}ms` }}
                                    >
                                        <span className='w-0 h-px bg-accent transition-all duration-300 group-hover:w-3 rounded-full' />
                                        {link.name}
                                        <ArrowUpRight
                                            size={12}
                                            className='opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-60 group-hover:translate-x-0'
                                        />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact column */}
                    <div className='footer-fade-in' style={{ animationDelay: '300ms' }}>
                        <h3 className='text-sm font-semibold text-ink uppercase tracking-widest mb-5 flex items-center gap-2'>
                            <span className='w-8 h-px bg-linear-to-r from-accent to-transparent' />
                            Get In Touch
                        </h3>
                        <ul className='space-y-4'>
                            <li className='group flex items-start gap-3 text-sm text-muted transition-colors duration-300 hover:text-ink'>
                                <Mail size={16} className='mt-0.5 text-accent/60 transition-colors duration-300 group-hover:text-accent' />
                                <a href={`mailto:${CONTACT_EMAIL}`} className='hover:underline underline-offset-4'>
                                    {CONTACT_EMAIL}
                                </a>
                            </li>
                            <li className='group flex items-start gap-3 text-sm text-muted transition-colors duration-300 hover:text-ink'>
                                <Phone size={16} className='mt-0.5 text-accent/60 transition-colors duration-300 group-hover:text-accent' />
                                <a href='tel:+923182158057' className='hover:underline underline-offset-4'>
                                    +92 318 2158057
                                </a>
                            </li>
                            <li className='group flex items-start gap-3 text-sm text-muted transition-colors duration-300 hover:text-ink'>
                                <MapPin size={16} className='mt-0.5 text-accent/60 transition-colors duration-300 group-hover:text-accent' />
                                <span>Karachi, Pakistan</span>
                            </li>
                        </ul>

                        {/* Mini CTA */}
                        <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className='group inline-flex items-center gap-2 mt-6 px-5 py-2.5 text-sm font-medium rounded-xl border border-accent-line bg-accent-soft text-accent-2 transition-all duration-300 hover:bg-accent/20 hover:border-accent/50 hover:shadow-[0_0_20px_var(--accent-glow)] hover:scale-[1.02]'
                        >
                            <Send size={14} className='transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                            Say Hello
                        </a>
                    </div>
                </div>

                {/* Divider */}
                <div className='mt-14 mb-6 h-px bg-linear-to-r from-transparent via-line to-transparent' />

                {/* Bottom bar */}
                <div className='flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-faint'>
                    <p className='flex items-center gap-1.5'>
                        © {currentYear} Ahtesham Ahmed. Built with
                        <Heart size={12} className='text-accent animate-pulse' />
                    </p>
                    <a
                        href='#home'
                        className='group flex items-center gap-2 text-faint transition-all duration-300 hover:text-accent-2'
                        aria-label='Back to top'
                    >
                        Back to top
                        <span className='flex items-center justify-center w-6 h-6 rounded-lg border border-line bg-tint transition-all duration-300 group-hover:border-accent-line group-hover:bg-accent-soft group-hover:-translate-y-0.5'>
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className='transition-transform duration-300 group-hover:-translate-y-0.5'>
                                <path d="M5 8V2M5 2L2 5M5 2L8 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
