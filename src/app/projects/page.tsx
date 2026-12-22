const websiteConcepts = [
  {
    title: 'Willow & Bloom',
    category: 'Florist Website Concept',
    description: 'An elegant botanical homepage with soft colours, generous spacing and a simple flower-ordering journey.',
    domain: 'willowandbloom.example',
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900&auto=format&fit=crop',
    accent: '#386150',
    background: '#f8f3ed',
    text: '#2f3a34',
    heroTitle: 'Beautiful blooms for every moment',
    heroText: 'Fresh flowers, thoughtfully arranged.',
    buttonText: 'Shop flowers',
    features: ['Bouquets', 'Events', 'Subscriptions'],
  },
  {
    title: 'Paws & Play',
    category: 'Pet Care Website Concept',
    description: 'A friendly, energetic design that makes pet-care services easy to understand and simple to book.',
    domain: 'pawsandplay.example',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=900&auto=format&fit=crop',
    accent: '#e56b3f',
    background: '#fff7ed',
    text: '#16324f',
    heroTitle: 'Happy pets. Happy people.',
    heroText: 'Caring for your best friend like family.',
    buttonText: 'Book a visit',
    features: ['Day care', 'Grooming', 'Dog walking'],
  },
  {
    title: 'Harbour Coffee Co.',
    category: 'Café Website Concept',
    description: 'A warm, contemporary café homepage designed to showcase the menu, atmosphere and location.',
    domain: 'harbourcoffee.example',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&auto=format&fit=crop',
    accent: '#b7793f',
    background: '#f5f0e8',
    text: '#2c2521',
    heroTitle: 'Good coffee. Great company.',
    heroText: 'Your new favourite local ritual.',
    buttonText: 'View our menu',
    features: ['Our menu', 'Our story', 'Find us'],
  },
];

const socialProjects = ['use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { ArrowRight, Facebook, Globe, Instagram, Moon, PenTool, Sun } from 'lucide-react';

const lightPurplePaperTexture = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22480%22%20height%3D%22480%22%3E%3Cfilter%20id%3D%22crumple%22%20x%3D%220%22%20y%3D%220%22%20width%3D%22100%25%22%20height%3D%22100%25%22%3E%3CfeTurbulence%20type%3D%22turbulence%22%20baseFrequency%3D%220.015%200.04%22%20numOctaves%3D%223%22%20seed%3D%2227%22%20result%3D%22noise%22%2F%3E%3CfeDiffuseLighting%20in%3D%22noise%22%20lighting-color%3D%22%23ffffff%22%20surfaceScale%3D%227%22%20diffuseConstant%3D%221.2%22%20result%3D%22light%22%3E%3CfeDistantLight%20azimuth%3D%22225%22%20elevation%3D%2242%22%2F%3E%3C%2FfeDiffuseLighting%3E%3C%2Ffilter%3E%3Crect%20width%3D%22480%22%20height%3D%22480%22%20fill%3D%22%23f4edfb%22%2F%3E%3Crect%20width%3D%22480%22%20height%3D%22480%22%20filter%3D%22url(%23crumple)%22%20opacity%3D%220.11%22%20style%3D%22mix-blend-mode%3Amultiply%22%2F%3E%3C%2Fsvg%3E";

const logoProjects = [
  {
    title: 'Tree of Life Logo',
    image: '/LLC%20-%207.png',
    alt: 'Tree of Life custom tree-woman logo in warm orange',
    description: 'A custom tree-woman silhouette with a warm orange colour palette and meaningful natural symbolism.',
    background: '#000000',
  },
  {
    title: 'ACMU Circle Logo',
    image: '/ACMU%20Circle%20Logo%20%2B%20Transparent.png',
    alt: 'Australian Chinese Medicine Union circular multi-coloured logo',
    description: 'A circular, multi-coloured emblem created for the Australian Chinese Medicine Union.',
    background: '#000000',
  },
  {
    title: 'Rainbow Hub Logo',
    image: '/Rainbow%20Hub%20Logo%20%281%29.png.png',
    alt: 'Rainbow Hub colourful infinity-style logo with connected figures',
    description: 'A vibrant rainbow infinity-style symbol with interconnected figures, expressing connection and community.',
    background: '#000000',
  },
  {
    title: 'The Psychic Online Logo',
    image: '/Ros%20Logo%201-1%20-Green%20%23009966.png.png',
    alt: 'The Psychic Online green celestial emblem with a central pentacle',
    description: 'A mystical green emblem featuring celestial details, luminous linework and a central pentacle.',
    background: '#202124',
  },
  {
    title: 'FFF Logo',
    image: '/FFF%20logo.png',
    alt: 'FFF illustrated winged heart and stethoscope logo in purple and teal',
    description: 'An illustrated winged heart and stethoscope emblem in rich purple and teal tones.',
    background: '#ffffff',
  },
];

const socialProjects = [
  {
    title: 'Client Testimonial Reel',
    description: 'A branded testimonial video layout with a laptop mock-up.',
    videoUrl: 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F785756216249587&show_text=false&width=500',
  },
  {
    title: 'Social Graphics & Scheduling',
    description: 'A branded promotional reel created for social media engagement.',
    videoUrl: 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F139782255673309&show_text=false&width=500',
  },
];

export default function Projects() {
  const [isDark, setIsDark] = useState(false);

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

  const bodyText = isDark ? '#cbd5e1' : '#64748b';
  const headingText = isDark ? 'white' : '#1e293b';
  const cardBackground = isDark ? '#2D1B4E' : '#ffffff';

  return (
    <div style={{ minHeight: '100vh', backgroundColor: isDark ? '#1A0A2E' : '#f4edfb', backgroundImage: isDark ? 'none' : `url("${lightPurplePaperTexture}")`, backgroundRepeat: 'repeat', backgroundSize: '480px 480px', transition: 'background 0.3s' }}>
      <style>{`
        .projects-nav { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; justify-content: flex-end; }
        .projects-nav a { text-decoration: none; }
        .projects-hero-title { font-size: 3rem; }
        .projects-section-title { font-size: 2.25rem; }
        .projects-logo-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; }
        .projects-website-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 28px; }
        .projects-social-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; }
        .projects-cta-buttons { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
        @media (max-width: 760px) {
          .projects-nav .nav-secondary { display: none; }
          .projects-hero-title { font-size: 2.35rem; }
          .projects-section-title { font-size: 1.85rem; }
          .projects-logo-grid { grid-template-columns: 1fr; }
          .projects-website-grid { grid-template-columns: 1fr; }
          .projects-social-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 440px) {
          .projects-nav { gap: 8px; }
          .projects-nav .nav-portfolio { display: none; }
          .projects-nav .contact-link { padding: 9px 12px !important; }
        }
      `}</style>

      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, background: isDark ? 'rgba(26, 10, 46, 0.92)' : 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(12px)', borderBottom: isDark ? '1px solid rgba(123, 47, 190, 0.3)' : '1px solid rgba(123, 47, 190, 0.15)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 72, gap: 16 }}>
            <Link href="/" aria-label="Purple Spark Creative home" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
              <Image src="/logo.png" alt="Purple Spark Creative" width={40} height={40} style={{ height: 40, width: 'auto' }} />
            </Link>
            <nav className="projects-nav" aria-label="Main navigation">
              <Link className="nav-secondary" href="/#services" style={{ color: isDark ? '#c4b5fd' : '#475569' }}>Services</Link>
              <Link className="nav-secondary" href="/#pricing" style={{ color: isDark ? '#c4b5fd' : '#475569' }}>Pricing</Link>
              <Link className="nav-portfolio" href="/projects" aria-current="page" style={{ color: '#7c3aed', fontWeight: 600 }}>Portfolio</Link>
              <Link className="nav-secondary" href="/get-started" style={{ color: isDark ? '#c4b5fd' : '#475569', fontWeight: 500 }}>Get Started</Link>
              <button
                type="button"
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                onClick={() => { setIsDark(!isDark); localStorage.setItem('darkMode', (!isDark).toString()); }}
                style={{ padding: 8, borderRadius: 8, background: isDark ? '#7B2FBE' : '#f1f5f9', color: isDark ? 'white' : '#475569', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <Link className="contact-link" href="/#contact" style={{ padding: '10px 20px', background: '#7B2FBE', color: 'white', fontWeight: 500, borderRadius: 12 }}>Contact Us</Link>
            </nav>
          </div>
        </div>
      </header>

      <main style={{ paddingTop: 72 }}>
        <section style={{ position: 'relative', overflow: 'hidden', padding: '96px 24px 80px', background: 'linear-gradient(135deg, #6d28d9 0%, #7c3aed 50%, #a855f7 100%)', textAlign: 'center' }}>
          <div style={{ position: 'absolute', top: -100, left: -80, width: 320, height: 320, background: 'rgba(0, 212, 255, 0.18)', borderRadius: '50%', filter: 'blur(60px)' }} />
          <div style={{ position: 'absolute', bottom: -120, right: -80, width: 360, height: 360, background: 'rgba(255, 255, 255, 0.14)', borderRadius: '50%', filter: 'blur(70px)' }} />
          <div style={{ position: 'relative', maxWidth: 850, margin: '0 auto' }}>
            <p style={{ display: 'inline-block', margin: '0 0 20px', padding: '8px 16px', borderRadius: 9999, background: 'rgba(255,255,255,0.18)', color: 'white', fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.04em' }}>PURPLE SPARK CREATIVE PORTFOLIO</p>
            <h1 className="projects-hero-title" style={{ margin: '0 0 20px', color: 'white', fontWeight: 700, lineHeight: 1.15 }}>Our Projects</h1>
            <p style={{ maxWidth: 650, margin: '0 auto', color: 'rgba(255,255,255,0.9)', fontSize: '1.125rem', lineHeight: 1.7 }}>A growing collection of brands and creative content designed to help small businesses stand out.</p>
          </div>
        </section>

        <section id="logo-designs" style={{ padding: '80px 24px', background: isDark ? '#1A0A2E' : 'rgba(255, 255, 255, 0.35)' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <div style={{ width: 56, height: 56, margin: '0 auto 16px', borderRadius: 16, background: 'linear-gradient(135deg, rgba(123,47,190,0.18), rgba(0,212,255,0.18))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <PenTool size={28} color="#7c3aed" />
              </div>
              <h2 className="projects-section-title" style={{ margin: '0 0 12px', color: headingText, fontWeight: 700 }}>Logo Designs</h2>
              <p style={{ margin: 0, color: bodyText }}>Distinctive, memorable identities created for each business.</p>
            </div>

            <div className="projects-logo-grid">
              {logoProjects.map((logo) => (
                <article key={logo.title} style={{ display: 'flex', flexDirection: 'column', background: cardBackground, borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(123, 47, 190, 0.22)', boxShadow: '0 18px 45px rgba(70, 30, 110, 0.12)' }}>
                  <div style={{ aspectRatio: '1', background: logo.background, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    <img src={logo.image} alt={logo.alt} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </div>
                  <div style={{ padding: 24, flex: 1 }}>
                    <p style={{ margin: '0 0 8px', color: '#7c3aed', fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Logo Design</p>
                    <h3 style={{ margin: '0 0 10px', color: headingText, fontSize: '1.25rem' }}>{logo.title}</h3>
                    <p style={{ margin: 0, color: bodyText, lineHeight: 1.6, fontSize: '0.9rem' }}>{logo.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <p style={{ margin: '24px 0 0', color: bodyText, textAlign: 'center', fontSize: '0.9rem' }}>More logo projects will be added here as they are completed.</p>
          </div>
        </section>

        <section id="social-media" style={{ padding: '80px 24px', background: isDark ? '#1f2937' : 'rgba(245, 240, 255, 0.4)' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <h2 className="projects-section-title" style={{ margin: '0 0 12px', color: headingText, fontWeight: 700 }}>Social Media Content</h2>
              <p style={{ margin: 0, color: bodyText }}>Branded graphics and reels designed for engaging social feeds.</p>
            </div>
            <div className="projects-social-grid">
              {socialProjects.map((project) => (
                <article key={project.title} style={{ background: cardBackground, borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(123, 47, 190, 0.22)', boxShadow: '0 12px 30px rgba(70, 30, 110, 0.1)' }}>
                  <div style={{ aspectRatio: '4/3', background: '#1A0A2E' }}>
                    <iframe
                      src={project.videoUrl}
                      title={project.title}
                      loading="lazy"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      allowFullScreen
                      style={{ width: '100%', height: '100%', border: 'none' }}
                    />
                  </div>
                  <div style={{ padding: 24 }}>
                    <p style={{ margin: '0 0 8px', color: '#7c3aed', fontWeight: 600, fontSize: '0.875rem' }}>Social Media Content</p>
                    <h3 style={{ margin: '0 0 8px', color: headingText, fontSize: '1.25rem' }}>{project.title}</h3>
                    <p style={{ margin: 0, color: bodyText, lineHeight: 1.6 }}>{project.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="website-designs" style={{ padding: '80px 24px', background: isDark ? '#1A0A2E' : 'rgba(255, 255, 255, 0.35)' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <h2 className="projects-section-title" style={{ margin: '0 0 12px', color: headingText, fontWeight: 700 }}>Website Designs</h2>
              <p style={{ margin: 0, color: bodyText }}>Responsive homepage concepts showing different styles for small businesses.</p>
            </div>
            <div className="projects-website-grid">
              {websiteConcepts.map((site) => (
                <article key={site.title} style={{ background: cardBackground, borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(123, 47, 190, 0.22)', boxShadow: '0 18px 45px rgba(70, 30, 110, 0.12)' }}>
                  <div aria-label={`${site.title} browser-style website mock-up`} style={{ padding: 12, background: isDark ? '#12071f' : '#e9e2f0' }}>
                    <div style={{ borderRadius: 14, overflow: 'hidden', background: site.background, boxShadow: '0 10px 24px rgba(15, 23, 42, 0.14)' }}>
                      <div style={{ height: 30, padding: '0 10px', background: '#ffffff', borderBottom: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ display: 'flex', gap: 4 }}>
                          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#fb7185' }} />
                          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#fbbf24' }} />
                          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#34d399' }} />
                        </div>
                        <span style={{ flex: 1, padding: '3px 8px', borderRadius: 9999, background: '#f1f5f9', color: '#94a3b8', fontSize: 7, textAlign: 'center', overflow: 'hidden', whiteSpace: 'nowrap' }}>{site.domain}</span>
                      </div>
                      <div style={{ padding: '10px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: site.text }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 9, fontWeight: 700 }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: site.accent }} />{site.title}</span>
                        <span style={{ fontSize: 7, opacity: 0.75, letterSpacing: '0.03em' }}>Home &nbsp; About &nbsp; Contact</span>
                      </div>
                      <div style={{ position: 'relative', height: 168, overflow: 'hidden', background: site.accent }}>
                        <img src={site.image} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(15, 23, 42, 0.82) 0%, rgba(15, 23, 42, 0.42) 65%, rgba(15, 23, 42, 0.12) 100%)' }} />
                        <div style={{ position: 'absolute', inset: 0, padding: '20px 18px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', color: 'white' }}>
                          <span style={{ marginBottom: 7, fontSize: 7, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', opacity: 0.85 }}>WELCOME TO {site.title}</span>
                          <h3 style={{ maxWidth: 205, margin: '0 0 7px', fontSize: 20, lineHeight: 1.12 }}>{site.heroTitle}</h3>
                          <p style={{ margin: '0 0 12px', fontSize: 8, opacity: 0.9 }}>{site.heroText}</p>
                          <span style={{ padding: '6px 10px', borderRadius: 5, background: site.accent, color: 'white', fontSize: 8, fontWeight: 700 }}>{site.buttonText}</span>
                        </div>
                      </div>
                      <div style={{ padding: 12, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 7 }}>
                        {site.features.map((feature) => (
                          <span key={feature} style={{ padding: '9px 4px', borderRadius: 6, background: '#ffffff', color: site.text, fontSize: 7, fontWeight: 600, textAlign: 'center', boxShadow: '0 2px 6px rgba(15, 23, 42, 0.06)' }}>{feature}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div style={{ padding: 24 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 10 }}>
                      <p style={{ margin: 0, color: '#7c3aed', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{site.category}</p>
                      <span style={{ flexShrink: 0, padding: '4px 8px', borderRadius: 9999, background: isDark ? 'rgba(124, 58, 237, 0.18)' : '#f5f0ff', color: '#7c3aed', fontSize: '0.65rem', fontWeight: 700 }}>DEMO</span>
                    </div>
                    <h3 style={{ margin: '0 0 9px', color: headingText, fontSize: '1.25rem' }}>{site.title}</h3>
                    <p style={{ margin: 0, color: bodyText, lineHeight: 1.6, fontSize: '0.9rem' }}>{site.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <p style={{ maxWidth: 700, margin: '26px auto 0', color: bodyText, textAlign: 'center', fontSize: '0.85rem', lineHeight: 1.6 }}>These are self-initiated concept designs created to demonstrate layout and visual direction. They are not presented as client work.</p>
            <div style={{ textAlign: 'center', marginTop: 30 }}>
              <Link href="/get-started" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 26px', background: '#7c3aed', color: 'white', fontWeight: 600, borderRadius: 12, textDecoration: 'none' }}>Start Your Website Project <ArrowRight size={19} /></Link>
            </div>
          </div>
        </section>

        <section style={{ padding: '72px 24px', background: isDark ? '#2D1B4E' : '#f5f0ff', textAlign: 'center' }}>
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            <h2 style={{ margin: '0 0 16px', color: headingText, fontSize: '2rem' }}>Like what you see?</h2>
            <p style={{ margin: '0 0 28px', color: bodyText, lineHeight: 1.7 }}>Let&apos;s create a visual identity that helps your business stand out.</p>
            <div className="projects-cta-buttons">
              <Link href="/get-started" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 26px', background: '#7c3aed', color: 'white', fontWeight: 600, borderRadius: 12, textDecoration: 'none' }}>Start a Project <ArrowRight size={19} /></Link>
              <Link href="/#contact" style={{ display: 'inline-flex', alignItems: 'center', padding: '14px 26px', background: 'transparent', color: '#7c3aed', fontWeight: 600, borderRadius: 12, border: '2px solid #7c3aed', textDecoration: 'none' }}>Contact Us</Link>
            </div>
          </div>
        </section>
      </main>

      <footer style={{ padding: '32px 24px', background: isDark ? '#12071f' : '#ffffff', borderTop: '1px solid rgba(123, 47, 190, 0.18)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Image src="/logo.png" alt="" width={32} height={32} style={{ height: 32, width: 'auto' }} />
            <span style={{ color: bodyText, fontSize: '0.875rem' }}>© 2026 Purple Spark Creative. All rights reserved.</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <a href="https://facebook.com/purplesparkcreative" target="_blank" rel="noopener noreferrer" aria-label="Purple Spark Creative on Facebook" style={{ color: '#7c3aed' }}><Facebook size={21} /></a>
            <a href="https://instagram.com/purplesparkcreative" target="_blank" rel="noopener noreferrer" aria-label="Purple Spark Creative on Instagram" style={{ color: '#7c3aed' }}><Instagram size={21} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
