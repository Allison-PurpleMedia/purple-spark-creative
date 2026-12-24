'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState, type CSSProperties, type FormEvent } from 'react';
import { ArrowLeft, Check, CheckCircle2, Lock, Mail, Send, Sparkles } from 'lucide-react';

const lightPurplePaperTexture = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22480%22%20height%3D%22480%22%3E%3Cfilter%20id%3D%22crumple%22%20x%3D%220%22%20y%3D%220%22%20width%3D%22100%25%22%20height%3D%22100%25%22%3E%3CfeTurbulence%20type%3D%22turbulence%22%20baseFrequency%3D%220.015%200.04%22%20numOctaves%3D%223%22%20seed%3D%2227%22%20result%3D%22noise%22%2F%3E%3CfeDiffuseLighting%20in%3D%22noise%22%20lighting-color%3D%22%23ffffff%22%20surfaceScale%3D%227%22%20diffuseConstant%3D%221.2%22%20result%3D%22light%22%3E%3CfeDistantLight%20azimuth%3D%22225%22%20elevation%3D%2242%22%2F%3E%3C%2FfeDiffuseLighting%3E%3C%2Ffilter%3E%3Crect%20width%3D%22480%22%20height%3D%22480%22%20fill%3D%22%23f4edfb%22%2F%3E%3Crect%20width%3D%22480%22%20height%3D%22480%22%20filter%3D%22url(%23crumple)%22%20opacity%3D%220.11%22%20style%3D%22mix-blend-mode%3Amultiply%22%2F%3E%3C%2Fsvg%3E";

type FieldType = 'text' | 'email' | 'url' | 'textarea' | 'select' | 'checkboxes';

type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  full?: boolean;
  help?: string;
};

type ServiceConfig = {
  name: string;
  package: string;
  deposit: string;
  heroTitle: string;
  heroText: string;
  briefTitle: string;
  briefIntro: string;
  subject: string;
  fields: Field[];
};

const contactFields: Field[] = [
  { name: 'name', label: 'Your name', type: 'text', required: true, placeholder: 'Your full name' },
  { name: 'email', label: 'Email address', type: 'email', required: true, placeholder: 'you@yourbusiness.com' },
  { name: 'business_name', label: 'Business name', type: 'text', required: true, placeholder: 'Your business or brand name' },
  { name: 'website_socials', label: 'Website or social media links', type: 'text', placeholder: 'Paste any links that will help me get to know your business', full: true },
  { name: 'business_description', label: 'What does your business do?', type: 'textarea', required: true, placeholder: 'Tell me what you offer, who you help and what makes your business special.', full: true },
];

const serviceConfigs: Record<string, ServiceConfig> = {
  'logo-design': {
    name: 'Logo Design',
    package: 'Logo Design package',
    deposit: 'A$248.50 deposit confirmed',
    heroTitle: "Let's create a logo you'll love",
    heroText: 'Tell me about your business, your style and your ideas. This brief gives me everything I need to start creating a logo that feels like you.',
    briefTitle: 'Your logo design brief',
    briefIntro: 'Share as much detail as you can. There are no wrong answers — this is simply your chance to tell me what you have in mind.',
    subject: 'New Logo Design project brief - Purple Spark Creative',
    fields: [
      ...contactFields,
      { name: 'logo_wording', label: 'Exact wording for your logo', type: 'text', required: true, placeholder: 'The business name exactly as it should appear', full: true },
      { name: 'tagline', label: 'Tagline or slogan', type: 'text', placeholder: 'Optional — include it only if you want it in the logo', full: true },
      { name: 'logo_styles', label: 'Which logo styles appeal to you?', type: 'checkboxes', options: ['Modern', 'Minimal', 'Elegant', 'Playful', 'Bold', 'Hand-drawn', 'Vintage', 'Luxury'], full: true },
      { name: 'preferred_colours', label: 'Preferred colours', type: 'text', placeholder: 'List any colours you love or already use' },
      { name: 'colours_to_avoid', label: 'Colours to avoid', type: 'text', placeholder: 'Optional' },
      { name: 'symbols_imagery', label: 'Symbols or imagery to include or avoid', type: 'textarea', placeholder: 'For example: a leaf, a heart, an abstract mark — or anything you definitely do not want.', full: true },
      { name: 'logo_usage', label: 'Where will you use your logo?', type: 'checkboxes', options: ['Website', 'Social media', 'Business cards', 'Signage', 'Packaging', 'Clothing or merchandise'], full: true },
      { name: 'inspiration_links', label: 'Logo inspiration or existing brand assets', type: 'url', placeholder: 'Paste a link to logos you like, Pinterest boards, Google Drive or Dropbox', full: true, help: 'Please make sure shared links can be opened without requesting access.' },
      { name: 'anything_else', label: 'Anything else I should know?', type: 'textarea', placeholder: 'Add any other ideas, must-haves or questions here.', full: true },
    ],
  },
  'branding-kit': {
    name: 'Branding Kit',
    package: 'Branding Kit package',
    deposit: 'A$498.50 deposit confirmed',
    heroTitle: "Let's build a brand that feels like you",
    heroText: 'Your branding kit starts with your story. Tell me about your business, your audience and the look and feel you want so I can bring your brand to life.',
    briefTitle: 'Your branding kit brief',
    briefIntro: 'This helps me create a consistent brand identity, from your logo suite and colours to your typography and social media profile assets.',
    subject: 'New Branding Kit project brief - Purple Spark Creative',
    fields: [
      ...contactFields,
      { name: 'logo_wording', label: 'Exact wording for your logo', type: 'text', required: true, placeholder: 'The business name exactly as it should appear', full: true },
      { name: 'tagline', label: 'Tagline or slogan', type: 'text', placeholder: 'Optional — include it only if you want it in your branding', full: true },
      { name: 'target_audience', label: 'Who is your ideal customer or client?', type: 'textarea', required: true, placeholder: 'Describe who you want to attract and what matters to them.', full: true },
      { name: 'brand_personality', label: 'How should your brand feel?', type: 'text', required: true, placeholder: 'For example: warm, modern, playful, calm, premium or bold', full: true },
      { name: 'preferred_colours', label: 'Preferred colours', type: 'text', placeholder: 'List any colours you love or already use' },
      { name: 'colours_to_avoid', label: 'Colours to avoid', type: 'text', placeholder: 'Optional' },
      { name: 'brand_styles', label: 'Which design styles appeal to you?', type: 'checkboxes', options: ['Modern', 'Minimal', 'Elegant', 'Playful', 'Bold', 'Organic', 'Vintage', 'Luxury'], full: true },
      { name: 'social_platforms', label: 'Which social profile assets do you need?', type: 'checkboxes', options: ['Facebook', 'Instagram', 'LinkedIn', 'TikTok', 'YouTube', 'Pinterest'], full: true },
      { name: 'inspiration_links', label: 'Brand inspiration or existing assets', type: 'url', placeholder: 'Paste a link to inspiration, Pinterest boards, Google Drive or Dropbox', full: true, help: 'Please make sure shared links can be opened without requesting access.' },
      { name: 'anything_else', label: 'Anything else I should know?', type: 'textarea', placeholder: 'Add any other ideas, must-haves or questions here.', full: true },
    ],
  },
  'social-media-graphics': {
    name: 'Social Media Graphics',
    package: '10 custom social media graphics',
    deposit: 'A$248.50 deposit confirmed',
    heroTitle: "Let's make your social media shine",
    heroText: 'Tell me about your business, your content and where you post. I’ll use your brief to create 10 custom, editable Canva graphics that look and feel like your brand.',
    briefTitle: 'Your social media graphics brief',
    briefIntro: 'You do not need to write every post now. Give me your topics, offers and ideas, and let me know which platforms you use.',
    subject: 'New Social Media Graphics project brief - Purple Spark Creative',
    fields: [
      ...contactFields,
      { name: 'social_platforms', label: 'Which platforms are these graphics for?', type: 'checkboxes', options: ['Facebook', 'Instagram', 'LinkedIn', 'TikTok', 'Other'], full: true, help: 'Your package includes sizing for up to two platforms.' },
      { name: 'social_handles', label: 'Your social media handles or page links', type: 'text', placeholder: 'For example: @yourbusiness or paste your page links', full: true },
      { name: 'graphic_types', label: 'What kinds of graphics would you like?', type: 'checkboxes', options: ['Promotions or offers', 'Educational tips', 'Testimonials', 'Quotes', 'Product or service features', 'Announcements', 'Events', 'A mix of everything'], full: true },
      { name: 'content_topics', label: 'Topics, offers or content for your 10 graphics', type: 'textarea', required: true, placeholder: 'List your ideas, offers, key messages or topics. A rough list is perfectly fine.', full: true },
      { name: 'target_audience', label: 'Who are you trying to reach?', type: 'textarea', required: true, placeholder: 'Describe your ideal audience and the action you want them to take.', full: true },
      { name: 'brand_style', label: 'How should your graphics look and feel?', type: 'text', placeholder: 'For example: bright and fun, clean and professional, soft and calming', full: true },
      { name: 'asset_links', label: 'Logo, photos and other brand assets', type: 'url', placeholder: 'Paste a Google Drive, Dropbox or other shared folder link', full: true, help: 'Please make sure shared links can be opened without requesting access.' },
      { name: 'canva_email', label: 'Canva account email, if different', type: 'email', placeholder: 'Optional — for sharing your editable templates' },
      { name: 'scheduling', label: 'Would you like help scheduling these graphics?', type: 'select', options: ['Yes', 'No', 'I would like to discuss this'] },
      { name: 'anything_else', label: 'Anything else I should know?', type: 'textarea', placeholder: 'Add any other ideas, must-haves or questions here.', full: true },
    ],
  },
};

const inputStyle: CSSProperties = {
  width: '100%',
  padding: '13px 15px',
  borderRadius: 12,
  border: '1px solid #ddd6fe',
  background: 'white',
  color: '#1e293b',
  fontSize: '1rem',
  outline: 'none',
};

function FieldInput({ field }: { field: Field }) {
  const label = (
    <>
      {field.label}
      {field.required && <span style={{ color: '#7c3aed', marginLeft: 4 }}>*</span>}
    </>
  );

  if (field.type === 'checkboxes') {
    return (
      <fieldset className="sm:col-span-2" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ color: '#334155', fontWeight: 600, marginBottom: 12 }}>{label}</legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {field.options?.map((option) => (
            <label key={option} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 12, border: '1px solid #e9d5ff', background: '#faf7ff', color: '#475569', cursor: 'pointer' }}>
              <input type="checkbox" name={field.name} value={option} style={{ width: 17, height: 17, accentColor: '#7c3aed' }} />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {field.help && <p style={{ color: '#64748b', fontSize: '0.875rem', marginTop: 8 }}>{field.help}</p>}
      </fieldset>
    );
  }

  return (
    <label className={field.full ? 'sm:col-span-2' : ''} style={{ display: 'block' }}>
      <span style={{ display: 'block', color: '#334155', fontWeight: 600, marginBottom: 8 }}>{label}</span>
      {field.type === 'textarea' ? (
        <textarea name={field.name} required={field.required} placeholder={field.placeholder} rows={5} style={{ ...inputStyle, resize: 'vertical' }} />
      ) : field.type === 'select' ? (
        <select name={field.name} required={field.required} defaultValue="" style={inputStyle}>
          <option value="" disabled>Please select</option>
          {field.options?.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      ) : (
        <input type={field.type} name={field.name} required={field.required} placeholder={field.placeholder} style={inputStyle} />
      )}
      {field.help && <span style={{ display: 'block', color: '#64748b', fontSize: '0.875rem', marginTop: 8 }}>{field.help}</span>}
    </label>
  );
}

export default function ServiceProjectBrief() {
  const params = useParams<{ service: string }>();
  const config = serviceConfigs[params.service];
  const [hasPaid, setHasPaid] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  useEffect(() => {
    setHasPaid(new URLSearchParams(window.location.search).get('payment') === 'success');
  }, []);

  if (!config) {
    return (
      <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, background: '#f4edfb', textAlign: 'center' }}>
        <div>
          <h1 style={{ color: '#1e293b', fontSize: '2rem' }}>Project brief not found</h1>
          <p style={{ color: '#64748b', margin: '16px 0 24px' }}>Please use the link provided after your deposit.</p>
          <Link href="/" style={{ color: '#7c3aed', fontWeight: 600 }}>Return to Purple Spark Creative</Link>
        </div>
      </main>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch('https://formsubmit.co/ajax/allison@purplesparkcreative.com', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      const result = await response.json().catch(() => ({ success: false }));
      if (!response.ok || !(result.success === true || result.success === 'true')) throw new Error('Submission failed');
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f4edfb', backgroundImage: `url("${lightPurplePaperTexture}")`, backgroundRepeat: 'repeat', backgroundSize: '480px 480px' }}>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-purple-200/60 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <Image src="/logo.png" alt="Purple Spark Creative" width={40} height={40} style={{ height: 40, width: 'auto' }} />
            <span className="hidden font-semibold text-slate-800 sm:inline">Purple Spark Creative</span>
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#64748b', textDecoration: 'none', fontSize: '0.9rem' }}>
              <ArrowLeft size={17} /><span className="hidden sm:inline">Back to website</span><span className="sm:hidden">Home</span>
            </Link>
            <Link href="/#contact" style={{ padding: '9px 16px', borderRadius: 10, background: '#7c3aed', color: 'white', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem' }}>Contact</Link>
          </div>
        </div>
      </header>

      <main className="pt-16">
        <section className="relative overflow-hidden px-4 py-16 text-center sm:px-6 sm:py-20" style={{ background: 'linear-gradient(135deg, rgba(245,240,255,0.94), rgba(255,255,255,0.94))' }}>
          <div style={{ position: 'absolute', top: -100, left: -100, width: 320, height: 320, borderRadius: '50%', background: 'rgba(124,58,237,0.13)', filter: 'blur(50px)' }} />
          <div style={{ position: 'absolute', bottom: -120, right: -100, width: 340, height: 340, borderRadius: '50%', background: 'rgba(0,212,255,0.12)', filter: 'blur(50px)' }} />
          <div className="relative mx-auto max-w-3xl">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 999, background: hasPaid ? '#f0fdf4' : '#f3e8ff', border: hasPaid ? '1px solid #86efac' : '1px solid #d8b4fe', color: hasPaid ? '#15803d' : '#7c3aed', fontWeight: 600, fontSize: '0.875rem', marginBottom: 20 }}>
              {hasPaid ? <CheckCircle2 size={18} /> : <Sparkles size={18} />}
              {hasPaid ? 'Thank you — your deposit is confirmed' : `${config.name} project brief`}
            </div>
            <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl" style={{ margin: '0 0 20px' }}>{config.heroTitle}</h1>
            <p style={{ color: '#64748b', fontSize: '1.1rem', lineHeight: 1.75, maxWidth: 720, margin: '0 auto' }}>{config.heroText}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginTop: 26 }}>
              <span style={{ padding: '8px 14px', borderRadius: 999, background: 'white', border: '1px solid #e9d5ff', color: '#6d28d9', fontWeight: 600 }}>{config.package}</span>
              {hasPaid && <span style={{ padding: '8px 14px', borderRadius: 999, background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#15803d', fontWeight: 600 }}>{config.deposit}</span>}
            </div>
          </div>
        </section>

        <section className="px-4 py-12 sm:px-6" style={{ background: 'rgba(255,255,255,0.35)' }}>
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-8 text-center text-2xl font-bold text-slate-800">What happens next?</h2>
            <div className="grid gap-5 md:grid-cols-3">
              {[
                ['Complete your brief', 'Answer the questions below with as much detail as you can.'],
                ['I review everything', 'I’ll read through your brief and email you if I need anything else.'],
                ['Your project begins', 'I’ll get started on your designs. The remaining 50% is due on completion.'],
              ].map(([title, text], index) => (
                <div key={title} style={{ padding: 24, borderRadius: 18, background: 'rgba(255,255,255,0.88)', border: '1px solid #e9d5ff', boxShadow: '0 8px 30px rgba(124,58,237,0.06)' }}>
                  <div style={{ width: 36, height: 36, display: 'grid', placeItems: 'center', borderRadius: '50%', background: 'linear-gradient(135deg,#7c3aed,#00d4ff)', color: 'white', fontWeight: 700, marginBottom: 14 }}>{index + 1}</div>
                  <h3 style={{ color: '#1e293b', fontWeight: 700, marginBottom: 8 }}>{title}</h3>
                  <p style={{ color: '#64748b', lineHeight: 1.6, fontSize: '0.95rem' }}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="project-brief-form" className="px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-4xl" style={{ background: 'rgba(255,255,255,0.96)', borderRadius: 24, border: '1px solid #ddd6fe', boxShadow: '0 20px 60px rgba(124,58,237,0.12)', overflow: 'hidden' }}>
            <div style={{ padding: '32px 32px 26px', borderBottom: '1px solid #ede9fe', background: 'linear-gradient(135deg,#faf5ff,#ffffff)' }}>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl" style={{ marginBottom: 12 }}>{config.briefTitle}</h2>
              <p style={{ color: '#64748b', lineHeight: 1.7, marginBottom: 10 }}>{config.briefIntro}</p>
              <p style={{ color: '#7c3aed', fontSize: '0.9rem', fontWeight: 600 }}>Usually takes around 8–10 minutes · Fields marked * are required</p>
            </div>

            {!hasPaid ? (
              <div style={{ padding: '56px 28px', textAlign: 'center' }}>
                <div style={{ width: 64, height: 64, margin: '0 auto 20px', borderRadius: '50%', display: 'grid', placeItems: 'center', background: '#f3e8ff', color: '#7c3aed' }}><Lock size={30} /></div>
                <h3 style={{ color: '#1e293b', fontSize: '1.35rem', marginBottom: 12 }}>Your brief unlocks after your deposit</h3>
                <p style={{ color: '#64748b', maxWidth: 520, margin: '0 auto 24px', lineHeight: 1.7 }}>Once your payment is complete, return here using your confirmation link to fill in your project brief.</p>
                <Link href="/#pricing" style={{ display: 'inline-block', padding: '12px 22px', borderRadius: 12, background: '#7c3aed', color: 'white', textDecoration: 'none', fontWeight: 600 }}>View service pricing</Link>
              </div>
            ) : status === 'success' ? (
              <div style={{ padding: '56px 28px', textAlign: 'center' }}>
                <div style={{ width: 70, height: 70, margin: '0 auto 20px', borderRadius: '50%', display: 'grid', placeItems: 'center', background: '#f0fdf4', color: '#16a34a' }}><Check size={36} /></div>
                <h3 style={{ color: '#1e293b', fontSize: '1.7rem', marginBottom: 12 }}>Thank you — your brief has been sent!</h3>
                <p style={{ color: '#64748b', maxWidth: 560, margin: '0 auto 24px', lineHeight: 1.7 }}>I’ve received your {config.name.toLowerCase()} brief and will review it shortly. If I need anything else, I’ll contact you by email.</p>
                <Link href="/" style={{ display: 'inline-block', padding: '12px 22px', borderRadius: 12, background: '#7c3aed', color: 'white', textDecoration: 'none', fontWeight: 600 }}>Back to the website</Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ padding: '32px' }}>
                <input type="hidden" name="_subject" value={config.subject} />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="Service" value={config.name} />
                <input type="text" name="_honey" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} />

                <div className="grid gap-6 sm:grid-cols-2">
                  {config.fields.map((field) => <FieldInput key={field.name} field={field} />)}
                </div>

                {status === 'error' && (
                  <div role="alert" style={{ marginTop: 24, padding: 16, borderRadius: 12, background: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', lineHeight: 1.6 }}>
                    Your brief could not be sent. Please try again, or email it to <a href="mailto:allison@purplesparkcreative.com" style={{ color: '#7c3aed', fontWeight: 600 }}>allison@purplesparkcreative.com</a>.
                  </div>
                )}

                <div style={{ marginTop: 32, paddingTop: 26, borderTop: '1px solid #ede9fe', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 18 }}>
                  <p style={{ color: '#64748b', fontSize: '0.875rem', maxWidth: 420, lineHeight: 1.6 }}>Please don’t include passwords or payment card details. Your answers go directly to Allison.</p>
                  <button type="submit" disabled={status === 'sending'} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9, padding: '14px 24px', borderRadius: 12, border: 'none', background: '#7c3aed', color: 'white', fontWeight: 700, fontSize: '1rem', cursor: status === 'sending' ? 'wait' : 'pointer', opacity: status === 'sending' ? 0.7 : 1 }}>
                    <Send size={18} />{status === 'sending' ? 'Sending your brief…' : 'Send my project brief'}
                  </button>
                </div>
              </form>
            )}
          </div>

          <p style={{ textAlign: 'center', color: '#64748b', marginTop: 26, fontSize: '0.95rem' }}>
            Need help? Email <a href="mailto:allison@purplesparkcreative.com" style={{ color: '#7c3aed', fontWeight: 600 }}>allison@purplesparkcreative.com</a>
          </p>
        </section>
      </main>

      <footer style={{ background: '#1A0A2E', padding: '32px 24px', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <Image src="/logo.png" alt="Purple Spark Creative" width={36} height={36} style={{ height: 36, width: 'auto' }} />
          <span style={{ color: 'white', fontWeight: 600 }}>Purple Spark Creative</span>
        </div>
        <p style={{ color: '#a5b4fc', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}><Mail size={16} /> allison@purplesparkcreative.com</p>
        <p style={{ color: '#64748b', fontSize: '0.8rem', marginTop: 14 }}>© 2026 Purple Spark Creative. All rights reserved.</p>
      </footer>
    </div>
  );
}
