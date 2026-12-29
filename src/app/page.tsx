'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, type FormEvent } from 'react';
import { usePathname } from 'next/navigation';
import { Palette, PenTool, Layout, Globe, Mail, MapPin, ArrowRight, Instagram, Facebook, Sun, Moon } from 'lucide-react';

const lightPurplePaperTexture = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22480%22%20height%3D%22480%22%3E%3Cfilter%20id%3D%22crumple%22%20x%3D%220%22%20y%3D%220%22%20width%3D%22100%25%22%20height%3D%22100%25%22%3E%3CfeTurbulence%20type%3D%22turbulence%22%20baseFrequency%3D%220.015%200.04%22%20numOctaves%3D%223%22%20seed%3D%2227%22%20result%3D%22noise%22%2F%3E%3CfeDiffuseLighting%20in%3D%22noise%22%20lighting-color%3D%22%23ffffff%22%20surfaceScale%3D%227%22%20diffuseConstant%3D%221.2%22%20result%3D%22light%22%3E%3CfeDistantLight%20azimuth%3D%22225%22%20elevation%3D%2242%22%2F%3E%3C%2FfeDiffuseLighting%3E%3C%2Ffilter%3E%3Crect%20width%3D%22480%22%20height%3D%22480%22%20fill%3D%22%23f4edfb%22%2F%3E%3Crect%20width%3D%22480%22%20height%3D%22480%22%20filter%3D%22url(%23crumple)%22%20opacity%3D%220.11%22%20style%3D%22mix-blend-mode%3Amultiply%22%2F%3E%3C%2Fsvg%3E";

const services = [
  { icon: Palette, title: 'Branding Kits', description: 'Complete brand identity packages including color palettes, typography, and brand guidelines.' },
  { icon: PenTool, title: 'Logo Design', description: 'Unique, memorable logos tailored to your business personality and target audience.' },
  { icon: Layout, title: 'Social Media Graphics', description: 'Eye-catching templates and posts that elevate your social media presence.' },
  { icon: Globe, title: 'Websites', description: 'Modern, responsive websites that convert visitors into customers.' },
];

type PortfolioItem = {
  title: string;
  category: string;
  description: string;
  image?: string;
  videoUrl?: string;
  contain?: boolean;
};

const portfolio: PortfolioItem[] = [
  {
    title: 'Tree of Life Logo',
    category: 'Logo Design',
    image: '/LLC%20-%207.png',
    description: 'Custom tree-woman silhouette with a warm orange colour palette.',
    contain: true,
  },
  {
    title: 'Client Testimonial Reel',
    category: 'Social Media Content',
    videoUrl: 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F785756216249587&show_text=false&width=500',
    description: 'A branded testimonial video layout with a laptop mock-up.',
  },
  {
    title: 'Social Graphics & Scheduling',
    category: 'Social Media Content',
    videoUrl: 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F139782255673309&show_text=false&width=500',
    description: 'A branded promotional reel created for social media engagement.',
  },
];

const designPackages = [
  {
    title: 'Logo Design',
    shortTitle: 'Logo',
    price: 'From A$497',
    description: 'A unique, memorable logo tailored to your business personality and target audience.',
    features: ['2 initial concepts', '3 revision rounds', 'Primary and alternate logos', 'PNG, JPG, SVG and PDF files'],
    deposit: 'A$248.50',
    paymentUrl: 'https://buy.stripe.com/eVq7sKcta8iX1ajgWx6Ri02',
  },
  {
    title: 'Branding Kit',
    shortTitle: 'Branding Kit',
    price: 'From A$997',
    description: 'Everything you need for a consistent, professional brand identity.',
    features: ['Complete logo suite', 'Colour palette and typography', 'Brand guidelines PDF', 'Social media profile assets'],
    deposit: 'A$498.50',
    paymentUrl: 'https://buy.stripe.com/bJedR850IeHl6uD0Xz6Ri03',
  },
  {
    title: 'Social Media Graphics',
    shortTitle: 'Graphics',
    price: 'A$497 for 10 graphics',
    description: 'Eye-catching, on-brand graphics you can customise and use again.',
    features: ['10 custom editable Canva templates', 'Sizing for up to 2 platforms', '2 revision rounds', 'Additional graphics: A$35 each'],
    deposit: 'A$248.50',
    paymentUrl: 'https://buy.stripe.com/dRmdR8dxe8iX6uD49L6Ri04',
  },
];

export default function Home() {
  const [isDark, setIsDark] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [formMessage, setFormMessage] = useState('');

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setFormStatus('sending');
    setFormMessage('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/allison@purplesparkcreative.com', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      const result = await response.json();

      if (!response.ok || result.success === false || result.success === 'false') {
        throw new Error(result.message || 'The message could not be sent.');
      }

      form.reset();
      setFormStatus('success');
      setFormMessage('Thanks! Your message has been sent. We’ll be in touch soon.');
    } catch (error) {
      setFormStatus('error');
      setFormMessage('Sorry, your message could not be sent. Please email allison@purplesparkcreative.com directly.');
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved === 'true') setIsDark(true);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: isDark ? '#1A0A2E' : '#f4edfb', backgroundImage: isDark ? 'none' : `url("${lightPurplePaperTexture}")`, backgroundRepeat: 'repeat', backgroundSize: '480px 480px', transition: 'background 0.3s' }}>
      {/* Header */}
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, background: isDark ? 'rgba(26, 10, 46, 0.9)' : 'rgba(255, 255, 255, 0.85)', backdropFilter: 'blur(12px)', borderBottom: isDark ? '1px solid rgba(123, 47, 190, 0.3)' : '1px solid rgba(123, 47, 190, 0.15)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: isDark ? 80 : 64 }}>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Image src="/logo.png" alt="Purple Spark Creative" width={40} height={40} style={{ height: 40, width: 'auto' }} />
            </Link>
            <nav style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <Link href={isHome ? '#services' : '/#services'} style={{ color: isDark ? '#7B2FBE' : '#475569', textDecoration: 'none' }}>Services</Link>
              <Link href={isHome ? '#pricing' : '/#pricing'} style={{ color: isDark ? '#7B2FBE' : '#475569', textDecoration: 'none' }}>Pricing</Link>
              <Link href={isHome ? '#portfolio' : '/#portfolio'} style={{ color: isDark ? '#7B2FBE' : '#475569', textDecoration: 'none' }}>Portfolio</Link>
              <Link href="/get-started" style={{ color: isDark ? '#7B2FBE' : '#475569', fontWeight: 500, textDecoration: 'none' }}>Get Started</Link>
              <button onClick={() => { setIsDark(!isDark); localStorage.setItem('darkMode', (!isDark).toString()); }} style={{ padding: 8, borderRadius: 8, background: isDark ? '#7B2FBE' : '#f1f5f9', color: isDark ? 'white' : '#475569', border: 'none', cursor: 'pointer' }}>
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <Link href={isHome ? '#contact' : '/#contact'} style={{ padding: '10px 20px', background: '#7B2FBE', color: 'white', fontWeight: 500, borderRadius: 12, textDecoration: 'none' }}>Contact Us</Link>
            </nav>
          </div>
        </div>
      </header>

      <main style={{ paddingTop: 80 }}>
        {/* Hero Section */}
        <section style={{ position: 'relative', overflow: 'hidden', padding: '96px 0 110px', background: 'radial-gradient(circle at 12% 18%, rgba(217,70,239,0.34) 0%, transparent 34%), radial-gradient(circle at 88% 78%, rgba(0,212,255,0.25) 0%, transparent 34%), linear-gradient(135deg, #1A0A2E 0%, #42125f 48%, #6d28d9 100%)' }}>
          <div style={{ position: 'absolute', top: 70, right: '7%', color: '#67e8f9', fontSize: 42, transform: 'rotate(12deg)', opacity: 0.9 }}>✦</div>
          <div style={{ position: 'absolute', bottom: 54, left: '5%', color: '#f0abfc', fontSize: 30, transform: 'rotate(-12deg)', opacity: 0.75 }}>✧</div>
          <div style={{ position: 'absolute', width: 420, height: 420, border: '1px solid rgba(255,255,255,0.1)', borderRadius: '50%', top: -220, left: '42%' }} />
          <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 64, alignItems: 'center' }}>
              <div style={{ position: 'relative', zIndex: 5 }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 9, padding: '9px 16px', borderRadius: 9999, fontSize: '0.82rem', letterSpacing: '0.04em', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#f5f3ff', marginBottom: 26, backdropFilter: 'blur(10px)' }}>
                  <span style={{ width: 8, height: 8, background: '#00D4FF', borderRadius: '50%', boxShadow: '0 0 16px #00D4FF' }} />
                  Custom design, created for you
                </div>
                <h1 style={{ fontSize: 'clamp(2.9rem, 5.4vw, 4.9rem)', fontWeight: 800, letterSpacing: '-0.045em', color: 'white', marginBottom: 26, lineHeight: 1.02, maxWidth: 680 }}>
                  Big brand energy for <span style={{ display: 'inline-block', background: 'linear-gradient(90deg, #f0abfc 0%, #e879f9 35%, #67e8f9 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>small businesses.</span>
                </h1>
                <p style={{ fontSize: '1.16rem', color: 'rgba(255,255,255,0.78)', marginBottom: 32, maxWidth: 570, lineHeight: 1.75 }}>
                  Logos, brand kits and scroll-stopping social graphics — thoughtfully designed to help your business look polished, feel like you and get noticed.
                </p>
                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 28 }}>
                  <Link href="#contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, padding: '16px 28px', background: 'linear-gradient(135deg, #00d4ff 0%, #67e8f9 100%)', color: '#1A0A2E', fontWeight: 700, borderRadius: 14, textDecoration: 'none', boxShadow: '0 12px 32px rgba(0,212,255,0.25)' }}>
                    Let&apos;s create something <ArrowRight size={20} />
                  </Link>
                  <Link href="#portfolio" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '15px 27px', background: 'rgba(255,255,255,0.08)', color: 'white', fontWeight: 600, borderRadius: 14, border: '1px solid rgba(255,255,255,0.38)', textDecoration: 'none', backdropFilter: 'blur(10px)' }}>
                    See my work
                  </Link>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 20px', color: 'rgba(255,255,255,0.68)', fontSize: '0.86rem' }}>
                  <span><span style={{ color: '#67e8f9', marginRight: 7 }}>✓</span>Made for your business</span>
                  <span><span style={{ color: '#67e8f9', marginRight: 7 }}>✓</span>Clear, upfront pricing</span>
                  <span><span style={{ color: '#67e8f9', marginRight: 7 }}>✓</span>AU · NZ · USA</span>
                </div>
              </div>

              <div style={{ position: 'relative', width: 'min(100%, 540px)', aspectRatio: '1 / 1', margin: '0 auto' }}>
                <div style={{ position: 'absolute', inset: '8%', borderRadius: '50%', background: 'linear-gradient(135deg, rgba(232,121,249,0.35), rgba(0,212,255,0.3))', filter: 'blur(42px)' }} />
                <div style={{ position: 'absolute', top: '3%', right: '1%', width: '49%', height: '43%', padding: 20, background: '#09090b', borderRadius: 26, border: '1px solid rgba(255,255,255,0.22)', boxShadow: '0 28px 60px rgba(0,0,0,0.35)', transform: 'rotate(7deg)', zIndex: 3, overflow: 'hidden' }}>
                  <img src="/Rainbow%20Hub%20Logo%20(1).png.png" alt="Rainbow Hub client logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  <span style={{ position: 'absolute', right: 14, bottom: 12, color: 'rgba(255,255,255,0.65)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Client logo</span>
                </div>
                <div style={{ position: 'absolute', top: '10%', left: '0%', width: '70%', height: '66%', padding: 30, background: 'white', borderRadius: 32, boxShadow: '0 32px 70px rgba(0,0,0,0.38)', transform: 'rotate(-6deg)', zIndex: 2, overflow: 'hidden' }}>
                  <img src="/FFF%20logo.png" alt="Custom purple wing client logo" style={{ width: '100%', height: 'calc(100% - 26px)', objectFit: 'contain' }} />
                  <div style={{ position: 'absolute', left: 24, bottom: 20, display: 'flex', alignItems: 'center', gap: 8, color: '#6d28d9', fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    <span style={{ width: 22, height: 3, borderRadius: 9, background: '#00d4ff' }} /> Logo design
                  </div>
                </div>
                <div style={{ position: 'absolute', right: '1%', bottom: '1%', width: '52%', height: '43%', padding: 18, background: '#151517', borderRadius: 26, border: '1px solid rgba(255,255,255,0.2)', boxShadow: '0 28px 60px rgba(0,0,0,0.38)', transform: 'rotate(5deg)', zIndex: 4, overflow: 'hidden' }}>
                  <img src="/Ros%20Logo%201-1%20-Green%20%23009966.png.png" alt="Neon green custom client logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div style={{ position: 'absolute', left: '2%', bottom: '4%', zIndex: 6, display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', background: 'rgba(255,255,255,0.95)', borderRadius: 18, boxShadow: '0 18px 45px rgba(0,0,0,0.28)', transform: 'rotate(-3deg)' }}>
                  <div style={{ width: 46, height: 46, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #7c3aed, #00d4ff)', flexShrink: 0 }}>
                    <Palette size={25} color="white" />
                  </div>
                  <div>
                    <p style={{ color: '#1e293b', fontWeight: 800, fontSize: '0.92rem', lineHeight: 1.2 }}>Made to stand out</p>
                    <p style={{ color: '#64748b', fontSize: '0.74rem', marginTop: 4 }}>Not just another template</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" style={{ padding: '80px 0', background: isDark ? '#1f2937' : 'rgba(255, 255, 255, 0.35)' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: isDark ? 'white' : '#1e293b', marginBottom: 16 }}>Our Services</h2>
              <p style={{ color: isDark ? '#9ca3af' : '#64748b', maxWidth: 600, margin: '0 auto' }}>Everything you need to build a professional brand presence</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 24 }}>
              {services.map((service) => (
                <div key={service.title} style={{ padding: 24, background: isDark ? '#374151' : '#f5f0ff', borderRadius: 16, border: '1px solid rgba(123, 47, 190, 0.2)' }}>
                  <div style={{ width: 56, height: 56, background: 'linear-gradient(135deg, rgba(123,47,190,0.2) 0%, rgba(0,212,255,0.2) 100%)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                    <service.icon size={28} color="#7c3aed" />
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: isDark ? 'white' : '#1e293b', marginBottom: 8 }}>{service.title}</h3>
                  <p style={{ color: isDark ? '#9ca3af' : '#64748b', fontSize: '0.875rem' }}>{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Creative Design Pricing Section */}
        <section id="pricing" style={{ padding: '80px 0', background: isDark ? '#1A0A2E' : 'transparent' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: isDark ? 'white' : '#1e293b', marginBottom: 16 }}>Creative Design Packages</h2>
              <p style={{ color: isDark ? '#9ca3af' : '#64748b', maxWidth: 600, margin: '0 auto' }}>Simple, transparent pricing for your logo, brand and social media design</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
              {designPackages.map((pkg) => (
                <div key={pkg.title} style={{ display: 'flex', flexDirection: 'column', padding: 32, background: isDark ? '#2D1B4E' : '#f5f0ff', borderRadius: 20, border: '1px solid rgba(123, 47, 190, 0.25)', boxShadow: '0 10px 30px rgba(124, 58, 237, 0.08)' }}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: isDark ? 'white' : '#1e293b', marginBottom: 12 }}>{pkg.title}</h3>
                  <p style={{ fontSize: '2rem', fontWeight: 800, color: '#7c3aed', marginBottom: 16 }}>{pkg.price}</p>
                  <p style={{ color: isDark ? '#cbd5e1' : '#64748b', lineHeight: 1.6, marginBottom: 24 }}>{pkg.description}</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px' }}>
                    {pkg.features.map((feature) => (
                      <li key={feature} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, color: isDark ? '#e5e7eb' : '#475569', marginBottom: 12, fontSize: '0.875rem' }}>
                        <svg style={{ width: 20, height: 20, color: '#7c3aed', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div style={{ marginTop: 'auto', textAlign: 'center' }}>
                    <p style={{ color: isDark ? '#cbd5e1' : '#475569', fontWeight: 600, marginBottom: 16 }}>50% deposit: {pkg.deposit}</p>
                    <a href={pkg.paymentUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'block', background: '#7c3aed', color: 'white', padding: '14px 24px', borderRadius: 8, fontWeight: 600, textDecoration: 'none' }}>
                      Pay {pkg.shortTitle} Deposit
                    </a>
                    <p style={{ color: isDark ? '#94a3b8' : '#64748b', fontSize: '0.75rem', marginTop: 12 }}>Remaining 50% due on completion</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Website Design Pricing Section */}
        <section id="website-pricing" style={{ padding: '80px 0', background: isDark ? '#1f2937' : 'rgba(245, 240, 255, 0.25)' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: isDark ? 'white' : '#1e293b', marginBottom: 16 }}>Website Design Pricing</h2>
              <p style={{ color: isDark ? '#9ca3af' : '#64748b', maxWidth: 600, margin: '0 auto' }}>Simple, transparent pricing for your new website</p>
            </div>
            <div style={{ maxWidth: 600, margin: '0 auto' }}>
              <div style={{ background: isDark ? '#374151' : 'white', borderRadius: 24, boxShadow: '0 20px 60px rgba(124, 58, 237, 0.15)', border: '2px solid #7c3aed', padding: 48 }}>
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                  <p style={{ fontSize: '0.875rem', color: isDark ? '#9ca3af' : '#94a3b8', marginBottom: 8 }}>Starting at</p>
                  <p style={{ fontSize: 56, fontWeight: 800, color: '#7c3aed' }}>From A$1,497</p>
                </div>
                <ul style={{ marginBottom: 24, listStyle: 'none', padding: 0 }}>
                  {['Custom website design', 'Mobile responsive', 'Up to 5 pages', 'Contact form', 'Social media links', 'Basic SEO setup', '7 day post-launch support'].map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 12, color: isDark ? '#e5e7eb' : '#475569', marginBottom: 12 }}>
                      <svg style={{ width: 20, height: 20, color: '#7c3aed', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <div style={{ background: isDark ? '#1f2937' : '#f5f0ff', borderRadius: 12, padding: 20, marginTop: 24 }}>
                  <p style={{ fontSize: '0.875rem', color: isDark ? '#9ca3af' : '#475569', fontWeight: 500, textAlign: 'center' }}>50% deposit required to commence</p>
                  <p style={{ fontSize: '0.875rem', color: isDark ? '#9ca3af' : '#475569', fontWeight: 500, textAlign: 'center', marginTop: 8 }}>Remaining 50% due on completion</p>
                </div>
                <div style={{ display: 'flex', gap: 16, marginTop: 32, flexWrap: 'wrap' }}>
                  <a href="https://buy.stripe.com/7sY4gy0Ks56LbOX8q16Ri01" target="_blank" rel="noopener noreferrer" style={{ flex: 1, background: '#7c3aed', color: 'white', padding: '14px 28px', borderRadius: 8, fontWeight: 600, border: 'none', cursor: 'pointer', textDecoration: 'none', textAlign: 'center', minWidth: 150 }}>Pay Deposit Now</a>
                  <Link href="/get-started" style={{ flex: 1, background: 'transparent', color: '#7c3aed', padding: '14px 28px', borderRadius: 8, fontWeight: 600, border: '2px solid #7c3aed', cursor: 'pointer', textDecoration: 'none', textAlign: 'center', minWidth: 150 }}>Get Started</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" style={{ padding: '80px 0', background: isDark ? '#1f2937' : 'rgba(255, 255, 255, 0.35)' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
              <div>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: isDark ? 'white' : '#1e293b', marginBottom: 8 }}>Our Work</h2>
                <p style={{ color: isDark ? '#9ca3af' : '#64748b' }}>Recent projects we've worked on</p>
              </div>
              <Link href="/projects" style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#7c3aed', fontWeight: 500, textDecoration: 'none' }}>
                View All Projects <ArrowRight size={20} />
              </Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
              {portfolio.map((item) => (
                <div key={item.title} style={{ background: isDark ? '#374151' : '#f5f0ff', borderRadius: 16, overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}>
                  <div style={{ aspectRatio: '4/3', overflow: 'hidden', background: item.contain ? '#000000' : '#1A0A2E' }}>
                    {item.videoUrl ? (
                      <iframe
                        src={item.videoUrl}
                        title={item.title}
                        loading="lazy"
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                        style={{ width: '100%', height: '100%', border: 'none' }}
                      />
                    ) : (
                      <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: item.contain ? 'contain' : 'cover' }} />
                    )}
                  </div>
                  <div style={{ padding: 20 }}>
                    <p style={{ fontSize: '0.875rem', color: '#7c3aed', fontWeight: 500, marginBottom: 4 }}>{item.category}</p>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: isDark ? 'white' : '#1e293b', marginBottom: 8 }}>{item.title}</h3>
                    <p style={{ color: isDark ? '#9ca3af' : '#64748b', fontSize: '0.875rem', lineHeight: 1.5 }}>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About/Stats Section */}
        <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #6d28d9 0%, #7c3aed 50%, #a855f7 100%)' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 48, alignItems: 'center' }}>
              <div>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'white', marginBottom: 24 }}>We Help Small Businesses <span style={{ color: '#00D4FF' }}>Stand Out</span></h2>
                <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: 16 }}>At Purple Spark Creative, we specialize in creating memorable brand experiences for small to medium sized businesses across Australia, New Zealand, and the USA.</p>
                <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: 32 }}>Whether you need a complete brand kit, a distinctive logo, engaging social media graphics, or a modern website - we bring your vision to life with creativity and strategy.</p>
                <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: '2rem', fontWeight: 700, color: 'white' }}>200+</p>
                    <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>Clients Served</p>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: '2rem', fontWeight: 700, color: 'white' }}>500+</p>
                    <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>Projects Completed</p>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: '2rem', fontWeight: 700, color: 'white' }}>98%</p>
                    <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>Satisfaction Rate</p>
                  </div>
                </div>
              </div>
              <div>
                <div style={{ aspectRatio: '4/3', borderRadius: 24, overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}>
                  <img src="https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800" alt="Logo designs" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" style={{ padding: '80px 0', background: isDark ? '#111827' : 'rgba(255, 255, 255, 0.35)' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
            <div style={{ background: isDark ? '#1f2937' : 'white', borderRadius: 32, padding: 48, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', border: isDark ? '1px solid #374151' : '1px solid #e2e8f0' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48 }}>
                <div>
                  <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: isDark ? 'white' : '#1e293b', marginBottom: 16 }}>Let's Create Something Beautiful</h2>
                  <p style={{ color: isDark ? '#9ca3af' : '#64748b', marginBottom: 32 }}>Ready to elevate your brand? Get in touch and we'll help you create a visual identity that sets you apart.</p>
                  <div style={{ marginBottom: 24 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                      <div style={{ width: 48, height: 48, background: 'rgba(123, 47, 190, 0.1)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Mail size={20} color="#7c3aed" />
                      </div>
                      <div>
                        <p style={{ fontSize: '0.875rem', color: isDark ? '#9ca3af' : '#64748b' }}>Email</p>
                        <p style={{ fontWeight: 500, color: isDark ? 'white' : '#1e293b' }}>allison@purplesparkcreative.com</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                      <div style={{ width: 48, height: 48, background: 'rgba(0, 212, 255, 0.1)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <MapPin size={20} color="#00D4FF" />
                      </div>
                      <div>
                        <p style={{ fontSize: '0.875rem', color: isDark ? '#9ca3af' : '#64748b' }}>Service Area</p>
                        <p style={{ fontWeight: 500, color: isDark ? 'white' : '#1e293b' }}>Australia, New Zealand & USA</p>
                      </div>
                    </div>
                  </div>
                </div>
                <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <input type="hidden" name="_subject" value="New Purple Spark Creative website enquiry" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="text" name="_honey" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} />
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: isDark ? '#9ca3af' : '#475569', marginBottom: 8 }}>Name</label>
                      <input type="text" name="name" placeholder="Your name" required style={{ width: '100%', padding: '12px 16px', background: isDark ? '#374151' : '#f8fafc', border: isDark ? '1px solid #4b5563' : '1px solid #e2e8f0', borderRadius: 12, fontSize: '1rem', color: isDark ? 'white' : '#1e293b' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: isDark ? '#9ca3af' : '#475569', marginBottom: 8 }}>Email</label>
                      <input type="email" name="email" placeholder="your@email.com" required style={{ width: '100%', padding: '12px 16px', background: isDark ? '#374151' : '#f8fafc', border: isDark ? '1px solid #4b5563' : '1px solid #e2e8f0', borderRadius: 12, fontSize: '1rem', color: isDark ? 'white' : '#1e293b' }} />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: isDark ? '#9ca3af' : '#475569', marginBottom: 8 }}>Service Interested In</label>
                    <select name="service" required style={{ width: '100%', padding: '12px 16px', background: isDark ? '#374151' : '#f8fafc', border: isDark ? '1px solid #4b5563' : '1px solid #e2e8f0', borderRadius: 12, fontSize: '1rem', color: isDark ? 'white' : '#1e293b' }}>
                      <option>Branding Kit</option>
                      <option>Logo Design</option>
                      <option>Social Media Graphics</option>
                      <option>Website</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: isDark ? '#9ca3af' : '#475569', marginBottom: 8 }}>Message</label>
                    <textarea rows={4} name="message" placeholder="Tell us about your project..." required style={{ width: '100%', padding: '12px 16px', background: isDark ? '#374151' : '#f8fafc', border: isDark ? '1px solid #4b5563' : '1px solid #e2e8f0', borderRadius: 12, fontSize: '1rem', color: isDark ? 'white' : '#1e293b', resize: 'vertical' }} />
                  </div>
                  <button type="submit" disabled={formStatus === 'sending'} style={{ width: '100%', padding: '16px 32px', background: '#7c3aed', color: 'white', fontWeight: 600, borderRadius: 12, border: 'none', cursor: formStatus === 'sending' ? 'wait' : 'pointer', fontSize: '1rem', opacity: formStatus === 'sending' ? 0.7 : 1 }}>{formStatus === 'sending' ? 'Sending…' : 'Send Message'}</button>
                  {formMessage && (
                    <p role="status" aria-live="polite" style={{ margin: 0, color: formStatus === 'success' ? (isDark ? '#86efac' : '#15803d') : (isDark ? '#fca5a5' : '#b91c1c'), fontSize: '0.875rem', lineHeight: 1.5 }}>{formMessage}</p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={{ background: '#1A0A2E', padding: '48px 0' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32 }}>
            <div style={{ gridColumn: 'span 2' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <Image src="/logo.png" alt="Purple Spark Creative" width={40} height={40} style={{ height: 40, width: 'auto' }} />
              </div>
              <p style={{ color: '#94a3b8', marginBottom: 16 }}>Creating beautiful brands for small businesses across Australia, New Zealand & USA.</p>
              <div style={{ display: 'flex', gap: 16 }}>
                <a href="https://facebook.com/purplesparkcreative" target="_blank" rel="noopener noreferrer" style={{ width: 40, height: 40, background: '#334155', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Facebook size={20} /></a>
                <a href="https://instagram.com/purplesparkcreative" target="_blank" rel="noopener noreferrer" style={{ width: 40, height: 40, background: '#334155', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Instagram size={20} /></a>
              </div>
            </div>
            <div>
              <h4 style={{ fontWeight: 600, color: 'white', marginBottom: 16 }}>Services</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                <li style={{ marginBottom: 8 }}><a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Branding Kits</a></li>
                <li style={{ marginBottom: 8 }}><a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Logo Design</a></li>
                <li style={{ marginBottom: 8 }}><a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Social Media</a></li>
                <li style={{ marginBottom: 8 }}><a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Websites</a></li>
              </ul>
            </div>
            <div>
              <h4 style={{ fontWeight: 600, color: 'white', marginBottom: 16 }}>Contact</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                <li style={{ color: '#94a3b8' }}>allison@purplesparkcreative.com</li>
              </ul>
            </div>
          </div>
          <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid #334155', textAlign: 'center', color: '#64748b', fontSize: '0.875rem' }}>
            <p>&copy; 2026 Purple Spark Creative. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
