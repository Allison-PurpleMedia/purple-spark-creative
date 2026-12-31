// @ts-nocheck
'use client';

import { useEffect } from 'react';

/**
 * Purple Spark Creative — "Jazz Theme" visual upgrade
 * Covers the homepage, Get Started page (including template graphics), and shared chrome.
 */
export default function JazzTheme() {
  useEffect(() => {
    let fontLink = document.querySelector('link[data-psc-font]');
    if (!fontLink) {
      fontLink = document.createElement('link');
      fontLink.rel = 'stylesheet';
      fontLink.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&display=swap';
      fontLink.setAttribute('data-psc-font', '1');
      document.head.appendChild(fontLink);
    }

    let style = document.getElementById('psc-jazz-style');
    if (!style) {
      style = document.createElement('style');
      style.id = 'psc-jazz-style';
      document.head.appendChild(style);
    }
    style.textContent = CSS;

    applyPscTags();

    let timer;
    const observer = new MutationObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(applyPscTags, 60);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      document.getElementById('psc-jazz-style')?.remove();
      document.querySelectorAll('.psc-eyebrow, .psc-feat-badge, .psc-selected-pill, .psc-port-titlecol, .psc-tmpl-art').forEach((e) => e.remove());
      document.querySelectorAll('[class*="psc-"]').forEach((el) => {
        el.className = el.className.toString().split(/\s+/).filter((c) => c && !c.startsWith('psc-')).join(' ');
      });
      document.body.classList.remove('psc-jazz');
    };
  }, []);

  return null;
}

const CSS = "\nbody.psc-jazz {\n  font-family: 'Inter', sans-serif;\n  background-color: #fbf9ff !important;\n  background-image: radial-gradient(900px 500px at 8% 12%, rgba(168,85,247,0.10), transparent 60%), radial-gradient(800px 500px at 92% 30%, rgba(0,212,255,0.09), transparent 60%), radial-gradient(900px 600px at 50% 88%, rgba(217,70,239,0.09), transparent 60%) !important;\n  background-attachment: fixed !important;\n}\n.psc-jazz h1, .psc-jazz h2, .psc-jazz h3, .psc-web-card p, .psc-gs-hero h1, .psc-gs-deposit-card h2 { font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important; }\n.psc-jazz ::selection { background: #7c3aed; color: #fff; }\n.psc-header { background: rgba(255,255,255,0.78) !important; backdrop-filter: blur(20px) saturate(160%) !important; -webkit-backdrop-filter: blur(20px) saturate(160%) !important; border-bottom: 1px solid rgba(124,58,237,0.10) !important; box-shadow: 0 8px 32px -12px rgba(76,29,149,0.12) !important; }\n.psc-navlink { padding: 8px 14px !important; border-radius: 999px !important; font-weight: 500 !important; transition: all .25s ease !important; }\n.psc-navlink:hover { background: rgba(124,58,237,0.09) !important; color: #6d28d9 !important; }\n.psc-theme-btn { background: linear-gradient(135deg, rgba(124,58,237,0.12), rgba(0,212,255,0.12)) !important; border: 1px solid rgba(124,58,237,0.2) !important; border-radius: 999px !important; transition: transform .3s ease, box-shadow .3s ease !important; }\n.psc-theme-btn:hover { transform: rotate(20deg) scale(1.08); box-shadow: 0 0 20px rgba(124,58,237,0.25); }\n.psc-nav-cta { background: linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #d946ef 100%) !important; color: #fff !important; border-radius: 999px !important; padding: 10px 22px !important; font-weight: 600 !important; box-shadow: 0 8px 24px -6px rgba(147,51,234,0.55), inset 0 1px 0 rgba(255,255,255,0.3) !important; transition: transform .25s ease, box-shadow .25s ease !important; }\n.psc-nav-cta:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -6px rgba(168,85,247,0.65) !important; }\n.psc-navlink[href=\"/get-started\"] { background: rgba(124,58,237,0.10) !important; color: #6d28d9 !important; font-weight: 600 !important; }\n.psc-hero { overflow: hidden !important; position: relative; background: radial-gradient(ellipse 60% 55% at 15% 20%, rgba(217,70,239,0.38) 0%, transparent 65%), radial-gradient(ellipse 55% 65% at 88% 80%, rgba(0,212,255,0.28) 0%, transparent 65%), linear-gradient(135deg, #2a0a4e 0%, #4c1287 42%, #6d28d9 78%, #7c3aed 100%) !important; box-shadow: inset 0 -80px 100px -60px rgba(12,2,28,0.6); }\n.psc-hero::before { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px); background-size: 56px 56px; mask-image: radial-gradient(ellipse at 50% 50%, black 30%, transparent 80%); pointer-events: none; }\n.psc-hero-btn-main { background: linear-gradient(135deg, #00e5ff 0%, #00d4ff 45%, #38bdf8 100%) !important; color: #0b1026 !important; box-shadow: 0 12px 36px -6px rgba(0,212,255,0.65), inset 0 2px 0 rgba(255,255,255,0.5) !important; transition: transform .25s ease, box-shadow .25s ease !important; }\n.psc-hero-btn-main:hover { transform: translateY(-3px) scale(1.02) !important; box-shadow: 0 20px 48px -6px rgba(0,229,255,0.8) !important; }\n.psc-hero-btn-ghost { background: rgba(255,255,255,0.10) !important; backdrop-filter: blur(12px) !important; border: 1px solid rgba(255,255,255,0.32) !important; box-shadow: inset 0 1px 0 rgba(255,255,255,0.2) !important; transition: all .25s ease !important; }\n.psc-hero-btn-ghost:hover { background: rgba(255,255,255,0.2) !important; transform: translateY(-2px) !important; }\n.psc-eyebrow { display: inline-flex; align-items: center; gap: 6px; padding: 6px 16px; border-radius: 999px; font-size: 0.78rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: #7c3aed; background: linear-gradient(135deg, rgba(124,58,237,0.10), rgba(0,212,255,0.12)); border: 1px solid rgba(124,58,237,0.2); box-shadow: 0 4px 14px -4px rgba(124,58,237,0.18); margin-bottom: 18px; }\n.psc-eyebrow.psc-center { display: flex; width: fit-content; margin-left: auto; margin-right: auto; }\n.psc-h2 { background: linear-gradient(120deg, #1e1b4b 10%, #6d28d9 50%, #c026d3 85%) !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent !important; color: transparent !important; letter-spacing: -0.025em !important; line-height: 1.2 !important; }\n.psc-sec-services { background: linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(243,232,255,0.45) 100%) !important; }\n.psc-sec-pricing { background: radial-gradient(ellipse 70% 60% at 50% 40%, rgba(168,85,247,0.09), transparent 75%) !important; }\n.psc-sec-website-pricing { background: linear-gradient(180deg, rgba(237,233,254,0.45) 0%, rgba(224,242,254,0.35) 100%) !important; }\n.psc-sec-portfolio { background: linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(250,232,255,0.45) 100%) !important; }\n.psc-sec-portfolio .psc-sec-head { text-align: left !important; }\n.psc-sec-contact { background: radial-gradient(ellipse 65% 60% at 50% 50%, rgba(124,58,237,0.10), transparent 75%) !important; }\n.psc-card { transition: transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s ease, border-color .35s ease !important; }\n.psc-svc-card { position: relative !important; background: linear-gradient(155deg, #ffffff 0%, #faf7ff 60%, #f3eeff 100%) !important; border: 1px solid rgba(124,58,237,0.16) !important; border-radius: 24px !important; padding: 32px 26px !important; box-shadow: 0 2px 6px rgba(76,29,149,0.04), 0 18px 38px -16px rgba(109,40,217,0.18) !important; overflow: hidden !important; }\n.psc-svc-card::before { content: ''; position: absolute; top: -50px; right: -50px; width: 140px; height: 140px; border-radius: 50%; background: radial-gradient(circle, rgba(0,212,255,0.16), rgba(168,85,247,0.12) 45%, transparent 70%); transition: transform .45s ease; pointer-events: none; }\n.psc-svc-card::after { content: ''; position: absolute; left: 26px; right: 26px; top: 0; height: 3px; border-radius: 0 0 4px 4px; background: linear-gradient(90deg, #7c3aed, #d946ef, #00d4ff); transform: scaleX(0.25); transform-origin: left; opacity: 0.55; transition: transform .35s ease, opacity .35s ease; }\n.psc-svc-card:hover { transform: translateY(-8px) !important; border-color: rgba(124,58,237,0.38) !important; box-shadow: 0 28px 56px -18px rgba(109,40,217,0.32) !important; }\n.psc-svc-card:hover::after { transform: scaleX(1); opacity: 1; }\n.psc-svc-card:hover::before { transform: scale(1.5); }\n.psc-svc-icon { width: 62px !important; height: 62px !important; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 55%, #06b6d4 130%) !important; border-radius: 18px !important; box-shadow: 0 12px 24px -8px rgba(124,58,237,0.55), inset 0 2px 2px rgba(255,255,255,0.35) !important; transform: rotate(-4deg); transition: transform .35s ease !important; position: relative; z-index: 1; }\n.psc-svc-icon svg { stroke: #ffffff !important; color: #ffffff !important; }\n.psc-svc-card:hover .psc-svc-icon { transform: rotate(4deg) scale(1.08); }\n.psc-svc-card h3 { color: #1e1b4b !important; position: relative; z-index: 1; }\n.psc-svc-card p { color: #5b5670 !important; line-height: 1.65 !important; position: relative; z-index: 1; }\n.psc-price-card { position: relative !important; background: linear-gradient(165deg, #ffffff 0%, #faf8ff 100%) !important; border: 1px solid rgba(124,58,237,0.2) !important; border-radius: 26px !important; padding: 36px 32px !important; box-shadow: 0 20px 50px -20px rgba(109,40,217,0.22) !important; }\n.psc-price-card:hover { transform: translateY(-8px) !important; box-shadow: 0 32px 64px -22px rgba(109,40,217,0.34) !important; }\n.psc-price-card h3 { color: #1e1b4b !important; }\n.psc-price-card > p:nth-of-type(1) { background: linear-gradient(120deg, #7c3aed, #c026d3) !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent !important; }\n.psc-price-card li { color: #4b4663 !important; }\n.psc-price-card li svg { color: #9333ea !important; }\n.psc-price-featured { background: radial-gradient(circle at 90% 5%, rgba(0,212,255,0.28), transparent 40%), radial-gradient(circle at 5% 95%, rgba(217,70,239,0.32), transparent 45%), linear-gradient(155deg, #2b0a54 0%, #4c1d95 55%, #6d28d9 100%) !important; border: 1px solid rgba(216,180,254,0.4) !important; box-shadow: 0 30px 70px -20px rgba(76,29,149,0.6), 0 0 0 4px rgba(124,58,237,0.10), inset 0 1px 0 rgba(255,255,255,0.25) !important; transform: translateY(-10px); }\n.psc-price-featured:hover { transform: translateY(-16px) !important; }\n.psc-price-featured h3, .psc-price-featured > p:nth-of-type(1) { -webkit-text-fill-color: #ffffff !important; color: #fff !important; }\n.psc-price-featured p, .psc-price-featured li { color: rgba(255,255,255,0.88) !important; }\n.psc-price-featured li svg { color: #00e5ff !important; }\n.psc-feat-badge { align-self: flex-start; padding: 6px 14px; border-radius: 999px; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; color: #0b1026; background: linear-gradient(90deg, #00f0ff, #a5f3fc); box-shadow: 0 6px 20px rgba(0,212,255,0.45); margin-bottom: 18px; }\n.psc-btn { display: inline-flex !important; align-items: center; justify-content: center; border-radius: 14px !important; font-weight: 700 !important; transition: transform .25s ease, box-shadow .25s ease !important; }\n.psc-btn-purple { background: linear-gradient(135deg, #7c3aed 0%, #9333ea 50%, #d946ef 100%) !important; color: #ffffff !important; box-shadow: 0 12px 28px -8px rgba(147,51,234,0.55) !important; }\n.psc-btn-cyan { background: linear-gradient(135deg, #00e5ff 0%, #22d3ee 50%, #38bdf8 100%) !important; color: #0b1026 !important; box-shadow: 0 12px 30px -6px rgba(0,212,255,0.55) !important; }\n.psc-btn:hover { transform: translateY(-3px) !important; filter: brightness(1.06); }\n.psc-web-card { position: relative !important; background: radial-gradient(circle at 15% 0%, rgba(217,70,239,0.28), transparent 45%), radial-gradient(circle at 90% 100%, rgba(0,212,255,0.24), transparent 50%), linear-gradient(155deg, #1c0836 0%, #2e1065 55%, #4c1d95 100%) !important; border: 1px solid rgba(192,132,252,0.45) !important; border-radius: 32px !important; box-shadow: 0 40px 90px -25px rgba(46,16,101,0.65), 0 0 60px -20px rgba(0,212,255,0.35), inset 0 1px 0 rgba(255,255,255,0.2) !important; }\n.psc-web-card h3 { color: #fff !important; }\n.psc-web-card p { color: rgba(255,255,255,0.78) !important; }\n.psc-web-card p:nth-of-type(2) { background: linear-gradient(90deg, #ffffff 0%, #67e8f9 50%, #e879f9 100%) !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent !important; }\n.psc-web-card li { color: rgba(255,255,255,0.92) !important; }\n.psc-web-card li svg { color: #00e5ff !important; }\n.psc-btn-glass-light { background: rgba(255,255,255,0.14) !important; border: 1px solid rgba(255,255,255,0.35) !important; color: #ffffff !important; backdrop-filter: blur(8px) !important; }\n.psc-port-card { background: #ffffff !important; border: 1px solid rgba(124,58,237,0.14) !important; border-radius: 24px !important; box-shadow: 0 16px 36px -16px rgba(76,29,149,0.2) !important; overflow: hidden !important; }\n.psc-port-card:hover { transform: translateY(-8px) !important; box-shadow: 0 30px 60px -20px rgba(109,40,217,0.38) !important; }\n.psc-port-media img { transition: transform .6s ease !important; }\n.psc-port-card:hover .psc-port-media img { transform: scale(1.06); }\n.psc-port-cat { display: inline-block; padding: 4px 12px !important; border-radius: 999px !important; background: linear-gradient(135deg, rgba(124,58,237,0.12), rgba(0,212,255,0.12)) !important; color: #7c3aed !important; font-weight: 700 !important; font-size: 0.75rem !important; margin-bottom: 10px !important; }\n.psc-port-card h3 { color: #1e1b4b !important; }\n#portfolio a[href=\"/projects\"] { background: linear-gradient(135deg, #7c3aed, #c026d3) !important; color: #ffffff !important; border-radius: 999px !important; padding: 12px 26px !important; font-weight: 600 !important; box-shadow: 0 12px 28px -8px rgba(147,51,234,0.5) !important; }\n.psc-standout { position: relative !important; overflow: hidden !important; background: radial-gradient(circle at 85% 20%, rgba(0,212,255,0.35), transparent 45%), radial-gradient(circle at 10% 90%, rgba(217,70,239,0.4), transparent 50%), linear-gradient(135deg, #3b0764 0%, #6d28d9 50%, #9333ea 100%) !important; }\n.psc-standout h2 { -webkit-text-fill-color: #ffffff !important; color: #fff !important; }\n.psc-standout h2 span { background: linear-gradient(90deg, #00f0ff, #67e8f9) !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent !important; }\n.psc-stat-card { background: rgba(255,255,255,0.12) !important; backdrop-filter: blur(14px) !important; border: 1px solid rgba(255,255,255,0.25) !important; border-radius: 20px !important; padding: 18px 26px !important; box-shadow: 0 12px 30px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.25) !important; }\n.psc-standout-img { border-radius: 28px !important; border: 1px solid rgba(255,255,255,0.35) !important; box-shadow: 0 30px 70px -20px rgba(0,0,0,0.5), 0 0 0 6px rgba(255,255,255,0.08), 0 0 50px rgba(0,212,255,0.3) !important; transform: rotate(2deg); }\n.psc-contact-card { background: linear-gradient(150deg, #ffffff 0%, #fbf8ff 100%) !important; border: 1px solid rgba(124,58,237,0.2) !important; border-radius: 32px !important; box-shadow: 0 35px 80px -30px rgba(109,40,217,0.35), 0 0 0 6px rgba(124,58,237,0.04) !important; }\n.psc-input { background: #f8f6ff !important; border: 1.5px solid rgba(124,58,237,0.18) !important; border-radius: 14px !important; transition: border-color .25s ease, box-shadow .25s ease !important; }\n.psc-input:focus { outline: none !important; background: #ffffff !important; border-color: #9333ea !important; box-shadow: 0 0 0 4px rgba(147,51,234,0.14) !important; }\n.psc-submit-btn { background: linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #d946ef 100%) !important; color: #fff !important; border-radius: 14px !important; font-weight: 700 !important; box-shadow: 0 14px 32px -8px rgba(147,51,234,0.55) !important; }\n.psc-submit-btn:hover { transform: translateY(-2px) !important; }\n.psc-footer { background: radial-gradient(circle at 20% 0%, rgba(124,58,237,0.25), transparent 50%), linear-gradient(180deg, #17082b 0%, #0e041c 100%) !important; border-top: 1px solid rgba(168,85,247,0.25) !important; }\n.psc-footer a { transition: color .2s ease !important; }\n.psc-footer a:hover { color: #00e5ff !important; }\nbody > div[style*=\"min-height: 100vh\"] { background-image: radial-gradient(1100px 600px at 10% 5%, rgba(168,85,247,0.13), transparent 60%), radial-gradient(900px 700px at 92% 35%, rgba(0,212,255,0.10), transparent 60%), radial-gradient(1000px 800px at 40% 85%, rgba(217,70,239,0.11), transparent 60%), linear-gradient(180deg, #fdfbff 0%, #f6f1ff 50%, #fdfbff 100%) !important; background-color: #faf8ff !important; }\nhtml.dark body.psc-jazz { background-color: #120722 !important; }\nhtml.dark .psc-h2 { background: linear-gradient(120deg, #f5f3ff, #c4b5fd, #67e8f9) !important; -webkit-background-clip: text !important; background-clip: text !important; }\nhtml.dark .psc-svc-card, html.dark .psc-price-card, html.dark .psc-port-card { background: linear-gradient(155deg, #24133f, #1b0d33) !important; border-color: rgba(168,85,247,0.3) !important; }\nhtml.dark .psc-svc-card h3, html.dark .psc-price-card h3, html.dark .psc-port-card h3 { color: #ffffff !important; }\nhtml.dark .psc-svc-card p, html.dark .psc-price-card li { color: #d8b4fe !important; }\nhtml.dark .psc-contact-card { background: #1e0f38 !important; }\nhtml.dark .psc-input { background: #140826 !important; color: #fff !important; }\nhtml.dark .psc-header { background: rgba(20,8,38,0.82) !important; }\n\n\n.psc-gs-hero { overflow: hidden !important; position: relative; background: radial-gradient(ellipse 55% 60% at 12% 20%, rgba(217,70,239,0.42) 0%, transparent 65%), radial-gradient(ellipse 55% 65% at 90% 85%, rgba(0,212,255,0.32) 0%, transparent 65%), linear-gradient(135deg, #2a0a4e 0%, #4c1287 45%, #6d28d9 100%) !important; padding: 110px 0 96px !important; }\n.psc-gs-hero > div:first-child { display: none !important; }\n.psc-gs-hero h1 { color: #ffffff !important; letter-spacing: -0.03em !important; font-weight: 800 !important; text-shadow: 0 10px 40px rgba(0,0,0,0.3) !important; }\n.psc-gs-hero h1 + p { color: rgba(255,255,255,0.88) !important; }\n.psc-gs-hero .psc-eyebrow { background: rgba(255,255,255,0.14) !important; border-color: rgba(255,255,255,0.28) !important; color: #a5f3fc !important; backdrop-filter: blur(10px) !important; }\n.psc-gs-how { background: transparent !important; }\n.psc-step-card { position: relative !important; background: linear-gradient(155deg, #ffffff 0%, #faf7ff 65%, #f4eeff 100%) !important; border: 1px solid rgba(124,58,237,0.16) !important; border-radius: 24px !important; padding: 30px 26px !important; box-shadow: 0 2px 6px rgba(76,29,149,0.04), 0 20px 40px -18px rgba(109,40,217,0.2) !important; overflow: hidden !important; transition: transform .35s ease, box-shadow .35s ease !important; }\n.psc-step-card::after { content: ''; position: absolute; left: 26px; right: 26px; top: 0; height: 3px; background: linear-gradient(90deg, #7c3aed, #d946ef, #00d4ff); opacity: 0.6; }\n.psc-step-card:hover { transform: translateY(-6px) !important; box-shadow: 0 28px 56px -20px rgba(109,40,217,0.34) !important; }\n.psc-step-num { width: 46px !important; height: 46px !important; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 55%, #06b6d4 130%) !important; border-radius: 14px !important; box-shadow: 0 10px 22px -6px rgba(124,58,237,0.55) !important; color: #ffffff !important; font-size: 1.2rem !important; flex-shrink: 0; }\n.psc-step-card h3 { color: #1e1b4b !important; font-weight: 700 !important; }\n.psc-step-card > p { color: #5b5670 !important; line-height: 1.65 !important; }\n.psc-gs-note { display: block !important; width: fit-content; margin: 28px auto 0 !important; background: rgba(255,255,255,0.85) !important; border: 1px solid rgba(124,58,237,0.2) !important; border-radius: 999px !important; padding: 12px 26px !important; color: #5b21b6 !important; font-weight: 500 !important; box-shadow: 0 10px 26px -10px rgba(124,58,237,0.25) !important; }\n.psc-gs-templates { background: linear-gradient(180deg, rgba(237,233,254,0.45), rgba(224,242,254,0.3)) !important; }\n.psc-tmpl-card { position: relative !important; background: #ffffff !important; border: 1px solid rgba(124,58,237,0.18) !important; border-radius: 26px !important; box-shadow: 0 20px 45px -20px rgba(76,29,149,0.24) !important; transition: transform .35s ease, box-shadow .35s ease, border-color .35s ease !important; }\n.psc-tmpl-card:hover { transform: translateY(-8px) !important; border-color: rgba(124,58,237,0.4) !important; box-shadow: 0 32px 64px -22px rgba(109,40,217,0.38) !important; }\n.psc-tmpl-banner { position: relative !important; height: 215px !important; overflow: hidden; }\n.psc-tmpl-card:nth-child(1) .psc-tmpl-banner { background: radial-gradient(circle at 80% 20%, rgba(197,160,89,0.35), transparent 55%), linear-gradient(135deg, #2e1065 0%, #5b21b6 55%, #7c3aed 100%) !important; }\n.psc-tmpl-card:nth-child(2) .psc-tmpl-banner { background: radial-gradient(circle at 85% 25%, rgba(56,189,248,0.4), transparent 55%), linear-gradient(135deg, #1e3a8a 0%, #4f46e5 55%, #0ea5e9 100%) !important; }\n.psc-tmpl-card:nth-child(3) .psc-tmpl-banner { background: radial-gradient(circle at 15% 85%, rgba(212,255,63,0.3), transparent 55%), linear-gradient(135deg, #701a75 0%, #c026d3 50%, #f43f5e 100%) !important; }\n.psc-tmpl-card h3 { color: #1e1b4b !important; font-weight: 700 !important; }\n.psc-tmpl-card p { color: #5b5670 !important; }\n.psc-tmpl-btn { background: rgba(124,58,237,0.07) !important; border: 1.5px solid rgba(124,58,237,0.35) !important; color: #7c3aed !important; border-radius: 14px !important; padding: 13px 24px !important; font-weight: 700 !important; transition: all .25s ease !important; }\n.psc-tmpl-card:not(.psc-tmpl-selected) .psc-tmpl-btn:hover { background: linear-gradient(135deg, #7c3aed, #c026d3) !important; color: #ffffff !important; border-color: transparent !important; }\n.psc-tmpl-selected { border: 2px solid #a855f7 !important; box-shadow: 0 30px 70px -22px rgba(124,58,237,0.5), 0 0 0 4px rgba(168,85,247,0.14) !important; }\n.psc-tmpl-selected .psc-tmpl-btn { background: linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #d946ef 100%) !important; border: none !important; color: #ffffff !important; box-shadow: 0 12px 28px -8px rgba(168,85,247,0.6) !important; }\n.psc-selected-pill { display: none; position: absolute; top: 12px !important; right: 12px !important; z-index: 5 !important; background: linear-gradient(90deg, #00f0ff, #a5f3fc); color: #0b1026; font-size: 0.75rem; font-weight: 800; padding: 5px 12px; border-radius: 999px; box-shadow: 0 6px 18px rgba(0,0,0,0.25); letter-spacing: 0.03em; }\n.psc-tmpl-selected .psc-selected-pill { display: inline-flex !important; }\n.psc-tmpl-art { position: absolute; inset: 0; z-index: 1; transition: transform .5s cubic-bezier(.2,.8,.2,1); }\n.psc-tmpl-card:hover .psc-tmpl-art { transform: scale(1.04) translateY(-2px); }\n.psc-gs-deposit-sec { background: radial-gradient(ellipse 60% 50% at 50% 35%, rgba(124,58,237,0.12), transparent 75%) !important; }\n.psc-gs-deposit-card { position: relative !important; background: radial-gradient(circle at 12% 0%, rgba(217,70,239,0.3), transparent 45%), radial-gradient(circle at 92% 100%, rgba(0,212,255,0.26), transparent 50%), linear-gradient(155deg, #1c0836 0%, #2e1065 55%, #4c1d95 100%) !important; border: 1px solid rgba(192,132,252,0.45) !important; border-radius: 30px !important; box-shadow: 0 40px 90px -25px rgba(46,16,101,0.6), 0 0 60px -22px rgba(0,212,255,0.35), inset 0 1px 0 rgba(255,255,255,0.2) !important; }\n.psc-gs-deposit-card h2 { color: #ffffff !important; -webkit-text-fill-color: #ffffff !important; }\n.psc-gs-deposit-card p { color: rgba(255,255,255,0.82) !important; }\n.psc-gs-deposit-card p strong { background: linear-gradient(90deg, #67e8f9, #f0abfc) !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent !important; }\n.psc-stripe-btn { background: linear-gradient(135deg, #00e5ff 0%, #22d3ee 50%, #38bdf8 100%) !important; color: #0b1026 !important; border-radius: 14px !important; font-weight: 800 !important; padding: 18px 36px !important; box-shadow: 0 16px 38px -8px rgba(0,212,255,0.65), inset 0 2px 0 rgba(255,255,255,0.6) !important; transition: transform .25s ease !important; }\n.psc-stripe-btn:hover { transform: translateY(-3px) scale(1.02) !important; }\n#website-brief { border-radius: 24px !important; border: 1px solid rgba(124,58,237,0.25) !important; box-shadow: 0 25px 60px -25px rgba(46,16,101,0.4) !important; }\n#website-brief > div { background: radial-gradient(circle at 50% 40%, rgba(76,29,149,0.45), rgba(26,10,46,0.65)) !important; backdrop-filter: blur(6px) !important; border-radius: 24px !important; }\n#website-brief > div > div:first-child { width: 76px !important; height: 76px !important; background: linear-gradient(135deg, #7c3aed, #c026d3) !important; box-shadow: 0 16px 36px rgba(0,0,0,0.35), 0 0 0 8px rgba(255,255,255,0.12) !important; }\n#website-brief > div > div:first-child svg { stroke: #ffffff !important; }\n#website-brief > div > p { font-weight: 600 !important; font-size: 1.35rem !important; text-shadow: 0 4px 16px rgba(0,0,0,0.4); margin-top: 12px; }\nhtml.dark .psc-step-card, html.dark .psc-tmpl-card { background: linear-gradient(155deg, #24133f, #1b0d33) !important; border-color: rgba(168,85,247,0.3) !important; }\nhtml.dark .psc-step-card h3, html.dark .psc-tmpl-card h3 { color: #fff !important; }\nhtml.dark .psc-step-card > p, html.dark .psc-tmpl-card p { color: #d8b4fe !important; }\nhtml.dark .psc-gs-note { background: rgba(36,19,63,0.85) !important; color: #c4b5fd !important; }\nhtml.dark body > div[style*=\"min-height: 100vh\"] { background-color: #120722 !important; background-image: none !important; }\n";

const TEMPLATE_SVGS = ["<svg viewBox=\"0 0 380 210\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:100%;display:block\"><defs><filter id=\"c-sh\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"150%\"><feDropShadow dx=\"0\" dy=\"10\" stdDeviation=\"10\" flood-color=\"#12042b\" flood-opacity=\"0.38\"/></filter><linearGradient id=\"c-arch\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d9c39a\"/><stop offset=\"1\" stop-color=\"#a87f4f\"/></linearGradient><linearGradient id=\"c-archbg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#efe6d5\"/><stop offset=\"1\" stop-color=\"#dccbb0\"/></linearGradient></defs><g filter=\"url(#c-sh)\"><rect x=\"16\" y=\"24\" width=\"268\" height=\"170\" rx=\"11\" fill=\"#fbf8f2\"/><path d=\"M16 35a11 11 0 0 1 11-11h246a11 11 0 0 1 11 11v11H16z\" fill=\"#ffffff\"/><rect x=\"16\" y=\"45\" width=\"268\" height=\"1\" fill=\"#e8e0d2\"/></g><circle cx=\"29\" cy=\"35\" r=\"3\" fill=\"#d9a5a5\"/><circle cx=\"39\" cy=\"35\" r=\"3\" fill=\"#e7c989\"/><circle cx=\"49\" cy=\"35\" r=\"3\" fill=\"#a7cfa9\"/><rect x=\"78\" y=\"31\" width=\"140\" height=\"8\" rx=\"4\" fill=\"#f1ece2\"/><text x=\"32\" y=\"63\" font-family=\"Georgia, serif\" font-weight=\"bold\" font-size=\"10\" letter-spacing=\"1.5\" fill=\"#2b2340\">MAISON</text><rect x=\"150\" y=\"57\" width=\"16\" height=\"2\" rx=\"1\" fill=\"#8b8398\"/><rect x=\"173\" y=\"57\" width=\"16\" height=\"2\" rx=\"1\" fill=\"#8b8398\"/><rect x=\"196\" y=\"57\" width=\"16\" height=\"2\" rx=\"1\" fill=\"#8b8398\"/><rect x=\"230\" y=\"53\" width=\"38\" height=\"12\" rx=\"6\" fill=\"#2b2340\"/><rect x=\"241\" y=\"58\" width=\"16\" height=\"2\" rx=\"1\" fill=\"#e8d5a7\"/><text x=\"32\" y=\"86\" font-family=\"Georgia, serif\" font-style=\"italic\" font-size=\"8\" letter-spacing=\"1\" fill=\"#a87f4f\">EST. 2012 — STUDIO</text><text x=\"32\" y=\"107\" font-family=\"Georgia, serif\" font-size=\"20\" font-weight=\"bold\" fill=\"#2b2340\">Timeless</text><text x=\"32\" y=\"129\" font-family=\"Georgia, serif\" font-style=\"italic\" font-size=\"20\" fill=\"#2b2340\">elegance.</text><rect x=\"32\" y=\"138\" width=\"28\" height=\"1.5\" fill=\"#c5a059\"/><rect x=\"32\" y=\"146\" width=\"82\" height=\"3\" rx=\"1.5\" fill=\"#d6cfc4\"/><rect x=\"32\" y=\"153\" width=\"64\" height=\"3\" rx=\"1.5\" fill=\"#d6cfc4\"/><rect x=\"32\" y=\"164\" width=\"58\" height=\"17\" rx=\"8.5\" fill=\"#2b2340\"/><rect x=\"43\" y=\"171\" width=\"36\" height=\"3\" rx=\"1.5\" fill=\"#e8d5a7\"/><path d=\"M156 186V116a35 35 0 0 1 70 0v70z\" fill=\"url(#c-archbg)\"/><path d=\"M166 186V118a25 25 0 0 1 50 0v68z\" fill=\"url(#c-arch)\"/><circle cx=\"191\" cy=\"126\" r=\"11\" fill=\"#f7ead2\" opacity=\"0.85\"/><path d=\"M182 186v-32c0-10 6-16 9-18 3 2 9 8 9 18v32\" stroke=\"#5c4033\" stroke-width=\"2\" fill=\"none\" opacity=\"0.65\"/><path d=\"M186 164c-6-2-9-7-8-12 5 0 9 4 8 12zm10-6c6-2 9-7 8-12-5 0 9 4-8 12z\" fill=\"#5c4033\" opacity=\"0.55\"/><rect x=\"238\" y=\"86\" width=\"32\" height=\"3\" rx=\"1.5\" fill=\"#2b2340\"/><rect x=\"238\" y=\"94\" width=\"26\" height=\"3\" rx=\"1.5\" fill=\"#2b2340\"/><rect x=\"238\" y=\"104\" width=\"28\" height=\"2\" rx=\"1\" fill=\"#cfc6b8\"/><rect x=\"238\" y=\"109\" width=\"22\" height=\"2\" rx=\"1\" fill=\"#cfc6b8\"/><rect x=\"238\" y=\"124\" width=\"32\" height=\"3\" rx=\"1.5\" fill=\"#2b2340\"/><rect x=\"238\" y=\"132\" width=\"24\" height=\"3\" rx=\"1.5\" fill=\"#2b2340\"/><rect x=\"238\" y=\"142\" width=\"28\" height=\"2\" rx=\"1\" fill=\"#cfc6b8\"/><rect x=\"238\" y=\"147\" width=\"20\" height=\"2\" rx=\"1\" fill=\"#cfc6b8\"/><rect x=\"16\" y=\"192\" width=\"268\" height=\"1\" fill=\"#e8e0d2\"/><g filter=\"url(#c-sh)\" transform=\"rotate(6 320 130)\"><rect x=\"292\" y=\"52\" width=\"70\" height=\"140\" rx=\"12\" fill=\"#ffffff\"/><rect x=\"296\" y=\"56\" width=\"62\" height=\"132\" rx=\"9\" fill=\"#fbf8f2\"/><rect x=\"317\" y=\"59\" width=\"20\" height=\"4\" rx=\"2\" fill=\"#2b2340\"/><text x=\"302\" y=\"76\" font-family=\"Georgia, serif\" font-weight=\"bold\" font-size=\"6\" fill=\"#2b2340\">MAISON</text><rect x=\"336\" y=\"80\" width=\"16\" height=\"7\" rx=\"3.5\" fill=\"#2b2340\"/><path d=\"M304 128V96a23 23 0 0 1 46 0v32z\" fill=\"url(#c-arch)\"/><text x=\"303\" y=\"142\" font-family=\"Georgia, serif\" font-size=\"9\" font-weight=\"bold\" fill=\"#2b2340\">Heritage</text><rect x=\"304\" y=\"148\" width=\"42\" height=\"2.5\" rx=\"1\" fill=\"#d6cfc4\"/><rect x=\"304\" y=\"153\" width=\"34\" height=\"2.5\" rx=\"1\" fill=\"#d6cfc4\"/><rect x=\"304\" y=\"164\" width=\"46\" height=\"12\" rx=\"6\" fill=\"#2b2340\"/></g></svg>","<svg viewBox=\"0 0 380 210\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:100%;display:block\"><defs><filter id=\"m-sh\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"150%\"><feDropShadow dx=\"0\" dy=\"10\" stdDeviation=\"10\" flood-color=\"#0b1e4b\" flood-opacity=\"0.35\"/></filter><linearGradient id=\"m-orb\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#38bdf8\"/><stop offset=\"1\" stop-color=\"#4f46e5\"/></linearGradient></defs><g filter=\"url(#m-sh)\"><rect x=\"16\" y=\"24\" width=\"268\" height=\"170\" rx=\"12\" fill=\"#ffffff\"/><path d=\"M16 36a12 12 0 0 1 12-12h244a12 12 0 0 1 12 12v10H16z\" fill=\"#f8fafc\"/></g><rect x=\"16\" y=\"45\" width=\"268\" height=\"1\" fill=\"#eef2f7\"/><circle cx=\"29\" cy=\"35\" r=\"3\" fill=\"#f87171\"/><circle cx=\"39\" cy=\"35\" r=\"3\" fill=\"#fbbf24\"/><circle cx=\"49\" cy=\"35\" r=\"3\" fill=\"#34d399\"/><rect x=\"82\" y=\"31\" width=\"120\" height=\"8\" rx=\"4\" fill=\"#e2e8f0\"/><rect x=\"32\" y=\"54\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#4f46e5\"/><text x=\"47\" y=\"63\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"9.5\" fill=\"#0f172a\">nordic.</text><rect x=\"164\" y=\"58\" width=\"16\" height=\"2.5\" rx=\"1\" fill=\"#94a3b8\"/><rect x=\"188\" y=\"58\" width=\"16\" height=\"2.5\" rx=\"1\" fill=\"#94a3b8\"/><rect x=\"212\" y=\"58\" width=\"16\" height=\"2.5\" rx=\"1\" fill=\"#94a3b8\"/><rect x=\"242\" y=\"53\" width=\"28\" height=\"12\" rx=\"6\" fill=\"#0f172a\"/><text x=\"32\" y=\"90\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"22\" letter-spacing=\"-0.8\" fill=\"#0f172a\">Clean lines.</text><text x=\"32\" y=\"114\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"22\" letter-spacing=\"-0.8\" fill=\"#4f46e5\">Bold ideas.</text><rect x=\"32\" y=\"124\" width=\"88\" height=\"3.5\" rx=\"1.75\" fill=\"#cbd5e1\"/><rect x=\"32\" y=\"132\" width=\"70\" height=\"3.5\" rx=\"1.75\" fill=\"#cbd5e1\"/><rect x=\"32\" y=\"146\" width=\"50\" height=\"18\" rx=\"9\" fill=\"#4f46e5\"/><text x=\"42\" y=\"158\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"700\" font-size=\"7\" fill=\"#ffffff\">Explore →</text><rect x=\"88\" y=\"146\" width=\"42\" height=\"18\" rx=\"9\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><rect x=\"158\" y=\"80\" width=\"112\" height=\"88\" rx=\"12\" fill=\"#f1f5f9\"/><circle cx=\"214\" cy=\"124\" r=\"30\" fill=\"url(#m-orb)\"/><rect x=\"178\" y=\"114\" width=\"58\" height=\"54\" rx=\"8\" fill=\"#ffffff\" opacity=\"0.95\"/><rect x=\"186\" y=\"122\" width=\"26\" height=\"4\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"186\" y=\"134\" width=\"38\" height=\"4\" rx=\"2\" fill=\"#38bdf8\"/><rect x=\"186\" y=\"143\" width=\"32\" height=\"4\" rx=\"2\" fill=\"#4f46e5\"/><rect x=\"186\" y=\"152\" width=\"22\" height=\"7\" rx=\"3.5\" fill=\"#0f172a\"/><rect x=\"32\" y=\"176\" width=\"44\" height=\"5\" rx=\"2.5\" fill=\"#0f172a\"/><rect x=\"32\" y=\"185\" width=\"64\" height=\"3\" rx=\"1.5\" fill=\"#cbd5e1\"/><rect x=\"120\" y=\"176\" width=\"44\" height=\"5\" rx=\"2.5\" fill=\"#0f172a\"/><rect x=\"120\" y=\"185\" width=\"64\" height=\"3\" rx=\"1.5\" fill=\"#cbd5e1\"/><g filter=\"url(#m-sh)\" transform=\"rotate(7 322 130)\"><rect x=\"292\" y=\"50\" width=\"72\" height=\"144\" rx=\"13\" fill=\"#0f172a\"/><rect x=\"295\" y=\"53\" width=\"66\" height=\"138\" rx=\"11\" fill=\"#ffffff\"/><rect x=\"318\" y=\"57\" width=\"20\" height=\"4\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"303\" y=\"72\" width=\"14\" height=\"14\" rx=\"4\" fill=\"#4f46e5\"/><text x=\"321\" y=\"82\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"8\" fill=\"#0f172a\">Hello.</text><text x=\"303\" y=\"102\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"13\" fill=\"#0f172a\">Think</text><text x=\"303\" y=\"117\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"13\" fill=\"#4f46e5\">bigger.</text><rect x=\"303\" y=\"126\" width=\"50\" height=\"30\" rx=\"6\" fill=\"url(#m-orb)\"/><rect x=\"303\" y=\"164\" width=\"46\" height=\"14\" rx=\"7\" fill=\"#0f172a\"/></g></svg>","<svg viewBox=\"0 0 380 210\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:100%;display:block\"><defs><filter id=\"b-sh\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"150%\"><feDropShadow dx=\"0\" dy=\"10\" stdDeviation=\"10\" flood-color=\"#3b0026\" flood-opacity=\"0.45\"/></filter><linearGradient id=\"b-hot\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ff2e93\"/><stop offset=\"1\" stop-color=\"#ff7a00\"/></linearGradient><linearGradient id=\"b-cy\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#00f0ff\"/><stop offset=\"1\" stop-color=\"#3b82f6\"/></linearGradient></defs><g transform=\"rotate(-8 190 110)\"><rect x=\"24\" y=\"32\" width=\"262\" height=\"164\" rx=\"14\" fill=\"#d4ff3f\" opacity=\"0.9\"/></g><g filter=\"url(#b-sh)\"><rect x=\"20\" y=\"26\" width=\"268\" height=\"168\" rx=\"12\" fill=\"#171022\"/><path d=\"M20 38a12 12 0 0 1 12-12h244a12 12 0 0 1 12 12v10H20z\" fill=\"#251735\"/></g><circle cx=\"33\" cy=\"36\" r=\"3\" fill=\"#ff2e93\"/><circle cx=\"43\" cy=\"36\" r=\"3\" fill=\"#d4ff3f\"/><circle cx=\"53\" cy=\"36\" r=\"3\" fill=\"#00f0ff\"/><rect x=\"84\" y=\"32\" width=\"110\" height=\"8\" rx=\"4\" fill=\"#3b2654\"/><path d=\"M37 54l3 6 6-3-3 6 6 3-6 3 3 6-6-3-3 6-3-6-6 3 3-6-6-3 6-3-3-6 6 3z\" fill=\"#d4ff3f\" transform=\"translate(0 -2) scale(0.8)\"/><text x=\"48\" y=\"64\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-style=\"italic\" font-size=\"11\" fill=\"#ffffff\">LOUD!</text><rect x=\"234\" y=\"53\" width=\"38\" height=\"13\" rx=\"6.5\" fill=\"url(#b-hot)\"/><text x=\"34\" y=\"104\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-style=\"italic\" font-size=\"30\" letter-spacing=\"-0.5\" fill=\"#ffffff\">MAKE</text><text x=\"34\" y=\"135\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-style=\"italic\" font-size=\"30\" letter-spacing=\"-0.5\" fill=\"#d4ff3f\">NOISE.</text><rect x=\"36\" y=\"146\" width=\"84\" height=\"4\" rx=\"2\" fill=\"#ff2e93\"/><rect x=\"34\" y=\"160\" width=\"62\" height=\"20\" rx=\"10\" fill=\"url(#b-hot)\"/><text x=\"44\" y=\"173\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"8\" fill=\"#ffffff\">LET'S GO</text><rect x=\"142\" y=\"76\" width=\"120\" height=\"98\" rx=\"14\" fill=\"url(#b-cy)\" transform=\"rotate(6 202 125)\"/><rect x=\"136\" y=\"70\" width=\"118\" height=\"98\" rx=\"14\" fill=\"#2b1844\" stroke=\"#ff2e93\" stroke-width=\"2\" transform=\"rotate(-4 195 120)\"/><g transform=\"translate(196 116) rotate(12)\"><path d=\"M0-38L9-25L24-32L23-16L38-12L27 0L38 12L23 16L24 32L9 25L0 38L-9 25L-24 32L-23 16L-38 12L-27 0L-38-12L-23-16L-24-32L-9-25Z\" fill=\"#d4ff3f\"/><text x=\"-22\" y=\"5\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-size=\"11\" fill=\"#171022\">WOW!</text></g><rect x=\"108\" y=\"176\" width=\"26\" height=\"6\" rx=\"3\" fill=\"#ff2e93\"/><rect x=\"140\" y=\"176\" width=\"26\" height=\"6\" rx=\"3\" fill=\"#00f0ff\"/><rect x=\"172\" y=\"176\" width=\"26\" height=\"6\" rx=\"3\" fill=\"#d4ff3f\"/><g filter=\"url(#b-sh)\" transform=\"rotate(-8 326 128)\"><rect x=\"290\" y=\"48\" width=\"74\" height=\"146\" rx=\"14\" fill=\"#000000\"/><rect x=\"294\" y=\"52\" width=\"66\" height=\"138\" rx=\"11\" fill=\"url(#b-hot)\"/><rect x=\"316\" y=\"55\" width=\"22\" height=\"4\" rx=\"2\" fill=\"#000000\"/><text x=\"300\" y=\"86\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-style=\"italic\" font-size=\"17\" fill=\"#171022\">GO</text><text x=\"300\" y=\"106\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-style=\"italic\" font-size=\"17\" fill=\"#ffffff\">VIRAL</text><rect x=\"300\" y=\"118\" width=\"54\" height=\"40\" rx=\"8\" fill=\"#171022\"/><path d=\"M322 128l-8 12h8l-3 10 12-14h-8l5-8z\" fill=\"#d4ff3f\"/><rect x=\"300\" y=\"168\" width=\"54\" height=\"13\" rx=\"6.5\" fill=\"#d4ff3f\"/></g></svg>"];


function applyPscTags() {
  const $ = (s, r = document) => Array.from(r.querySelectorAll(s));

  function ensureEyebrow(hEl, label, center) {
    const wrap = hEl.parentElement;
    if (!wrap || wrap.querySelector(':scope > .psc-eyebrow')) return;
    const eb = document.createElement('div');
    eb.className = 'psc-eyebrow' + (center ? ' psc-center' : '');
    eb.textContent = label;
    wrap.insertBefore(eb, hEl);
  }

  document.body.classList.add('psc-jazz');
  const header = document.querySelector('header');
  if (header) {
    header.classList.add('psc-header');
    $('nav a', header).forEach((a) => {
      if (a.textContent.trim() === 'Contact Us') a.classList.add('psc-nav-cta');
      else a.classList.add('psc-navlink');
    });
    const themeBtn = header.querySelector('button');
    if (themeBtn) themeBtn.classList.add('psc-theme-btn');
  }

  const firstSec = document.querySelector('section');
  if (firstSec && (firstSec.querySelector('h1')?.textContent || '').includes('Big brand energy')) {
    firstSec.classList.add('psc-hero');
    firstSec.querySelector('h1')?.classList.add('psc-hero-title');
    $('a', firstSec).forEach((a) => {
      if (a.textContent.includes('create')) a.classList.add('psc-hero-btn-main');
      else if (a.textContent.includes('work')) a.classList.add('psc-hero-btn-ghost');
    });
  }

  const ebLabels = {
    services: '✦ What We Create', pricing: '✦ Creative Packages',
    'website-pricing': '✦ Web Design', portfolio: '✦ Selected Work'
  };
  ['services', 'pricing', 'website-pricing', 'portfolio', 'contact'].forEach((id) => {
    const sec = document.getElementById(id);
    if (!sec) return;
    sec.classList.add('psc-section', 'psc-sec-' + id);
    const h2 = sec.querySelector('h2');
    if (h2) {
      h2.classList.add('psc-h2');
      if (ebLabels[id]) ensureEyebrow(h2, ebLabels[id], false);
      if (id !== 'contact') h2.parentElement?.classList.add('psc-sec-head');
    }
  });

  const portSec = document.getElementById('portfolio');
  if (portSec) {
    const headWrap = portSec.querySelector('.psc-sec-head');
    if (headWrap && !headWrap.querySelector(':scope > .psc-port-titlecol')) {
      const col = document.createElement('div');
      col.className = 'psc-port-titlecol';
      col.style.textAlign = 'left';
      Array.from(headWrap.children).forEach((ch) => {
        if (ch.tagName === 'DIV' || ch.tagName === 'H2' || ch.tagName === 'P') col.appendChild(ch);
      });
      headWrap.prepend(col);
      headWrap.style.textAlign = 'left';
    }
  }

  const svcH3s = $('#services h3');
  if (svcH3s[0]) {
    const grid = svcH3s[0].parentElement?.parentElement;
    if (grid) Array.from(grid.children).forEach((card) => {
      card.classList.add('psc-card', 'psc-svc-card');
      card.querySelector('div')?.classList.add('psc-svc-icon');
    });
  }

  const prH3s = $('#pricing h3');
  if (prH3s[0]) {
    const grid = prH3s[0].parentElement?.parentElement;
    if (grid) Array.from(grid.children).forEach((c, i) => {
      c.classList.add('psc-card', 'psc-price-card');
      if (i === 1) {
        c.classList.add('psc-price-featured');
        if (!c.querySelector('.psc-feat-badge')) {
          const b = document.createElement('div'); b.className = 'psc-feat-badge';
          b.textContent = '✦ Studio Favourite'; c.prepend(b);
        }
      }
      c.querySelectorAll('a').forEach((a) => a.classList.add('psc-btn', i === 1 ? 'psc-btn-cyan' : 'psc-btn-purple'));
    });
  }

  const webSec = document.getElementById('website-pricing');
  if (webSec) {
    const card = $('div', webSec).find((d) => getComputedStyle(d).borderWidth === '2px' && getComputedStyle(d).borderRadius.startsWith('24px'));
    if (card) {
      card.classList.add('psc-web-card');
      card.querySelectorAll('a').forEach((a, i) => {
        a.classList.add('psc-btn');
        a.classList.add(i === 0 ? 'psc-btn-cyan' : 'psc-btn-glass-light');
      });
    }
  }

  const portH3 = $('#portfolio h3')[0];
  if (portH3) {
    const grid = portH3.parentElement?.parentElement?.parentElement;
    if (grid) Array.from(grid.children).forEach((c) => {
      if (!c.querySelector('h3')) return;
      c.classList.add('psc-card', 'psc-port-card');
      c.querySelector('img')?.parentElement?.classList.add('psc-port-media');
      const cat = c.querySelector('h3')?.parentElement?.querySelector('p');
      if (cat) cat.classList.add('psc-port-cat');
    });
  }

  const standOut = $('section').find((s) => s.textContent.includes('We Help Small Businesses Stand Out'));
  if (standOut) {
    standOut.classList.add('psc-standout');
    standOut.querySelector('h2')?.classList.add('psc-h2');
    $('div', standOut).forEach((d) => {
      const norm = (d.getAttribute('style') || '').replace(/\s+/g, '');
      if (d.children.length === 2 && d.querySelectorAll('p').length === 2 && norm.includes('text-align:center')) d.classList.add('psc-stat-card');
      if (norm.includes('aspect-ratio:4/3')) d.classList.add('psc-standout-img');
    });
  }

  const contact = document.getElementById('contact');
  if (contact) {
    const card = $('div', contact).find((d) => getComputedStyle(d).borderRadius === '32px');
    if (card) {
      card.classList.add('psc-contact-card');
      card.querySelectorAll('input, textarea').forEach((i) => { if (i.type !== 'hidden') i.classList.add('psc-input'); });
      card.querySelectorAll('button').forEach((b) => b.classList.add('psc-submit-btn'));
    }
  }

  // Get Started page
  const gsHero = $('section').find((s) => (s.querySelector('h1')?.textContent || '').includes('Start Your Website Journey'));
  if (gsHero) {
    gsHero.classList.add('psc-gs-hero');
    const h1 = gsHero.querySelector('h1');
    if (h1) ensureEyebrow(h1, '✦ Let’s Build Something Great', true);
  }
  const howH2 = $('h2').find((h) => h.textContent.trim() === 'How It Works');
  if (howH2) {
    howH2.classList.add('psc-h2');
    howH2.closest('section')?.classList.add('psc-gs-how');
    const grid = howH2.nextElementSibling;
    if (grid) {
      Array.from(grid.children).forEach((card) => {
        card.classList.add('psc-step-card');
        card.querySelector(':scope > div > div')?.classList.add('psc-step-num');
      });
      const nextEl = grid.nextElementSibling;
      if (nextEl && nextEl.tagName === 'P') nextEl.classList.add('psc-gs-note');
    }
  }
  const tmplH2 = $('h2').find((h) => h.textContent.includes('Choose Your Website Template'));
  if (tmplH2) {
    tmplH2.classList.add('psc-h2');
    tmplH2.closest('section')?.classList.add('psc-gs-templates');
    ensureEyebrow(tmplH2, '✦ Pick Your Style', true);
    const grid = tmplH2.nextElementSibling;
    if (grid) {
      Array.from(grid.children).forEach((card) => {
        const btn = card.querySelector('button');
        if (!btn) return;
        const isSel = btn.textContent.trim() === 'Selected' || parseFloat(getComputedStyle(card).borderTopWidth) >= 2.5;
        card.classList.toggle('psc-tmpl-selected', isSel);
        card.classList.add('psc-tmpl-card');
        btn.classList.add('psc-tmpl-btn');
        const banner = card.children[0];
        if (banner) {
          banner.classList.add('psc-tmpl-banner');
          if (!banner.querySelector('.psc-selected-pill')) {
            const pill = document.createElement('div');
            pill.className = 'psc-selected-pill';
            pill.textContent = '✓ Selected';
            banner.appendChild(pill);
          }
        }
      });
    }
  }
  const depH2 = $('h2').find((h) => h.textContent.includes('Ready to Get Started?'));
  if (depH2) {
    depH2.classList.add('psc-h2');
    depH2.closest('section')?.classList.add('psc-gs-deposit-sec');
    const card = depH2.parentElement;
    card?.classList.add('psc-gs-deposit-card');
    card?.querySelectorAll('a').forEach((a) => a.classList.add('psc-stripe-btn'));
  }
  document.querySelector('footer')?.classList.add('psc-footer');

  // Template preview graphics
  document.querySelectorAll('.psc-tmpl-banner').forEach((b, i) => {
    if (!b.querySelector('.psc-tmpl-art')) {
      const wrap = document.createElement('div');
      wrap.className = 'psc-tmpl-art';
      wrap.innerHTML = TEMPLATE_SVGS[i] || TEMPLATE_SVGS[0];
      b.prepend(wrap);
    }
  });
}

// @ts-nocheck
'use client';

import { useEffect } from 'react';

/**
 * Purple Spark Creative — "Jazz Theme" visual upgrade
 * Covers the homepage, Get Started page (including template graphics), and shared chrome.
 */
export default function JazzTheme() {
  useEffect(() => {
    let fontLink = document.querySelector('link[data-psc-font]');
    if (!fontLink) {
      fontLink = document.createElement('link');
      fontLink.rel = 'stylesheet';
      fontLink.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&display=swap';
      fontLink.setAttribute('data-psc-font', '1');
      document.head.appendChild(fontLink);
    }

    let style = document.getElementById('psc-jazz-style');
    if (!style) {
      style = document.createElement('style');
      style.id = 'psc-jazz-style';
      document.head.appendChild(style);
    }
    style.textContent = CSS;

    applyPscTags();

    let timer;
    const observer = new MutationObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(applyPscTags, 60);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      document.getElementById('psc-jazz-style')?.remove();
      document.querySelectorAll('.psc-eyebrow, .psc-feat-badge, .psc-selected-pill, .psc-port-titlecol, .psc-tmpl-art').forEach((e) => e.remove());
      document.querySelectorAll('[class*="psc-"]').forEach((el) => {
        el.className = el.className.toString().split(/\s+/).filter((c) => c && !c.startsWith('psc-')).join(' ');
      });
      document.body.classList.remove('psc-jazz');
    };
  }, []);

  return null;
}

const CSS = "\nbody.psc-jazz {\n  font-family: 'Inter', sans-serif;\n  background-color: #fbf9ff !important;\n  background-image: radial-gradient(900px 500px at 8% 12%, rgba(168,85,247,0.10), transparent 60%), radial-gradient(800px 500px at 92% 30%, rgba(0,212,255,0.09), transparent 60%), radial-gradient(900px 600px at 50% 88%, rgba(217,70,239,0.09), transparent 60%) !important;\n  background-attachment: fixed !important;\n}\n.psc-jazz h1, .psc-jazz h2, .psc-jazz h3, .psc-web-card p, .psc-gs-hero h1, .psc-gs-deposit-card h2 { font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important; }\n.psc-jazz ::selection { background: #7c3aed; color: #fff; }\n.psc-header { background: rgba(255,255,255,0.78) !important; backdrop-filter: blur(20px) saturate(160%) !important; -webkit-backdrop-filter: blur(20px) saturate(160%) !important; border-bottom: 1px solid rgba(124,58,237,0.10) !important; box-shadow: 0 8px 32px -12px rgba(76,29,149,0.12) !important; }\n.psc-navlink { padding: 8px 14px !important; border-radius: 999px !important; font-weight: 500 !important; transition: all .25s ease !important; }\n.psc-navlink:hover { background: rgba(124,58,237,0.09) !important; color: #6d28d9 !important; }\n.psc-theme-btn { background: linear-gradient(135deg, rgba(124,58,237,0.12), rgba(0,212,255,0.12)) !important; border: 1px solid rgba(124,58,237,0.2) !important; border-radius: 999px !important; transition: transform .3s ease, box-shadow .3s ease !important; }\n.psc-theme-btn:hover { transform: rotate(20deg) scale(1.08); box-shadow: 0 0 20px rgba(124,58,237,0.25); }\n.psc-nav-cta { background: linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #d946ef 100%) !important; color: #fff !important; border-radius: 999px !important; padding: 10px 22px !important; font-weight: 600 !important; box-shadow: 0 8px 24px -6px rgba(147,51,234,0.55), inset 0 1px 0 rgba(255,255,255,0.3) !important; transition: transform .25s ease, box-shadow .25s ease !important; }\n.psc-nav-cta:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -6px rgba(168,85,247,0.65) !important; }\n.psc-navlink[href=\"/get-started\"] { background: rgba(124,58,237,0.10) !important; color: #6d28d9 !important; font-weight: 600 !important; }\n.psc-hero { overflow: hidden !important; position: relative; background: radial-gradient(ellipse 60% 55% at 15% 20%, rgba(217,70,239,0.38) 0%, transparent 65%), radial-gradient(ellipse 55% 65% at 88% 80%, rgba(0,212,255,0.28) 0%, transparent 65%), linear-gradient(135deg, #2a0a4e 0%, #4c1287 42%, #6d28d9 78%, #7c3aed 100%) !important; box-shadow: inset 0 -80px 100px -60px rgba(12,2,28,0.6); }\n.psc-hero::before { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px); background-size: 56px 56px; mask-image: radial-gradient(ellipse at 50% 50%, black 30%, transparent 80%); pointer-events: none; }\n.psc-hero-btn-main { background: linear-gradient(135deg, #00e5ff 0%, #00d4ff 45%, #38bdf8 100%) !important; color: #0b1026 !important; box-shadow: 0 12px 36px -6px rgba(0,212,255,0.65), inset 0 2px 0 rgba(255,255,255,0.5) !important; transition: transform .25s ease, box-shadow .25s ease !important; }\n.psc-hero-btn-main:hover { transform: translateY(-3px) scale(1.02) !important; box-shadow: 0 20px 48px -6px rgba(0,229,255,0.8) !important; }\n.psc-hero-btn-ghost { background: rgba(255,255,255,0.10) !important; backdrop-filter: blur(12px) !important; border: 1px solid rgba(255,255,255,0.32) !important; box-shadow: inset 0 1px 0 rgba(255,255,255,0.2) !important; transition: all .25s ease !important; }\n.psc-hero-btn-ghost:hover { background: rgba(255,255,255,0.2) !important; transform: translateY(-2px) !important; }\n.psc-eyebrow { display: inline-flex; align-items: center; gap: 6px; padding: 6px 16px; border-radius: 999px; font-size: 0.78rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: #7c3aed; background: linear-gradient(135deg, rgba(124,58,237,0.10), rgba(0,212,255,0.12)); border: 1px solid rgba(124,58,237,0.2); box-shadow: 0 4px 14px -4px rgba(124,58,237,0.18); margin-bottom: 18px; }\n.psc-eyebrow.psc-center { display: flex; width: fit-content; margin-left: auto; margin-right: auto; }\n.psc-h2 { background: linear-gradient(120deg, #1e1b4b 10%, #6d28d9 50%, #c026d3 85%) !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent !important; color: transparent !important; letter-spacing: -0.025em !important; line-height: 1.2 !important; }\n.psc-sec-services { background: linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(243,232,255,0.45) 100%) !important; }\n.psc-sec-pricing { background: radial-gradient(ellipse 70% 60% at 50% 40%, rgba(168,85,247,0.09), transparent 75%) !important; }\n.psc-sec-website-pricing { background: linear-gradient(180deg, rgba(237,233,254,0.45) 0%, rgba(224,242,254,0.35) 100%) !important; }\n.psc-sec-portfolio { background: linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(250,232,255,0.45) 100%) !important; }\n.psc-sec-portfolio .psc-sec-head { text-align: left !important; }\n.psc-sec-contact { background: radial-gradient(ellipse 65% 60% at 50% 50%, rgba(124,58,237,0.10), transparent 75%) !important; }\n.psc-card { transition: transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s ease, border-color .35s ease !important; }\n.psc-svc-card { position: relative !important; background: linear-gradient(155deg, #ffffff 0%, #faf7ff 60%, #f3eeff 100%) !important; border: 1px solid rgba(124,58,237,0.16) !important; border-radius: 24px !important; padding: 32px 26px !important; box-shadow: 0 2px 6px rgba(76,29,149,0.04), 0 18px 38px -16px rgba(109,40,217,0.18) !important; overflow: hidden !important; }\n.psc-svc-card::before { content: ''; position: absolute; top: -50px; right: -50px; width: 140px; height: 140px; border-radius: 50%; background: radial-gradient(circle, rgba(0,212,255,0.16), rgba(168,85,247,0.12) 45%, transparent 70%); transition: transform .45s ease; pointer-events: none; }\n.psc-svc-card::after { content: ''; position: absolute; left: 26px; right: 26px; top: 0; height: 3px; border-radius: 0 0 4px 4px; background: linear-gradient(90deg, #7c3aed, #d946ef, #00d4ff); transform: scaleX(0.25); transform-origin: left; opacity: 0.55; transition: transform .35s ease, opacity .35s ease; }\n.psc-svc-card:hover { transform: translateY(-8px) !important; border-color: rgba(124,58,237,0.38) !important; box-shadow: 0 28px 56px -18px rgba(109,40,217,0.32) !important; }\n.psc-svc-card:hover::after { transform: scaleX(1); opacity: 1; }\n.psc-svc-card:hover::before { transform: scale(1.5); }\n.psc-svc-icon { width: 62px !important; height: 62px !important; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 55%, #06b6d4 130%) !important; border-radius: 18px !important; box-shadow: 0 12px 24px -8px rgba(124,58,237,0.55), inset 0 2px 2px rgba(255,255,255,0.35) !important; transform: rotate(-4deg); transition: transform .35s ease !important; position: relative; z-index: 1; }\n.psc-svc-icon svg { stroke: #ffffff !important; color: #ffffff !important; }\n.psc-svc-card:hover .psc-svc-icon { transform: rotate(4deg) scale(1.08); }\n.psc-svc-card h3 { color: #1e1b4b !important; position: relative; z-index: 1; }\n.psc-svc-card p { color: #5b5670 !important; line-height: 1.65 !important; position: relative; z-index: 1; }\n.psc-price-card { position: relative !important; background: linear-gradient(165deg, #ffffff 0%, #faf8ff 100%) !important; border: 1px solid rgba(124,58,237,0.2) !important; border-radius: 26px !important; padding: 36px 32px !important; box-shadow: 0 20px 50px -20px rgba(109,40,217,0.22) !important; }\n.psc-price-card:hover { transform: translateY(-8px) !important; box-shadow: 0 32px 64px -22px rgba(109,40,217,0.34) !important; }\n.psc-price-card h3 { color: #1e1b4b !important; }\n.psc-price-card > p:nth-of-type(1) { background: linear-gradient(120deg, #7c3aed, #c026d3) !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent !important; }\n.psc-price-card li { color: #4b4663 !important; }\n.psc-price-card li svg { color: #9333ea !important; }\n.psc-price-featured { background: radial-gradient(circle at 90% 5%, rgba(0,212,255,0.28), transparent 40%), radial-gradient(circle at 5% 95%, rgba(217,70,239,0.32), transparent 45%), linear-gradient(155deg, #2b0a54 0%, #4c1d95 55%, #6d28d9 100%) !important; border: 1px solid rgba(216,180,254,0.4) !important; box-shadow: 0 30px 70px -20px rgba(76,29,149,0.6), 0 0 0 4px rgba(124,58,237,0.10), inset 0 1px 0 rgba(255,255,255,0.25) !important; transform: translateY(-10px); }\n.psc-price-featured:hover { transform: translateY(-16px) !important; }\n.psc-price-featured h3, .psc-price-featured > p:nth-of-type(1) { -webkit-text-fill-color: #ffffff !important; color: #fff !important; }\n.psc-price-featured p, .psc-price-featured li { color: rgba(255,255,255,0.88) !important; }\n.psc-price-featured li svg { color: #00e5ff !important; }\n.psc-feat-badge { align-self: flex-start; padding: 6px 14px; border-radius: 999px; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; color: #0b1026; background: linear-gradient(90deg, #00f0ff, #a5f3fc); box-shadow: 0 6px 20px rgba(0,212,255,0.45); margin-bottom: 18px; }\n.psc-btn { display: inline-flex !important; align-items: center; justify-content: center; border-radius: 14px !important; font-weight: 700 !important; transition: transform .25s ease, box-shadow .25s ease !important; }\n.psc-btn-purple { background: linear-gradient(135deg, #7c3aed 0%, #9333ea 50%, #d946ef 100%) !important; color: #ffffff !important; box-shadow: 0 12px 28px -8px rgba(147,51,234,0.55) !important; }\n.psc-btn-cyan { background: linear-gradient(135deg, #00e5ff 0%, #22d3ee 50%, #38bdf8 100%) !important; color: #0b1026 !important; box-shadow: 0 12px 30px -6px rgba(0,212,255,0.55) !important; }\n.psc-btn:hover { transform: translateY(-3px) !important; filter: brightness(1.06); }\n.psc-web-card { position: relative !important; background: radial-gradient(circle at 15% 0%, rgba(217,70,239,0.28), transparent 45%), radial-gradient(circle at 90% 100%, rgba(0,212,255,0.24), transparent 50%), linear-gradient(155deg, #1c0836 0%, #2e1065 55%, #4c1d95 100%) !important; border: 1px solid rgba(192,132,252,0.45) !important; border-radius: 32px !important; box-shadow: 0 40px 90px -25px rgba(46,16,101,0.65), 0 0 60px -20px rgba(0,212,255,0.35), inset 0 1px 0 rgba(255,255,255,0.2) !important; }\n.psc-web-card h3 { color: #fff !important; }\n.psc-web-card p { color: rgba(255,255,255,0.78) !important; }\n.psc-web-card p:nth-of-type(2) { background: linear-gradient(90deg, #ffffff 0%, #67e8f9 50%, #e879f9 100%) !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent !important; }\n.psc-web-card li { color: rgba(255,255,255,0.92) !important; }\n.psc-web-card li svg { color: #00e5ff !important; }\n.psc-btn-glass-light { background: rgba(255,255,255,0.14) !important; border: 1px solid rgba(255,255,255,0.35) !important; color: #ffffff !important; backdrop-filter: blur(8px) !important; }\n.psc-port-card { background: #ffffff !important; border: 1px solid rgba(124,58,237,0.14) !important; border-radius: 24px !important; box-shadow: 0 16px 36px -16px rgba(76,29,149,0.2) !important; overflow: hidden !important; }\n.psc-port-card:hover { transform: translateY(-8px) !important; box-shadow: 0 30px 60px -20px rgba(109,40,217,0.38) !important; }\n.psc-port-media img { transition: transform .6s ease !important; }\n.psc-port-card:hover .psc-port-media img { transform: scale(1.06); }\n.psc-port-cat { display: inline-block; padding: 4px 12px !important; border-radius: 999px !important; background: linear-gradient(135deg, rgba(124,58,237,0.12), rgba(0,212,255,0.12)) !important; color: #7c3aed !important; font-weight: 700 !important; font-size: 0.75rem !important; margin-bottom: 10px !important; }\n.psc-port-card h3 { color: #1e1b4b !important; }\n#portfolio a[href=\"/projects\"] { background: linear-gradient(135deg, #7c3aed, #c026d3) !important; color: #ffffff !important; border-radius: 999px !important; padding: 12px 26px !important; font-weight: 600 !important; box-shadow: 0 12px 28px -8px rgba(147,51,234,0.5) !important; }\n.psc-standout { position: relative !important; overflow: hidden !important; background: radial-gradient(circle at 85% 20%, rgba(0,212,255,0.35), transparent 45%), radial-gradient(circle at 10% 90%, rgba(217,70,239,0.4), transparent 50%), linear-gradient(135deg, #3b0764 0%, #6d28d9 50%, #9333ea 100%) !important; }\n.psc-standout h2 { -webkit-text-fill-color: #ffffff !important; color: #fff !important; }\n.psc-standout h2 span { background: linear-gradient(90deg, #00f0ff, #67e8f9) !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent !important; }\n.psc-stat-card { background: rgba(255,255,255,0.12) !important; backdrop-filter: blur(14px) !important; border: 1px solid rgba(255,255,255,0.25) !important; border-radius: 20px !important; padding: 18px 26px !important; box-shadow: 0 12px 30px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.25) !important; }\n.psc-standout-img { border-radius: 28px !important; border: 1px solid rgba(255,255,255,0.35) !important; box-shadow: 0 30px 70px -20px rgba(0,0,0,0.5), 0 0 0 6px rgba(255,255,255,0.08), 0 0 50px rgba(0,212,255,0.3) !important; transform: rotate(2deg); }\n.psc-contact-card { background: linear-gradient(150deg, #ffffff 0%, #fbf8ff 100%) !important; border: 1px solid rgba(124,58,237,0.2) !important; border-radius: 32px !important; box-shadow: 0 35px 80px -30px rgba(109,40,217,0.35), 0 0 0 6px rgba(124,58,237,0.04) !important; }\n.psc-input { background: #f8f6ff !important; border: 1.5px solid rgba(124,58,237,0.18) !important; border-radius: 14px !important; transition: border-color .25s ease, box-shadow .25s ease !important; }\n.psc-input:focus { outline: none !important; background: #ffffff !important; border-color: #9333ea !important; box-shadow: 0 0 0 4px rgba(147,51,234,0.14) !important; }\n.psc-submit-btn { background: linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #d946ef 100%) !important; color: #fff !important; border-radius: 14px !important; font-weight: 700 !important; box-shadow: 0 14px 32px -8px rgba(147,51,234,0.55) !important; }\n.psc-submit-btn:hover { transform: translateY(-2px) !important; }\n.psc-footer { background: radial-gradient(circle at 20% 0%, rgba(124,58,237,0.25), transparent 50%), linear-gradient(180deg, #17082b 0%, #0e041c 100%) !important; border-top: 1px solid rgba(168,85,247,0.25) !important; }\n.psc-footer a { transition: color .2s ease !important; }\n.psc-footer a:hover { color: #00e5ff !important; }\nbody > div[style*=\"min-height:100vh\"], body > div[style*=\"min-height: 100vh\"] { background-image: radial-gradient(1100px 600px at 10% 5%, rgba(168,85,247,0.13), transparent 60%), radial-gradient(900px 700px at 92% 35%, rgba(0,212,255,0.10), transparent 60%), radial-gradient(1000px 800px at 40% 85%, rgba(217,70,239,0.11), transparent 60%), linear-gradient(180deg, #fdfbff 0%, #f6f1ff 50%, #fdfbff 100%) !important; background-color: #faf8ff !important; }\nhtml.dark body.psc-jazz { background-color: #120722 !important; }\nhtml.dark .psc-h2 { background: linear-gradient(120deg, #f5f3ff, #c4b5fd, #67e8f9) !important; -webkit-background-clip: text !important; background-clip: text !important; }\nhtml.dark .psc-svc-card, html.dark .psc-price-card, html.dark .psc-port-card { background: linear-gradient(155deg, #24133f, #1b0d33) !important; border-color: rgba(168,85,247,0.3) !important; }\nhtml.dark .psc-svc-card h3, html.dark .psc-price-card h3, html.dark .psc-port-card h3 { color: #ffffff !important; }\nhtml.dark .psc-svc-card p, html.dark .psc-price-card li { color: #d8b4fe !important; }\nhtml.dark .psc-contact-card { background: #1e0f38 !important; }\nhtml.dark .psc-input { background: #140826 !important; color: #fff !important; }\nhtml.dark .psc-header { background: rgba(20,8,38,0.82) !important; }\n\n\n.psc-gs-hero { overflow: hidden !important; position: relative; background: radial-gradient(ellipse 55% 60% at 12% 20%, rgba(217,70,239,0.42) 0%, transparent 65%), radial-gradient(ellipse 55% 65% at 90% 85%, rgba(0,212,255,0.32) 0%, transparent 65%), linear-gradient(135deg, #2a0a4e 0%, #4c1287 45%, #6d28d9 100%) !important; padding: 110px 0 96px !important; }\n.psc-gs-hero > div:first-child { display: none !important; }\n.psc-gs-hero h1 { color: #ffffff !important; letter-spacing: -0.03em !important; font-weight: 800 !important; text-shadow: 0 10px 40px rgba(0,0,0,0.3) !important; }\n.psc-gs-hero h1 + p { color: rgba(255,255,255,0.88) !important; }\n.psc-gs-hero .psc-eyebrow { background: rgba(255,255,255,0.14) !important; border-color: rgba(255,255,255,0.28) !important; color: #a5f3fc !important; backdrop-filter: blur(10px) !important; }\n.psc-gs-how { background: transparent !important; }\n.psc-step-card { position: relative !important; background: linear-gradient(155deg, #ffffff 0%, #faf7ff 65%, #f4eeff 100%) !important; border: 1px solid rgba(124,58,237,0.16) !important; border-radius: 24px !important; padding: 30px 26px !important; box-shadow: 0 2px 6px rgba(76,29,149,0.04), 0 20px 40px -18px rgba(109,40,217,0.2) !important; overflow: hidden !important; transition: transform .35s ease, box-shadow .35s ease !important; }\n.psc-step-card::after { content: ''; position: absolute; left: 26px; right: 26px; top: 0; height: 3px; background: linear-gradient(90deg, #7c3aed, #d946ef, #00d4ff); opacity: 0.6; }\n.psc-step-card:hover { transform: translateY(-6px) !important; box-shadow: 0 28px 56px -20px rgba(109,40,217,0.34) !important; }\n.psc-step-num { width: 46px !important; height: 46px !important; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 55%, #06b6d4 130%) !important; border-radius: 14px !important; box-shadow: 0 10px 22px -6px rgba(124,58,237,0.55) !important; color: #ffffff !important; font-size: 1.2rem !important; flex-shrink: 0; }\n.psc-step-card h3 { color: #1e1b4b !important; font-weight: 700 !important; }\n.psc-step-card > p { color: #5b5670 !important; line-height: 1.65 !important; }\n.psc-gs-note { display: block !important; width: fit-content; margin: 28px auto 0 !important; background: rgba(255,255,255,0.85) !important; border: 1px solid rgba(124,58,237,0.2) !important; border-radius: 999px !important; padding: 12px 26px !important; color: #5b21b6 !important; font-weight: 500 !important; box-shadow: 0 10px 26px -10px rgba(124,58,237,0.25) !important; }\n.psc-gs-templates { background: linear-gradient(180deg, rgba(237,233,254,0.45), rgba(224,242,254,0.3)) !important; }\n.psc-tmpl-card { position: relative !important; background: #ffffff !important; border: 1px solid rgba(124,58,237,0.18) !important; border-radius: 26px !important; box-shadow: 0 20px 45px -20px rgba(76,29,149,0.24) !important; transition: transform .35s ease, box-shadow .35s ease, border-color .35s ease !important; }\n.psc-tmpl-card:hover { transform: translateY(-8px) !important; border-color: rgba(124,58,237,0.4) !important; box-shadow: 0 32px 64px -22px rgba(109,40,217,0.38) !important; }\n.psc-tmpl-banner { position: relative !important; height: 215px !important; overflow: hidden; }\n.psc-tmpl-card:nth-child(1) .psc-tmpl-banner { background: radial-gradient(circle at 80% 20%, rgba(197,160,89,0.35), transparent 55%), linear-gradient(135deg, #2e1065 0%, #5b21b6 55%, #7c3aed 100%) !important; }\n.psc-tmpl-card:nth-child(2) .psc-tmpl-banner { background: radial-gradient(circle at 85% 25%, rgba(56,189,248,0.4), transparent 55%), linear-gradient(135deg, #1e3a8a 0%, #4f46e5 55%, #0ea5e9 100%) !important; }\n.psc-tmpl-card:nth-child(3) .psc-tmpl-banner { background: radial-gradient(circle at 15% 85%, rgba(212,255,63,0.3), transparent 55%), linear-gradient(135deg, #701a75 0%, #c026d3 50%, #f43f5e 100%) !important; }\n.psc-tmpl-card h3 { color: #1e1b4b !important; font-weight: 700 !important; }\n.psc-tmpl-card p { color: #5b5670 !important; }\n.psc-tmpl-btn { background: rgba(124,58,237,0.07) !important; border: 1.5px solid rgba(124,58,237,0.35) !important; color: #7c3aed !important; border-radius: 14px !important; padding: 13px 24px !important; font-weight: 700 !important; transition: all .25s ease !important; }\n.psc-tmpl-card:not(.psc-tmpl-selected) .psc-tmpl-btn:hover { background: linear-gradient(135deg, #7c3aed, #c026d3) !important; color: #ffffff !important; border-color: transparent !important; }\n.psc-tmpl-selected { border: 2px solid #a855f7 !important; box-shadow: 0 30px 70px -22px rgba(124,58,237,0.5), 0 0 0 4px rgba(168,85,247,0.14) !important; }\n.psc-tmpl-selected .psc-tmpl-btn { background: linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #d946ef 100%) !important; border: none !important; color: #ffffff !important; box-shadow: 0 12px 28px -8px rgba(168,85,247,0.6) !important; }\n.psc-selected-pill { display: none; position: absolute; top: 12px !important; right: 12px !important; z-index: 5 !important; background: linear-gradient(90deg, #00f0ff, #a5f3fc); color: #0b1026; font-size: 0.75rem; font-weight: 800; padding: 5px 12px; border-radius: 999px; box-shadow: 0 6px 18px rgba(0,0,0,0.25); letter-spacing: 0.03em; }\n.psc-tmpl-selected .psc-selected-pill { display: inline-flex !important; }\n.psc-tmpl-art { position: absolute; inset: 0; z-index: 1; transition: transform .5s cubic-bezier(.2,.8,.2,1); }\n.psc-tmpl-card:hover .psc-tmpl-art { transform: scale(1.04) translateY(-2px); }\n.psc-gs-deposit-sec { background: radial-gradient(ellipse 60% 50% at 50% 35%, rgba(124,58,237,0.12), transparent 75%) !important; }\n.psc-gs-deposit-card { position: relative !important; background: radial-gradient(circle at 12% 0%, rgba(217,70,239,0.3), transparent 45%), radial-gradient(circle at 92% 100%, rgba(0,212,255,0.26), transparent 50%), linear-gradient(155deg, #1c0836 0%, #2e1065 55%, #4c1d95 100%) !important; border: 1px solid rgba(192,132,252,0.45) !important; border-radius: 30px !important; box-shadow: 0 40px 90px -25px rgba(46,16,101,0.6), 0 0 60px -22px rgba(0,212,255,0.35), inset 0 1px 0 rgba(255,255,255,0.2) !important; }\n.psc-gs-deposit-card h2 { color: #ffffff !important; -webkit-text-fill-color: #ffffff !important; }\n.psc-gs-deposit-card p { color: rgba(255,255,255,0.82) !important; }\n.psc-gs-deposit-card p strong { background: linear-gradient(90deg, #67e8f9, #f0abfc) !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent !important; }\n.psc-stripe-btn { background: linear-gradient(135deg, #00e5ff 0%, #22d3ee 50%, #38bdf8 100%) !important; color: #0b1026 !important; border-radius: 14px !important; font-weight: 800 !important; padding: 18px 36px !important; box-shadow: 0 16px 38px -8px rgba(0,212,255,0.65), inset 0 2px 0 rgba(255,255,255,0.6) !important; transition: transform .25s ease !important; }\n.psc-stripe-btn:hover { transform: translateY(-3px) scale(1.02) !important; }\n#website-brief { border-radius: 24px !important; border: 1px solid rgba(124,58,237,0.25) !important; box-shadow: 0 25px 60px -25px rgba(46,16,101,0.4) !important; }\n#website-brief > div { background: radial-gradient(circle at 50% 40%, rgba(76,29,149,0.45), rgba(26,10,46,0.65)) !important; backdrop-filter: blur(6px) !important; border-radius: 24px !important; }\n#website-brief > div > div:first-child { width: 76px !important; height: 76px !important; background: linear-gradient(135deg, #7c3aed, #c026d3) !important; box-shadow: 0 16px 36px rgba(0,0,0,0.35), 0 0 0 8px rgba(255,255,255,0.12) !important; }\n#website-brief > div > div:first-child svg { stroke: #ffffff !important; }\n#website-brief > div > p { font-weight: 600 !important; font-size: 1.35rem !important; text-shadow: 0 4px 16px rgba(0,0,0,0.4); margin-top: 12px; }\nhtml.dark .psc-step-card, html.dark .psc-tmpl-card { background: linear-gradient(155deg, #24133f, #1b0d33) !important; border-color: rgba(168,85,247,0.3) !important; }\nhtml.dark .psc-step-card h3, html.dark .psc-tmpl-card h3 { color: #fff !important; }\nhtml.dark .psc-step-card > p, html.dark .psc-tmpl-card p { color: #d8b4fe !important; }\nhtml.dark .psc-gs-note { background: rgba(36,19,63,0.85) !important; color: #c4b5fd !important; }\nhtml.dark body > div[style*=\"min-height:100vh\"], html.dark body > div[style*=\"min-height: 100vh\"] { background-color: #120722 !important; background-image: none !important; }\n";

const TEMPLATE_SVGS = ["<svg viewBox=\"0 0 380 210\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:100%;display:block\"><defs><filter id=\"c-sh\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"150%\"><feDropShadow dx=\"0\" dy=\"10\" stdDeviation=\"10\" flood-color=\"#12042b\" flood-opacity=\"0.38\"/></filter><linearGradient id=\"c-arch\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d9c39a\"/><stop offset=\"1\" stop-color=\"#a87f4f\"/></linearGradient><linearGradient id=\"c-archbg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#efe6d5\"/><stop offset=\"1\" stop-color=\"#dccbb0\"/></linearGradient></defs><g filter=\"url(#c-sh)\"><rect x=\"16\" y=\"24\" width=\"268\" height=\"170\" rx=\"11\" fill=\"#fbf8f2\"/><path d=\"M16 35a11 11 0 0 1 11-11h246a11 11 0 0 1 11 11v11H16z\" fill=\"#ffffff\"/><rect x=\"16\" y=\"45\" width=\"268\" height=\"1\" fill=\"#e8e0d2\"/></g><circle cx=\"29\" cy=\"35\" r=\"3\" fill=\"#d9a5a5\"/><circle cx=\"39\" cy=\"35\" r=\"3\" fill=\"#e7c989\"/><circle cx=\"49\" cy=\"35\" r=\"3\" fill=\"#a7cfa9\"/><rect x=\"78\" y=\"31\" width=\"140\" height=\"8\" rx=\"4\" fill=\"#f1ece2\"/><text x=\"32\" y=\"63\" font-family=\"Georgia, serif\" font-weight=\"bold\" font-size=\"10\" letter-spacing=\"1.5\" fill=\"#2b2340\">MAISON</text><rect x=\"150\" y=\"57\" width=\"16\" height=\"2\" rx=\"1\" fill=\"#8b8398\"/><rect x=\"173\" y=\"57\" width=\"16\" height=\"2\" rx=\"1\" fill=\"#8b8398\"/><rect x=\"196\" y=\"57\" width=\"16\" height=\"2\" rx=\"1\" fill=\"#8b8398\"/><rect x=\"230\" y=\"53\" width=\"38\" height=\"12\" rx=\"6\" fill=\"#2b2340\"/><rect x=\"241\" y=\"58\" width=\"16\" height=\"2\" rx=\"1\" fill=\"#e8d5a7\"/><text x=\"32\" y=\"86\" font-family=\"Georgia, serif\" font-style=\"italic\" font-size=\"8\" letter-spacing=\"1\" fill=\"#a87f4f\">EST. 2012 — STUDIO</text><text x=\"32\" y=\"107\" font-family=\"Georgia, serif\" font-size=\"20\" font-weight=\"bold\" fill=\"#2b2340\">Timeless</text><text x=\"32\" y=\"129\" font-family=\"Georgia, serif\" font-style=\"italic\" font-size=\"20\" fill=\"#2b2340\">elegance.</text><rect x=\"32\" y=\"138\" width=\"28\" height=\"1.5\" fill=\"#c5a059\"/><rect x=\"32\" y=\"146\" width=\"82\" height=\"3\" rx=\"1.5\" fill=\"#d6cfc4\"/><rect x=\"32\" y=\"153\" width=\"64\" height=\"3\" rx=\"1.5\" fill=\"#d6cfc4\"/><rect x=\"32\" y=\"164\" width=\"58\" height=\"17\" rx=\"8.5\" fill=\"#2b2340\"/><rect x=\"43\" y=\"171\" width=\"36\" height=\"3\" rx=\"1.5\" fill=\"#e8d5a7\"/><path d=\"M156 186V116a35 35 0 0 1 70 0v70z\" fill=\"url(#c-archbg)\"/><path d=\"M166 186V118a25 25 0 0 1 50 0v68z\" fill=\"url(#c-arch)\"/><circle cx=\"191\" cy=\"126\" r=\"11\" fill=\"#f7ead2\" opacity=\"0.85\"/><path d=\"M182 186v-32c0-10 6-16 9-18 3 2 9 8 9 18v32\" stroke=\"#5c4033\" stroke-width=\"2\" fill=\"none\" opacity=\"0.65\"/><path d=\"M186 164c-6-2-9-7-8-12 5 0 9 4 8 12zm10-6c6-2 9-7 8-12-5 0 9 4-8 12z\" fill=\"#5c4033\" opacity=\"0.55\"/><rect x=\"238\" y=\"86\" width=\"32\" height=\"3\" rx=\"1.5\" fill=\"#2b2340\"/><rect x=\"238\" y=\"94\" width=\"26\" height=\"3\" rx=\"1.5\" fill=\"#2b2340\"/><rect x=\"238\" y=\"104\" width=\"28\" height=\"2\" rx=\"1\" fill=\"#cfc6b8\"/><rect x=\"238\" y=\"109\" width=\"22\" height=\"2\" rx=\"1\" fill=\"#cfc6b8\"/><rect x=\"238\" y=\"124\" width=\"32\" height=\"3\" rx=\"1.5\" fill=\"#2b2340\"/><rect x=\"238\" y=\"132\" width=\"24\" height=\"3\" rx=\"1.5\" fill=\"#2b2340\"/><rect x=\"238\" y=\"142\" width=\"28\" height=\"2\" rx=\"1\" fill=\"#cfc6b8\"/><rect x=\"238\" y=\"147\" width=\"20\" height=\"2\" rx=\"1\" fill=\"#cfc6b8\"/><rect x=\"16\" y=\"192\" width=\"268\" height=\"1\" fill=\"#e8e0d2\"/><g filter=\"url(#c-sh)\" transform=\"rotate(6 320 130)\"><rect x=\"292\" y=\"52\" width=\"70\" height=\"140\" rx=\"12\" fill=\"#ffffff\"/><rect x=\"296\" y=\"56\" width=\"62\" height=\"132\" rx=\"9\" fill=\"#fbf8f2\"/><rect x=\"317\" y=\"59\" width=\"20\" height=\"4\" rx=\"2\" fill=\"#2b2340\"/><text x=\"302\" y=\"76\" font-family=\"Georgia, serif\" font-weight=\"bold\" font-size=\"6\" fill=\"#2b2340\">MAISON</text><rect x=\"336\" y=\"80\" width=\"16\" height=\"7\" rx=\"3.5\" fill=\"#2b2340\"/><path d=\"M304 128V96a23 23 0 0 1 46 0v32z\" fill=\"url(#c-arch)\"/><text x=\"303\" y=\"142\" font-family=\"Georgia, serif\" font-size=\"9\" font-weight=\"bold\" fill=\"#2b2340\">Heritage</text><rect x=\"304\" y=\"148\" width=\"42\" height=\"2.5\" rx=\"1\" fill=\"#d6cfc4\"/><rect x=\"304\" y=\"153\" width=\"34\" height=\"2.5\" rx=\"1\" fill=\"#d6cfc4\"/><rect x=\"304\" y=\"164\" width=\"46\" height=\"12\" rx=\"6\" fill=\"#2b2340\"/></g></svg>","<svg viewBox=\"0 0 380 210\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:100%;display:block\"><defs><filter id=\"m-sh\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"150%\"><feDropShadow dx=\"0\" dy=\"10\" stdDeviation=\"10\" flood-color=\"#0b1e4b\" flood-opacity=\"0.35\"/></filter><linearGradient id=\"m-orb\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#38bdf8\"/><stop offset=\"1\" stop-color=\"#4f46e5\"/></linearGradient></defs><g filter=\"url(#m-sh)\"><rect x=\"16\" y=\"24\" width=\"268\" height=\"170\" rx=\"12\" fill=\"#ffffff\"/><path d=\"M16 36a12 12 0 0 1 12-12h244a12 12 0 0 1 12 12v10H16z\" fill=\"#f8fafc\"/></g><rect x=\"16\" y=\"45\" width=\"268\" height=\"1\" fill=\"#eef2f7\"/><circle cx=\"29\" cy=\"35\" r=\"3\" fill=\"#f87171\"/><circle cx=\"39\" cy=\"35\" r=\"3\" fill=\"#fbbf24\"/><circle cx=\"49\" cy=\"35\" r=\"3\" fill=\"#34d399\"/><rect x=\"82\" y=\"31\" width=\"120\" height=\"8\" rx=\"4\" fill=\"#e2e8f0\"/><rect x=\"32\" y=\"54\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#4f46e5\"/><text x=\"47\" y=\"63\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"9.5\" fill=\"#0f172a\">nordic.</text><rect x=\"164\" y=\"58\" width=\"16\" height=\"2.5\" rx=\"1\" fill=\"#94a3b8\"/><rect x=\"188\" y=\"58\" width=\"16\" height=\"2.5\" rx=\"1\" fill=\"#94a3b8\"/><rect x=\"212\" y=\"58\" width=\"16\" height=\"2.5\" rx=\"1\" fill=\"#94a3b8\"/><rect x=\"242\" y=\"53\" width=\"28\" height=\"12\" rx=\"6\" fill=\"#0f172a\"/><text x=\"32\" y=\"90\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"22\" letter-spacing=\"-0.8\" fill=\"#0f172a\">Clean lines.</text><text x=\"32\" y=\"114\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"22\" letter-spacing=\"-0.8\" fill=\"#4f46e5\">Bold ideas.</text><rect x=\"32\" y=\"124\" width=\"88\" height=\"3.5\" rx=\"1.75\" fill=\"#cbd5e1\"/><rect x=\"32\" y=\"132\" width=\"70\" height=\"3.5\" rx=\"1.75\" fill=\"#cbd5e1\"/><rect x=\"32\" y=\"146\" width=\"50\" height=\"18\" rx=\"9\" fill=\"#4f46e5\"/><text x=\"42\" y=\"158\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"700\" font-size=\"7\" fill=\"#ffffff\">Explore →</text><rect x=\"88\" y=\"146\" width=\"42\" height=\"18\" rx=\"9\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><rect x=\"158\" y=\"80\" width=\"112\" height=\"88\" rx=\"12\" fill=\"#f1f5f9\"/><circle cx=\"214\" cy=\"124\" r=\"30\" fill=\"url(#m-orb)\"/><rect x=\"178\" y=\"114\" width=\"58\" height=\"54\" rx=\"8\" fill=\"#ffffff\" opacity=\"0.95\"/><rect x=\"186\" y=\"122\" width=\"26\" height=\"4\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"186\" y=\"134\" width=\"38\" height=\"4\" rx=\"2\" fill=\"#38bdf8\"/><rect x=\"186\" y=\"143\" width=\"32\" height=\"4\" rx=\"2\" fill=\"#4f46e5\"/><rect x=\"186\" y=\"152\" width=\"22\" height=\"7\" rx=\"3.5\" fill=\"#0f172a\"/><rect x=\"32\" y=\"176\" width=\"44\" height=\"5\" rx=\"2.5\" fill=\"#0f172a\"/><rect x=\"32\" y=\"185\" width=\"64\" height=\"3\" rx=\"1.5\" fill=\"#cbd5e1\"/><rect x=\"120\" y=\"176\" width=\"44\" height=\"5\" rx=\"2.5\" fill=\"#0f172a\"/><rect x=\"120\" y=\"185\" width=\"64\" height=\"3\" rx=\"1.5\" fill=\"#cbd5e1\"/><g filter=\"url(#m-sh)\" transform=\"rotate(7 322 130)\"><rect x=\"292\" y=\"50\" width=\"72\" height=\"144\" rx=\"13\" fill=\"#0f172a\"/><rect x=\"295\" y=\"53\" width=\"66\" height=\"138\" rx=\"11\" fill=\"#ffffff\"/><rect x=\"318\" y=\"57\" width=\"20\" height=\"4\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"303\" y=\"72\" width=\"14\" height=\"14\" rx=\"4\" fill=\"#4f46e5\"/><text x=\"321\" y=\"82\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"8\" fill=\"#0f172a\">Hello.</text><text x=\"303\" y=\"102\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"13\" fill=\"#0f172a\">Think</text><text x=\"303\" y=\"117\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"13\" fill=\"#4f46e5\">bigger.</text><rect x=\"303\" y=\"126\" width=\"50\" height=\"30\" rx=\"6\" fill=\"url(#m-orb)\"/><rect x=\"303\" y=\"164\" width=\"46\" height=\"14\" rx=\"7\" fill=\"#0f172a\"/></g></svg>","<svg viewBox=\"0 0 380 210\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:100%;display:block\"><defs><filter id=\"b-sh\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"150%\"><feDropShadow dx=\"0\" dy=\"10\" stdDeviation=\"10\" flood-color=\"#3b0026\" flood-opacity=\"0.45\"/></filter><linearGradient id=\"b-hot\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ff2e93\"/><stop offset=\"1\" stop-color=\"#ff7a00\"/></linearGradient><linearGradient id=\"b-cy\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#00f0ff\"/><stop offset=\"1\" stop-color=\"#3b82f6\"/></linearGradient></defs><g transform=\"rotate(-8 190 110)\"><rect x=\"24\" y=\"32\" width=\"262\" height=\"164\" rx=\"14\" fill=\"#d4ff3f\" opacity=\"0.9\"/></g><g filter=\"url(#b-sh)\"><rect x=\"20\" y=\"26\" width=\"268\" height=\"168\" rx=\"12\" fill=\"#171022\"/><path d=\"M20 38a12 12 0 0 1 12-12h244a12 12 0 0 1 12 12v10H20z\" fill=\"#251735\"/></g><circle cx=\"33\" cy=\"36\" r=\"3\" fill=\"#ff2e93\"/><circle cx=\"43\" cy=\"36\" r=\"3\" fill=\"#d4ff3f\"/><circle cx=\"53\" cy=\"36\" r=\"3\" fill=\"#00f0ff\"/><rect x=\"84\" y=\"32\" width=\"110\" height=\"8\" rx=\"4\" fill=\"#3b2654\"/><path d=\"M37 54l3 6 6-3-3 6 6 3-6 3 3 6-6-3-3 6-3-6-6 3 3-6-6-3 6-3-3-6 6 3z\" fill=\"#d4ff3f\" transform=\"translate(0 -2) scale(0.8)\"/><text x=\"48\" y=\"64\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-style=\"italic\" font-size=\"11\" fill=\"#ffffff\">LOUD!</text><rect x=\"234\" y=\"53\" width=\"38\" height=\"13\" rx=\"6.5\" fill=\"url(#b-hot)\"/><text x=\"34\" y=\"104\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-style=\"italic\" font-size=\"30\" letter-spacing=\"-0.5\" fill=\"#ffffff\">MAKE</text><text x=\"34\" y=\"135\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-style=\"italic\" font-size=\"30\" letter-spacing=\"-0.5\" fill=\"#d4ff3f\">NOISE.</text><rect x=\"36\" y=\"146\" width=\"84\" height=\"4\" rx=\"2\" fill=\"#ff2e93\"/><rect x=\"34\" y=\"160\" width=\"62\" height=\"20\" rx=\"10\" fill=\"url(#b-hot)\"/><text x=\"44\" y=\"173\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"8\" fill=\"#ffffff\">LET'S GO</text><rect x=\"142\" y=\"76\" width=\"120\" height=\"98\" rx=\"14\" fill=\"url(#b-cy)\" transform=\"rotate(6 202 125)\"/><rect x=\"136\" y=\"70\" width=\"118\" height=\"98\" rx=\"14\" fill=\"#2b1844\" stroke=\"#ff2e93\" stroke-width=\"2\" transform=\"rotate(-4 195 120)\"/><g transform=\"translate(196 116) rotate(12)\"><path d=\"M0-38L9-25L24-32L23-16L38-12L27 0L38 12L23 16L24 32L9 25L0 38L-9 25L-24 32L-23 16L-38 12L-27 0L-38-12L-23-16L-24-32L-9-25Z\" fill=\"#d4ff3f\"/><text x=\"-22\" y=\"5\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-size=\"11\" fill=\"#171022\">WOW!</text></g><rect x=\"108\" y=\"176\" width=\"26\" height=\"6\" rx=\"3\" fill=\"#ff2e93\"/><rect x=\"140\" y=\"176\" width=\"26\" height=\"6\" rx=\"3\" fill=\"#00f0ff\"/><rect x=\"172\" y=\"176\" width=\"26\" height=\"6\" rx=\"3\" fill=\"#d4ff3f\"/><g filter=\"url(#b-sh)\" transform=\"rotate(-8 326 128)\"><rect x=\"290\" y=\"48\" width=\"74\" height=\"146\" rx=\"14\" fill=\"#000000\"/><rect x=\"294\" y=\"52\" width=\"66\" height=\"138\" rx=\"11\" fill=\"url(#b-hot)\"/><rect x=\"316\" y=\"55\" width=\"22\" height=\"4\" rx=\"2\" fill=\"#000000\"/><text x=\"300\" y=\"86\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-style=\"italic\" font-size=\"17\" fill=\"#171022\">GO</text><text x=\"300\" y=\"106\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-style=\"italic\" font-size=\"17\" fill=\"#ffffff\">VIRAL</text><rect x=\"300\" y=\"118\" width=\"54\" height=\"40\" rx=\"8\" fill=\"#171022\"/><path d=\"M322 128l-8 12h8l-3 10 12-14h-8l5-8z\" fill=\"#d4ff3f\"/><rect x=\"300\" y=\"168\" width=\"54\" height=\"13\" rx=\"6.5\" fill=\"#d4ff3f\"/></g></svg>"];


function applyPscTags() {
  const $ = (s, r = document) => Array.from(r.querySelectorAll(s));

  function ensureEyebrow(hEl, label, center) {
    const wrap = hEl.parentElement;
    if (!wrap || wrap.querySelector(':scope > .psc-eyebrow')) return;
    const eb = document.createElement('div');
    eb.className = 'psc-eyebrow' + (center ? ' psc-center' : '');
    eb.textContent = label;
    wrap.insertBefore(eb, hEl);
  }

  document.body.classList.add('psc-jazz');
  const header = document.querySelector('header');
  if (header) {
    header.classList.add('psc-header');
    $('nav a', header).forEach((a) => {
      if (a.textContent.trim() === 'Contact Us') a.classList.add('psc-nav-cta');
      else a.classList.add('psc-navlink');
    });
    const themeBtn = header.querySelector('button');
    if (themeBtn) themeBtn.classList.add('psc-theme-btn');
  }

  const firstSec = document.querySelector('section');
  if (firstSec && (firstSec.querySelector('h1')?.textContent || '').includes('Big brand energy')) {
    firstSec.classList.add('psc-hero');
    firstSec.querySelector('h1')?.classList.add('psc-hero-title');
    $('a', firstSec).forEach((a) => {
      if (a.textContent.includes('create')) a.classList.add('psc-hero-btn-main');
      else if (a.textContent.includes('work')) a.classList.add('psc-hero-btn-ghost');
    });
  }

  const ebLabels = {
    services: '✦ What We Create', pricing: '✦ Creative Packages',
    'website-pricing': '✦ Web Design', portfolio: '✦ Selected Work'
  };
  ['services', 'pricing', 'website-pricing', 'portfolio', 'contact'].forEach((id) => {
    const sec = document.getElementById(id);
    if (!sec) return;
    sec.classList.add('psc-section', 'psc-sec-' + id);
    const h2 = sec.querySelector('h2');
    if (h2) {
      h2.classList.add('psc-h2');
      if (ebLabels[id]) ensureEyebrow(h2, ebLabels[id], false);
      if (id !== 'contact') h2.parentElement?.classList.add('psc-sec-head');
    }
  });

  const portSec = document.getElementById('portfolio');
  if (portSec) {
    const headWrap = portSec.querySelector('.psc-sec-head');
    if (headWrap && !headWrap.querySelector(':scope > .psc-port-titlecol')) {
      const col = document.createElement('div');
      col.className = 'psc-port-titlecol';
      col.style.textAlign = 'left';
      Array.from(headWrap.children).forEach((ch) => {
        if (ch.tagName === 'DIV' || ch.tagName === 'H2' || ch.tagName === 'P') col.appendChild(ch);
      });
      headWrap.prepend(col);
      headWrap.style.textAlign = 'left';
    }
  }

  const svcH3s = $('#services h3');
  if (svcH3s[0]) {
    const grid = svcH3s[0].parentElement?.parentElement;
    if (grid) Array.from(grid.children).forEach((card) => {
      card.classList.add('psc-card', 'psc-svc-card');
      card.querySelector('div')?.classList.add('psc-svc-icon');
    });
  }

  const prH3s = $('#pricing h3');
  if (prH3s[0]) {
    const grid = prH3s[0].parentElement?.parentElement;
    if (grid) Array.from(grid.children).forEach((c, i) => {
      c.classList.add('psc-card', 'psc-price-card');
      if (i === 1) {
        c.classList.add('psc-price-featured');
        if (!c.querySelector('.psc-feat-badge')) {
          const b = document.createElement('div'); b.className = 'psc-feat-badge';
          b.textContent = '✦ Studio Favourite'; c.prepend(b);
        }
      }
      c.querySelectorAll('a').forEach((a) => a.classList.add('psc-btn', i === 1 ? 'psc-btn-cyan' : 'psc-btn-purple'));
    });
  }

  const webSec = document.getElementById('website-pricing');
  if (webSec) {
    const card = $('div', webSec).find((d) => getComputedStyle(d).borderWidth === '2px' && getComputedStyle(d).borderRadius.startsWith('24px'));
    if (card) {
      card.classList.add('psc-web-card');
      card.querySelectorAll('a').forEach((a, i) => {
        a.classList.add('psc-btn');
        a.classList.add(i === 0 ? 'psc-btn-cyan' : 'psc-btn-glass-light');
      });
    }
  }

  const portH3 = $('#portfolio h3')[0];
  if (portH3) {
    const grid = portH3.parentElement?.parentElement?.parentElement;
    if (grid) Array.from(grid.children).forEach((c) => {
      if (!c.querySelector('h3')) return;
      c.classList.add('psc-card', 'psc-port-card');
      c.querySelector('img')?.parentElement?.classList.add('psc-port-media');
      const cat = c.querySelector('h3')?.parentElement?.querySelector('p');
      if (cat) cat.classList.add('psc-port-cat');
    });
  }

  const standOut = $('section').find((s) => s.textContent.includes('We Help Small Businesses Stand Out'));
  if (standOut) {
    standOut.classList.add('psc-standout');
    standOut.querySelector('h2')?.classList.add('psc-h2');
    $('div', standOut).forEach((d) => {
      const norm = (d.getAttribute('style') || '').replace(/\s+/g, '');
      if (d.children.length === 2 && d.querySelectorAll('p').length === 2 && norm.includes('text-align:center')) d.classList.add('psc-stat-card');
      if (norm.includes('aspect-ratio:4/3')) d.classList.add('psc-standout-img');
    });
  }

  const contact = document.getElementById('contact');
  if (contact) {
    const card = $('div', contact).find((d) => getComputedStyle(d).borderRadius === '32px');
    if (card) {
      card.classList.add('psc-contact-card');
      card.querySelectorAll('input, textarea').forEach((i) => { if (i.type !== 'hidden') i.classList.add('psc-input'); });
      card.querySelectorAll('button').forEach((b) => b.classList.add('psc-submit-btn'));
    }
  }

  // Get Started page
  const gsHero = $('section').find((s) => (s.querySelector('h1')?.textContent || '').includes('Start Your Website Journey'));
  if (gsHero) {
    gsHero.classList.add('psc-gs-hero');
    const h1 = gsHero.querySelector('h1');
    if (h1) ensureEyebrow(h1, '✦ Let’s Build Something Great', true);
  }
  const howH2 = $('h2').find((h) => h.textContent.trim() === 'How It Works');
  if (howH2) {
    howH2.classList.add('psc-h2');
    howH2.closest('section')?.classList.add('psc-gs-how');
    const grid = howH2.nextElementSibling;
    if (grid) {
      Array.from(grid.children).forEach((card) => {
        card.classList.add('psc-step-card');
        card.querySelector(':scope > div > div')?.classList.add('psc-step-num');
      });
      const nextEl = grid.nextElementSibling;
      if (nextEl && nextEl.tagName === 'P') nextEl.classList.add('psc-gs-note');
    }
  }
  const tmplH2 = $('h2').find((h) => h.textContent.includes('Choose Your Website Template'));
  if (tmplH2) {
    tmplH2.classList.add('psc-h2');
    tmplH2.closest('section')?.classList.add('psc-gs-templates');
    ensureEyebrow(tmplH2, '✦ Pick Your Style', true);
    const grid = tmplH2.nextElementSibling;
    if (grid) {
      Array.from(grid.children).forEach((card) => {
        const btn = card.querySelector('button');
        if (!btn) return;
        const isSel = btn.textContent.trim() === 'Selected' || parseFloat(getComputedStyle(card).borderTopWidth) >= 2.5;
        card.classList.toggle('psc-tmpl-selected', isSel);
        card.classList.add('psc-tmpl-card');
        btn.classList.add('psc-tmpl-btn');
        const banner = card.children[0];
        if (banner) {
          banner.classList.add('psc-tmpl-banner');
          if (!banner.querySelector('.psc-selected-pill')) {
            const pill = document.createElement('div');
            pill.className = 'psc-selected-pill';
            pill.textContent = '✓ Selected';
            banner.appendChild(pill);
          }
        }
      });
    }
  }
  const depH2 = $('h2').find((h) => h.textContent.includes('Ready to Get Started?'));
  if (depH2) {
    depH2.classList.add('psc-h2');
    depH2.closest('section')?.classList.add('psc-gs-deposit-sec');
    const card = depH2.parentElement;
    card?.classList.add('psc-gs-deposit-card');
    card?.querySelectorAll('a').forEach((a) => a.classList.add('psc-stripe-btn'));
  }
  document.querySelector('footer')?.classList.add('psc-footer');

  // Template preview graphics
  document.querySelectorAll('.psc-tmpl-banner').forEach((b, i) => {
    if (!b.querySelector('.psc-tmpl-art')) {
      const wrap = document.createElement('div');
      wrap.className = 'psc-tmpl-art';
      wrap.innerHTML = TEMPLATE_SVGS[i] || TEMPLATE_SVGS[0];
      b.prepend(wrap);
    }
  });
}

// @ts-nocheck
'use client';

import { useEffect } from 'react';

/**
 * Purple Spark Creative — "Jazz Theme" visual upgrade
 * Covers the homepage, Get Started page (including template graphics), and shared chrome.
 */
export default function JazzTheme() {
  useEffect(() => {
    let fontLink = document.querySelector('link[data-psc-font]');
    if (!fontLink) {
      fontLink = document.createElement('link');
      fontLink.rel = 'stylesheet';
      fontLink.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&display=swap';
      fontLink.setAttribute('data-psc-font', '1');
      document.head.appendChild(fontLink);
    }

    let style = document.getElementById('psc-jazz-style');
    if (!style) {
      style = document.createElement('style');
      style.id = 'psc-jazz-style';
      document.head.appendChild(style);
    }
    style.textContent = CSS;

    applyPscTags();

    let timer;
    const observer = new MutationObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(applyPscTags, 60);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      document.getElementById('psc-jazz-style')?.remove();
      document.querySelectorAll('.psc-eyebrow, .psc-feat-badge, .psc-selected-pill, .psc-port-titlecol, .psc-tmpl-art').forEach((e) => e.remove());
      document.querySelectorAll('[class*="psc-"]').forEach((el) => {
        el.className = el.className.toString().split(/\s+/).filter((c) => c && !c.startsWith('psc-')).join(' ');
      });
      document.body.classList.remove('psc-jazz');
    };
  }, []);

  return null;
}

const CSS = "\nbody.psc-jazz {\n  font-family: 'Inter', sans-serif;\n  background-color: #fbf9ff !important;\n  background-image: radial-gradient(900px 500px at 8% 12%, rgba(168,85,247,0.10), transparent 60%), radial-gradient(800px 500px at 92% 30%, rgba(0,212,255,0.09), transparent 60%), radial-gradient(900px 600px at 50% 88%, rgba(217,70,239,0.09), transparent 60%) !important;\n  background-attachment: fixed !important;\n}\n.psc-jazz h1, .psc-jazz h2, .psc-jazz h3, .psc-web-card p, .psc-gs-hero h1, .psc-gs-deposit-card h2 { font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important; }\n.psc-jazz ::selection { background: #7c3aed; color: #fff; }\n.psc-header { background: rgba(255,255,255,0.78) !important; backdrop-filter: blur(20px) saturate(160%) !important; -webkit-backdrop-filter: blur(20px) saturate(160%) !important; border-bottom: 1px solid rgba(124,58,237,0.10) !important; box-shadow: 0 8px 32px -12px rgba(76,29,149,0.12) !important; }\n.psc-navlink { padding: 8px 14px !important; border-radius: 999px !important; font-weight: 500 !important; transition: all .25s ease !important; }\n.psc-navlink:hover { background: rgba(124,58,237,0.09) !important; color: #6d28d9 !important; }\n.psc-theme-btn { background: linear-gradient(135deg, rgba(124,58,237,0.12), rgba(0,212,255,0.12)) !important; border: 1px solid rgba(124,58,237,0.2) !important; border-radius: 999px !important; transition: transform .3s ease, box-shadow .3s ease !important; }\n.psc-theme-btn:hover { transform: rotate(20deg) scale(1.08); box-shadow: 0 0 20px rgba(124,58,237,0.25); }\n.psc-nav-cta { background: linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #d946ef 100%) !important; color: #fff !important; border-radius: 999px !important; padding: 10px 22px !important; font-weight: 600 !important; box-shadow: 0 8px 24px -6px rgba(147,51,234,0.55), inset 0 1px 0 rgba(255,255,255,0.3) !important; transition: transform .25s ease, box-shadow .25s ease !important; }\n.psc-nav-cta:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -6px rgba(168,85,247,0.65) !important; }\n.psc-navlink[href=\"/get-started\"] { background: rgba(124,58,237,0.10) !important; color: #6d28d9 !important; font-weight: 600 !important; }\n.psc-hero { overflow: hidden !important; position: relative; background: radial-gradient(ellipse 60% 55% at 15% 20%, rgba(217,70,239,0.38) 0%, transparent 65%), radial-gradient(ellipse 55% 65% at 88% 80%, rgba(0,212,255,0.28) 0%, transparent 65%), linear-gradient(135deg, #2a0a4e 0%, #4c1287 42%, #6d28d9 78%, #7c3aed 100%) !important; box-shadow: inset 0 -80px 100px -60px rgba(12,2,28,0.6); }\n.psc-hero::before { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px); background-size: 56px 56px; mask-image: radial-gradient(ellipse at 50% 50%, black 30%, transparent 80%); pointer-events: none; }\n.psc-hero-btn-main { background: linear-gradient(135deg, #00e5ff 0%, #00d4ff 45%, #38bdf8 100%) !important; color: #0b1026 !important; box-shadow: 0 12px 36px -6px rgba(0,212,255,0.65), inset 0 2px 0 rgba(255,255,255,0.5) !important; transition: transform .25s ease, box-shadow .25s ease !important; }\n.psc-hero-btn-main:hover { transform: translateY(-3px) scale(1.02) !important; box-shadow: 0 20px 48px -6px rgba(0,229,255,0.8) !important; }\n.psc-hero-btn-ghost { background: rgba(255,255,255,0.10) !important; backdrop-filter: blur(12px) !important; border: 1px solid rgba(255,255,255,0.32) !important; box-shadow: inset 0 1px 0 rgba(255,255,255,0.2) !important; transition: all .25s ease !important; }\n.psc-hero-btn-ghost:hover { background: rgba(255,255,255,0.2) !important; transform: translateY(-2px) !important; }\n.psc-eyebrow { display: inline-flex; align-items: center; gap: 6px; padding: 6px 16px; border-radius: 999px; font-size: 0.78rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: #7c3aed; background: linear-gradient(135deg, rgba(124,58,237,0.10), rgba(0,212,255,0.12)); border: 1px solid rgba(124,58,237,0.2); box-shadow: 0 4px 14px -4px rgba(124,58,237,0.18); margin-bottom: 18px; }\n.psc-eyebrow.psc-center { display: flex; width: fit-content; margin-left: auto; margin-right: auto; }\n.psc-h2 { background: linear-gradient(120deg, #1e1b4b 10%, #6d28d9 50%, #c026d3 85%) !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent !important; color: transparent !important; letter-spacing: -0.025em !important; line-height: 1.2 !important; }\n.psc-sec-services { background: linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(243,232,255,0.45) 100%) !important; }\n.psc-sec-pricing { background: radial-gradient(ellipse 70% 60% at 50% 40%, rgba(168,85,247,0.09), transparent 75%) !important; }\n.psc-sec-website-pricing { background: linear-gradient(180deg, rgba(237,233,254,0.45) 0%, rgba(224,242,254,0.35) 100%) !important; }\n.psc-sec-portfolio { background: linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(250,232,255,0.45) 100%) !important; }\n.psc-sec-portfolio .psc-sec-head { text-align: left !important; }\n.psc-sec-contact { background: radial-gradient(ellipse 65% 60% at 50% 50%, rgba(124,58,237,0.10), transparent 75%) !important; }\n.psc-card { transition: transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s ease, border-color .35s ease !important; }\n.psc-svc-card { position: relative !important; background: linear-gradient(155deg, #ffffff 0%, #faf7ff 60%, #f3eeff 100%) !important; border: 1px solid rgba(124,58,237,0.16) !important; border-radius: 24px !important; padding: 32px 26px !important; box-shadow: 0 2px 6px rgba(76,29,149,0.04), 0 18px 38px -16px rgba(109,40,217,0.18) !important; overflow: hidden !important; }\n.psc-svc-card::before { content: ''; position: absolute; top: -50px; right: -50px; width: 140px; height: 140px; border-radius: 50%; background: radial-gradient(circle, rgba(0,212,255,0.16), rgba(168,85,247,0.12) 45%, transparent 70%); transition: transform .45s ease; pointer-events: none; }\n.psc-svc-card::after { content: ''; position: absolute; left: 26px; right: 26px; top: 0; height: 3px; border-radius: 0 0 4px 4px; background: linear-gradient(90deg, #7c3aed, #d946ef, #00d4ff); transform: scaleX(0.25); transform-origin: left; opacity: 0.55; transition: transform .35s ease, opacity .35s ease; }\n.psc-svc-card:hover { transform: translateY(-8px) !important; border-color: rgba(124,58,237,0.38) !important; box-shadow: 0 28px 56px -18px rgba(109,40,217,0.32) !important; }\n.psc-svc-card:hover::after { transform: scaleX(1); opacity: 1; }\n.psc-svc-card:hover::before { transform: scale(1.5); }\n.psc-svc-icon { width: 62px !important; height: 62px !important; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 55%, #06b6d4 130%) !important; border-radius: 18px !important; box-shadow: 0 12px 24px -8px rgba(124,58,237,0.55), inset 0 2px 2px rgba(255,255,255,0.35) !important; transform: rotate(-4deg); transition: transform .35s ease !important; position: relative; z-index: 1; }\n.psc-svc-icon svg { stroke: #ffffff !important; color: #ffffff !important; }\n.psc-svc-card:hover .psc-svc-icon { transform: rotate(4deg) scale(1.08); }\n.psc-svc-card h3 { color: #1e1b4b !important; position: relative; z-index: 1; }\n.psc-svc-card p { color: #5b5670 !important; line-height: 1.65 !important; position: relative; z-index: 1; }\n.psc-price-card { position: relative !important; background: linear-gradient(165deg, #ffffff 0%, #faf8ff 100%) !important; border: 1px solid rgba(124,58,237,0.2) !important; border-radius: 26px !important; padding: 36px 32px !important; box-shadow: 0 20px 50px -20px rgba(109,40,217,0.22) !important; }\n.psc-price-card:hover { transform: translateY(-8px) !important; box-shadow: 0 32px 64px -22px rgba(109,40,217,0.34) !important; }\n.psc-price-card h3 { color: #1e1b4b !important; }\n.psc-price-card > p:nth-of-type(1) { background: linear-gradient(120deg, #7c3aed, #c026d3) !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent !important; }\n.psc-price-card li { color: #4b4663 !important; }\n.psc-price-card li svg { color: #9333ea !important; }\n.psc-price-featured { background: radial-gradient(circle at 90% 5%, rgba(0,212,255,0.28), transparent 40%), radial-gradient(circle at 5% 95%, rgba(217,70,239,0.32), transparent 45%), linear-gradient(155deg, #2b0a54 0%, #4c1d95 55%, #6d28d9 100%) !important; border: 1px solid rgba(216,180,254,0.4) !important; box-shadow: 0 30px 70px -20px rgba(76,29,149,0.6), 0 0 0 4px rgba(124,58,237,0.10), inset 0 1px 0 rgba(255,255,255,0.25) !important; transform: translateY(-10px); }\n.psc-price-featured:hover { transform: translateY(-16px) !important; }\n.psc-price-featured h3, .psc-price-featured > p:nth-of-type(1) { -webkit-text-fill-color: #ffffff !important; color: #fff !important; }\n.psc-price-featured p, .psc-price-featured li { color: rgba(255,255,255,0.88) !important; }\n.psc-price-featured li svg { color: #00e5ff !important; }\n.psc-feat-badge { align-self: flex-start; padding: 6px 14px; border-radius: 999px; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; color: #0b1026; background: linear-gradient(90deg, #00f0ff, #a5f3fc); box-shadow: 0 6px 20px rgba(0,212,255,0.45); margin-bottom: 18px; }\n.psc-btn { display: inline-flex !important; align-items: center; justify-content: center; border-radius: 14px !important; font-weight: 700 !important; transition: transform .25s ease, box-shadow .25s ease !important; }\n.psc-btn-purple { background: linear-gradient(135deg, #7c3aed 0%, #9333ea 50%, #d946ef 100%) !important; color: #ffffff !important; box-shadow: 0 12px 28px -8px rgba(147,51,234,0.55) !important; }\n.psc-btn-cyan { background: linear-gradient(135deg, #00e5ff 0%, #22d3ee 50%, #38bdf8 100%) !important; color: #0b1026 !important; box-shadow: 0 12px 30px -6px rgba(0,212,255,0.55) !important; }\n.psc-btn:hover { transform: translateY(-3px) !important; filter: brightness(1.06); }\n.psc-web-card { position: relative !important; background: radial-gradient(circle at 15% 0%, rgba(217,70,239,0.28), transparent 45%), radial-gradient(circle at 90% 100%, rgba(0,212,255,0.24), transparent 50%), linear-gradient(155deg, #1c0836 0%, #2e1065 55%, #4c1d95 100%) !important; border: 1px solid rgba(192,132,252,0.45) !important; border-radius: 32px !important; box-shadow: 0 40px 90px -25px rgba(46,16,101,0.65), 0 0 60px -20px rgba(0,212,255,0.35), inset 0 1px 0 rgba(255,255,255,0.2) !important; }\n.psc-web-card h3 { color: #fff !important; }\n.psc-web-card p { color: rgba(255,255,255,0.78) !important; }\n.psc-web-card p:nth-of-type(2) { background: linear-gradient(90deg, #ffffff 0%, #67e8f9 50%, #e879f9 100%) !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent !important; }\n.psc-web-card li { color: rgba(255,255,255,0.92) !important; }\n.psc-web-card li svg { color: #00e5ff !important; }\n.psc-btn-glass-light { background: rgba(255,255,255,0.14) !important; border: 1px solid rgba(255,255,255,0.35) !important; color: #ffffff !important; backdrop-filter: blur(8px) !important; }\n.psc-port-card { background: #ffffff !important; border: 1px solid rgba(124,58,237,0.14) !important; border-radius: 24px !important; box-shadow: 0 16px 36px -16px rgba(76,29,149,0.2) !important; overflow: hidden !important; }\n.psc-port-card:hover { transform: translateY(-8px) !important; box-shadow: 0 30px 60px -20px rgba(109,40,217,0.38) !important; }\n.psc-port-media img { transition: transform .6s ease !important; }\n.psc-port-card:hover .psc-port-media img { transform: scale(1.06); }\n.psc-port-cat { display: inline-block; padding: 4px 12px !important; border-radius: 999px !important; background: linear-gradient(135deg, rgba(124,58,237,0.12), rgba(0,212,255,0.12)) !important; color: #7c3aed !important; font-weight: 700 !important; font-size: 0.75rem !important; margin-bottom: 10px !important; }\n.psc-port-card h3 { color: #1e1b4b !important; }\n#portfolio a[href=\"/projects\"] { background: linear-gradient(135deg, #7c3aed, #c026d3) !important; color: #ffffff !important; border-radius: 999px !important; padding: 12px 26px !important; font-weight: 600 !important; box-shadow: 0 12px 28px -8px rgba(147,51,234,0.5) !important; }\n.psc-standout { position: relative !important; overflow: hidden !important; background: radial-gradient(circle at 85% 20%, rgba(0,212,255,0.35), transparent 45%), radial-gradient(circle at 10% 90%, rgba(217,70,239,0.4), transparent 50%), linear-gradient(135deg, #3b0764 0%, #6d28d9 50%, #9333ea 100%) !important; }\n.psc-standout h2 { -webkit-text-fill-color: #ffffff !important; color: #fff !important; }\n.psc-standout h2 span { background: linear-gradient(90deg, #00f0ff, #67e8f9) !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent !important; }\n.psc-stat-card { background: rgba(255,255,255,0.12) !important; backdrop-filter: blur(14px) !important; border: 1px solid rgba(255,255,255,0.25) !important; border-radius: 20px !important; padding: 18px 26px !important; box-shadow: 0 12px 30px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.25) !important; }\n.psc-standout-img { border-radius: 28px !important; border: 1px solid rgba(255,255,255,0.35) !important; box-shadow: 0 30px 70px -20px rgba(0,0,0,0.5), 0 0 0 6px rgba(255,255,255,0.08), 0 0 50px rgba(0,212,255,0.3) !important; transform: rotate(2deg); }\n.psc-contact-card { background: linear-gradient(150deg, #ffffff 0%, #fbf8ff 100%) !important; border: 1px solid rgba(124,58,237,0.2) !important; border-radius: 32px !important; box-shadow: 0 35px 80px -30px rgba(109,40,217,0.35), 0 0 0 6px rgba(124,58,237,0.04) !important; }\n.psc-input { background: #f8f6ff !important; border: 1.5px solid rgba(124,58,237,0.18) !important; border-radius: 14px !important; transition: border-color .25s ease, box-shadow .25s ease !important; }\n.psc-input:focus { outline: none !important; background: #ffffff !important; border-color: #9333ea !important; box-shadow: 0 0 0 4px rgba(147,51,234,0.14) !important; }\n.psc-submit-btn { background: linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #d946ef 100%) !important; color: #fff !important; border-radius: 14px !important; font-weight: 700 !important; box-shadow: 0 14px 32px -8px rgba(147,51,234,0.55) !important; }\n.psc-submit-btn:hover { transform: translateY(-2px) !important; }\n.psc-footer { background: radial-gradient(circle at 20% 0%, rgba(124,58,237,0.25), transparent 50%), linear-gradient(180deg, #17082b 0%, #0e041c 100%) !important; border-top: 1px solid rgba(168,85,247,0.25) !important; }\n.psc-footer a { transition: color .2s ease !important; }\n.psc-footer a:hover { color: #00e5ff !important; }\nbody > div[style*=\"min-height: 100vh\"] { background-image: radial-gradient(1100px 600px at 10% 5%, rgba(168,85,247,0.13), transparent 60%), radial-gradient(900px 700px at 92% 35%, rgba(0,212,255,0.10), transparent 60%), radial-gradient(1000px 800px at 40% 85%, rgba(217,70,239,0.11), transparent 60%), linear-gradient(180deg, #fdfbff 0%, #f6f1ff 50%, #fdfbff 100%) !important; background-color: #faf8ff !important; }\nhtml.dark body.psc-jazz { background-color: #120722 !important; }\nhtml.dark .psc-h2 { background: linear-gradient(120deg, #f5f3ff, #c4b5fd, #67e8f9) !important; -webkit-background-clip: text !important; background-clip: text !important; }\nhtml.dark .psc-svc-card, html.dark .psc-price-card, html.dark .psc-port-card { background: linear-gradient(155deg, #24133f, #1b0d33) !important; border-color: rgba(168,85,247,0.3) !important; }\nhtml.dark .psc-svc-card h3, html.dark .psc-price-card h3, html.dark .psc-port-card h3 { color: #ffffff !important; }\nhtml.dark .psc-svc-card p, html.dark .psc-price-card li { color: #d8b4fe !important; }\nhtml.dark .psc-contact-card { background: #1e0f38 !important; }\nhtml.dark .psc-input { background: #140826 !important; color: #fff !important; }\nhtml.dark .psc-header { background: rgba(20,8,38,0.82) !important; }\n\n\n.psc-gs-hero { overflow: hidden !important; position: relative; background: radial-gradient(ellipse 55% 60% at 12% 20%, rgba(217,70,239,0.42) 0%, transparent 65%), radial-gradient(ellipse 55% 65% at 90% 85%, rgba(0,212,255,0.32) 0%, transparent 65%), linear-gradient(135deg, #2a0a4e 0%, #4c1287 45%, #6d28d9 100%) !important; padding: 110px 0 96px !important; }\n.psc-gs-hero > div:first-child { display: none !important; }\n.psc-gs-hero h1 { color: #ffffff !important; letter-spacing: -0.03em !important; font-weight: 800 !important; text-shadow: 0 10px 40px rgba(0,0,0,0.3) !important; }\n.psc-gs-hero h1 + p { color: rgba(255,255,255,0.88) !important; }\n.psc-gs-hero .psc-eyebrow { background: rgba(255,255,255,0.14) !important; border-color: rgba(255,255,255,0.28) !important; color: #a5f3fc !important; backdrop-filter: blur(10px) !important; }\n.psc-gs-how { background: transparent !important; }\n.psc-step-card { position: relative !important; background: linear-gradient(155deg, #ffffff 0%, #faf7ff 65%, #f4eeff 100%) !important; border: 1px solid rgba(124,58,237,0.16) !important; border-radius: 24px !important; padding: 30px 26px !important; box-shadow: 0 2px 6px rgba(76,29,149,0.04), 0 20px 40px -18px rgba(109,40,217,0.2) !important; overflow: hidden !important; transition: transform .35s ease, box-shadow .35s ease !important; }\n.psc-step-card::after { content: ''; position: absolute; left: 26px; right: 26px; top: 0; height: 3px; background: linear-gradient(90deg, #7c3aed, #d946ef, #00d4ff); opacity: 0.6; }\n.psc-step-card:hover { transform: translateY(-6px) !important; box-shadow: 0 28px 56px -20px rgba(109,40,217,0.34) !important; }\n.psc-step-num { width: 46px !important; height: 46px !important; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 55%, #06b6d4 130%) !important; border-radius: 14px !important; box-shadow: 0 10px 22px -6px rgba(124,58,237,0.55) !important; color: #ffffff !important; font-size: 1.2rem !important; flex-shrink: 0; }\n.psc-step-card h3 { color: #1e1b4b !important; font-weight: 700 !important; }\n.psc-step-card > p { color: #5b5670 !important; line-height: 1.65 !important; }\n.psc-gs-note { display: block !important; width: fit-content; margin: 28px auto 0 !important; background: rgba(255,255,255,0.85) !important; border: 1px solid rgba(124,58,237,0.2) !important; border-radius: 999px !important; padding: 12px 26px !important; color: #5b21b6 !important; font-weight: 500 !important; box-shadow: 0 10px 26px -10px rgba(124,58,237,0.25) !important; }\n.psc-gs-templates { background: linear-gradient(180deg, rgba(237,233,254,0.45), rgba(224,242,254,0.3)) !important; }\n.psc-tmpl-card { position: relative !important; background: #ffffff !important; border: 1px solid rgba(124,58,237,0.18) !important; border-radius: 26px !important; box-shadow: 0 20px 45px -20px rgba(76,29,149,0.24) !important; transition: transform .35s ease, box-shadow .35s ease, border-color .35s ease !important; }\n.psc-tmpl-card:hover { transform: translateY(-8px) !important; border-color: rgba(124,58,237,0.4) !important; box-shadow: 0 32px 64px -22px rgba(109,40,217,0.38) !important; }\n.psc-tmpl-banner { position: relative !important; height: 215px !important; overflow: hidden; }\n.psc-tmpl-card:nth-child(1) .psc-tmpl-banner { background: radial-gradient(circle at 80% 20%, rgba(197,160,89,0.35), transparent 55%), linear-gradient(135deg, #2e1065 0%, #5b21b6 55%, #7c3aed 100%) !important; }\n.psc-tmpl-card:nth-child(2) .psc-tmpl-banner { background: radial-gradient(circle at 85% 25%, rgba(56,189,248,0.4), transparent 55%), linear-gradient(135deg, #1e3a8a 0%, #4f46e5 55%, #0ea5e9 100%) !important; }\n.psc-tmpl-card:nth-child(3) .psc-tmpl-banner { background: radial-gradient(circle at 15% 85%, rgba(212,255,63,0.3), transparent 55%), linear-gradient(135deg, #701a75 0%, #c026d3 50%, #f43f5e 100%) !important; }\n.psc-tmpl-card h3 { color: #1e1b4b !important; font-weight: 700 !important; }\n.psc-tmpl-card p { color: #5b5670 !important; }\n.psc-tmpl-btn { background: rgba(124,58,237,0.07) !important; border: 1.5px solid rgba(124,58,237,0.35) !important; color: #7c3aed !important; border-radius: 14px !important; padding: 13px 24px !important; font-weight: 700 !important; transition: all .25s ease !important; }\n.psc-tmpl-card:not(.psc-tmpl-selected) .psc-tmpl-btn:hover { background: linear-gradient(135deg, #7c3aed, #c026d3) !important; color: #ffffff !important; border-color: transparent !important; }\n.psc-tmpl-selected { border: 2px solid #a855f7 !important; box-shadow: 0 30px 70px -22px rgba(124,58,237,0.5), 0 0 0 4px rgba(168,85,247,0.14) !important; }\n.psc-tmpl-selected .psc-tmpl-btn { background: linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #d946ef 100%) !important; border: none !important; color: #ffffff !important; box-shadow: 0 12px 28px -8px rgba(168,85,247,0.6) !important; }\n.psc-selected-pill { display: none; position: absolute; top: 12px !important; right: 12px !important; z-index: 5 !important; background: linear-gradient(90deg, #00f0ff, #a5f3fc); color: #0b1026; font-size: 0.75rem; font-weight: 800; padding: 5px 12px; border-radius: 999px; box-shadow: 0 6px 18px rgba(0,0,0,0.25); letter-spacing: 0.03em; }\n.psc-tmpl-selected .psc-selected-pill { display: inline-flex !important; }\n.psc-tmpl-art { position: absolute; inset: 0; z-index: 1; transition: transform .5s cubic-bezier(.2,.8,.2,1); }\n.psc-tmpl-card:hover .psc-tmpl-art { transform: scale(1.04) translateY(-2px); }\n.psc-gs-deposit-sec { background: radial-gradient(ellipse 60% 50% at 50% 35%, rgba(124,58,237,0.12), transparent 75%) !important; }\n.psc-gs-deposit-card { position: relative !important; background: radial-gradient(circle at 12% 0%, rgba(217,70,239,0.3), transparent 45%), radial-gradient(circle at 92% 100%, rgba(0,212,255,0.26), transparent 50%), linear-gradient(155deg, #1c0836 0%, #2e1065 55%, #4c1d95 100%) !important; border: 1px solid rgba(192,132,252,0.45) !important; border-radius: 30px !important; box-shadow: 0 40px 90px -25px rgba(46,16,101,0.6), 0 0 60px -22px rgba(0,212,255,0.35), inset 0 1px 0 rgba(255,255,255,0.2) !important; }\n.psc-gs-deposit-card h2 { color: #ffffff !important; -webkit-text-fill-color: #ffffff !important; }\n.psc-gs-deposit-card p { color: rgba(255,255,255,0.82) !important; }\n.psc-gs-deposit-card p strong { background: linear-gradient(90deg, #67e8f9, #f0abfc) !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent !important; }\n.psc-stripe-btn { background: linear-gradient(135deg, #00e5ff 0%, #22d3ee 50%, #38bdf8 100%) !important; color: #0b1026 !important; border-radius: 14px !important; font-weight: 800 !important; padding: 18px 36px !important; box-shadow: 0 16px 38px -8px rgba(0,212,255,0.65), inset 0 2px 0 rgba(255,255,255,0.6) !important; transition: transform .25s ease !important; }\n.psc-stripe-btn:hover { transform: translateY(-3px) scale(1.02) !important; }\n#website-brief { border-radius: 24px !important; border: 1px solid rgba(124,58,237,0.25) !important; box-shadow: 0 25px 60px -25px rgba(46,16,101,0.4) !important; }\n#website-brief > div { background: radial-gradient(circle at 50% 40%, rgba(76,29,149,0.45), rgba(26,10,46,0.65)) !important; backdrop-filter: blur(6px) !important; border-radius: 24px !important; }\n#website-brief > div > div:first-child { width: 76px !important; height: 76px !important; background: linear-gradient(135deg, #7c3aed, #c026d3) !important; box-shadow: 0 16px 36px rgba(0,0,0,0.35), 0 0 0 8px rgba(255,255,255,0.12) !important; }\n#website-brief > div > div:first-child svg { stroke: #ffffff !important; }\n#website-brief > div > p { font-weight: 600 !important; font-size: 1.35rem !important; text-shadow: 0 4px 16px rgba(0,0,0,0.4); margin-top: 12px; }\nhtml.dark .psc-step-card, html.dark .psc-tmpl-card { background: linear-gradient(155deg, #24133f, #1b0d33) !important; border-color: rgba(168,85,247,0.3) !important; }\nhtml.dark .psc-step-card h3, html.dark .psc-tmpl-card h3 { color: #fff !important; }\nhtml.dark .psc-step-card > p, html.dark .psc-tmpl-card p { color: #d8b4fe !important; }\nhtml.dark .psc-gs-note { background: rgba(36,19,63,0.85) !important; color: #c4b5fd !important; }\nhtml.dark body > div[style*=\"min-height: 100vh\"] { background-color: #120722 !important; background-image: none !important; }\n";

const TEMPLATE_SVGS = ["<svg viewBox=\"0 0 380 210\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:100%;display:block\"><defs><filter id=\"c-sh\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"150%\"><feDropShadow dx=\"0\" dy=\"10\" stdDeviation=\"10\" flood-color=\"#12042b\" flood-opacity=\"0.38\"/></filter><linearGradient id=\"c-arch\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d9c39a\"/><stop offset=\"1\" stop-color=\"#a87f4f\"/></linearGradient><linearGradient id=\"c-archbg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#efe6d5\"/><stop offset=\"1\" stop-color=\"#dccbb0\"/></linearGradient></defs><g filter=\"url(#c-sh)\"><rect x=\"16\" y=\"24\" width=\"268\" height=\"170\" rx=\"11\" fill=\"#fbf8f2\"/><path d=\"M16 35a11 11 0 0 1 11-11h246a11 11 0 0 1 11 11v11H16z\" fill=\"#ffffff\"/><rect x=\"16\" y=\"45\" width=\"268\" height=\"1\" fill=\"#e8e0d2\"/></g><circle cx=\"29\" cy=\"35\" r=\"3\" fill=\"#d9a5a5\"/><circle cx=\"39\" cy=\"35\" r=\"3\" fill=\"#e7c989\"/><circle cx=\"49\" cy=\"35\" r=\"3\" fill=\"#a7cfa9\"/><rect x=\"78\" y=\"31\" width=\"140\" height=\"8\" rx=\"4\" fill=\"#f1ece2\"/><text x=\"32\" y=\"63\" font-family=\"Georgia, serif\" font-weight=\"bold\" font-size=\"10\" letter-spacing=\"1.5\" fill=\"#2b2340\">MAISON</text><rect x=\"150\" y=\"57\" width=\"16\" height=\"2\" rx=\"1\" fill=\"#8b8398\"/><rect x=\"173\" y=\"57\" width=\"16\" height=\"2\" rx=\"1\" fill=\"#8b8398\"/><rect x=\"196\" y=\"57\" width=\"16\" height=\"2\" rx=\"1\" fill=\"#8b8398\"/><rect x=\"230\" y=\"53\" width=\"38\" height=\"12\" rx=\"6\" fill=\"#2b2340\"/><rect x=\"241\" y=\"58\" width=\"16\" height=\"2\" rx=\"1\" fill=\"#e8d5a7\"/><text x=\"32\" y=\"86\" font-family=\"Georgia, serif\" font-style=\"italic\" font-size=\"8\" letter-spacing=\"1\" fill=\"#a87f4f\">EST. 2012 — STUDIO</text><text x=\"32\" y=\"107\" font-family=\"Georgia, serif\" font-size=\"20\" font-weight=\"bold\" fill=\"#2b2340\">Timeless</text><text x=\"32\" y=\"129\" font-family=\"Georgia, serif\" font-style=\"italic\" font-size=\"20\" fill=\"#2b2340\">elegance.</text><rect x=\"32\" y=\"138\" width=\"28\" height=\"1.5\" fill=\"#c5a059\"/><rect x=\"32\" y=\"146\" width=\"82\" height=\"3\" rx=\"1.5\" fill=\"#d6cfc4\"/><rect x=\"32\" y=\"153\" width=\"64\" height=\"3\" rx=\"1.5\" fill=\"#d6cfc4\"/><rect x=\"32\" y=\"164\" width=\"58\" height=\"17\" rx=\"8.5\" fill=\"#2b2340\"/><rect x=\"43\" y=\"171\" width=\"36\" height=\"3\" rx=\"1.5\" fill=\"#e8d5a7\"/><path d=\"M156 186V116a35 35 0 0 1 70 0v70z\" fill=\"url(#c-archbg)\"/><path d=\"M166 186V118a25 25 0 0 1 50 0v68z\" fill=\"url(#c-arch)\"/><circle cx=\"191\" cy=\"126\" r=\"11\" fill=\"#f7ead2\" opacity=\"0.85\"/><path d=\"M182 186v-32c0-10 6-16 9-18 3 2 9 8 9 18v32\" stroke=\"#5c4033\" stroke-width=\"2\" fill=\"none\" opacity=\"0.65\"/><path d=\"M186 164c-6-2-9-7-8-12 5 0 9 4 8 12zm10-6c6-2 9-7 8-12-5 0 9 4-8 12z\" fill=\"#5c4033\" opacity=\"0.55\"/><rect x=\"238\" y=\"86\" width=\"32\" height=\"3\" rx=\"1.5\" fill=\"#2b2340\"/><rect x=\"238\" y=\"94\" width=\"26\" height=\"3\" rx=\"1.5\" fill=\"#2b2340\"/><rect x=\"238\" y=\"104\" width=\"28\" height=\"2\" rx=\"1\" fill=\"#cfc6b8\"/><rect x=\"238\" y=\"109\" width=\"22\" height=\"2\" rx=\"1\" fill=\"#cfc6b8\"/><rect x=\"238\" y=\"124\" width=\"32\" height=\"3\" rx=\"1.5\" fill=\"#2b2340\"/><rect x=\"238\" y=\"132\" width=\"24\" height=\"3\" rx=\"1.5\" fill=\"#2b2340\"/><rect x=\"238\" y=\"142\" width=\"28\" height=\"2\" rx=\"1\" fill=\"#cfc6b8\"/><rect x=\"238\" y=\"147\" width=\"20\" height=\"2\" rx=\"1\" fill=\"#cfc6b8\"/><rect x=\"16\" y=\"192\" width=\"268\" height=\"1\" fill=\"#e8e0d2\"/><g filter=\"url(#c-sh)\" transform=\"rotate(6 320 130)\"><rect x=\"292\" y=\"52\" width=\"70\" height=\"140\" rx=\"12\" fill=\"#ffffff\"/><rect x=\"296\" y=\"56\" width=\"62\" height=\"132\" rx=\"9\" fill=\"#fbf8f2\"/><rect x=\"317\" y=\"59\" width=\"20\" height=\"4\" rx=\"2\" fill=\"#2b2340\"/><text x=\"302\" y=\"76\" font-family=\"Georgia, serif\" font-weight=\"bold\" font-size=\"6\" fill=\"#2b2340\">MAISON</text><rect x=\"336\" y=\"80\" width=\"16\" height=\"7\" rx=\"3.5\" fill=\"#2b2340\"/><path d=\"M304 128V96a23 23 0 0 1 46 0v32z\" fill=\"url(#c-arch)\"/><text x=\"303\" y=\"142\" font-family=\"Georgia, serif\" font-size=\"9\" font-weight=\"bold\" fill=\"#2b2340\">Heritage</text><rect x=\"304\" y=\"148\" width=\"42\" height=\"2.5\" rx=\"1\" fill=\"#d6cfc4\"/><rect x=\"304\" y=\"153\" width=\"34\" height=\"2.5\" rx=\"1\" fill=\"#d6cfc4\"/><rect x=\"304\" y=\"164\" width=\"46\" height=\"12\" rx=\"6\" fill=\"#2b2340\"/></g></svg>","<svg viewBox=\"0 0 380 210\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:100%;display:block\"><defs><filter id=\"m-sh\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"150%\"><feDropShadow dx=\"0\" dy=\"10\" stdDeviation=\"10\" flood-color=\"#0b1e4b\" flood-opacity=\"0.35\"/></filter><linearGradient id=\"m-orb\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#38bdf8\"/><stop offset=\"1\" stop-color=\"#4f46e5\"/></linearGradient></defs><g filter=\"url(#m-sh)\"><rect x=\"16\" y=\"24\" width=\"268\" height=\"170\" rx=\"12\" fill=\"#ffffff\"/><path d=\"M16 36a12 12 0 0 1 12-12h244a12 12 0 0 1 12 12v10H16z\" fill=\"#f8fafc\"/></g><rect x=\"16\" y=\"45\" width=\"268\" height=\"1\" fill=\"#eef2f7\"/><circle cx=\"29\" cy=\"35\" r=\"3\" fill=\"#f87171\"/><circle cx=\"39\" cy=\"35\" r=\"3\" fill=\"#fbbf24\"/><circle cx=\"49\" cy=\"35\" r=\"3\" fill=\"#34d399\"/><rect x=\"82\" y=\"31\" width=\"120\" height=\"8\" rx=\"4\" fill=\"#e2e8f0\"/><rect x=\"32\" y=\"54\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#4f46e5\"/><text x=\"47\" y=\"63\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"9.5\" fill=\"#0f172a\">nordic.</text><rect x=\"164\" y=\"58\" width=\"16\" height=\"2.5\" rx=\"1\" fill=\"#94a3b8\"/><rect x=\"188\" y=\"58\" width=\"16\" height=\"2.5\" rx=\"1\" fill=\"#94a3b8\"/><rect x=\"212\" y=\"58\" width=\"16\" height=\"2.5\" rx=\"1\" fill=\"#94a3b8\"/><rect x=\"242\" y=\"53\" width=\"28\" height=\"12\" rx=\"6\" fill=\"#0f172a\"/><text x=\"32\" y=\"90\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"22\" letter-spacing=\"-0.8\" fill=\"#0f172a\">Clean lines.</text><text x=\"32\" y=\"114\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"22\" letter-spacing=\"-0.8\" fill=\"#4f46e5\">Bold ideas.</text><rect x=\"32\" y=\"124\" width=\"88\" height=\"3.5\" rx=\"1.75\" fill=\"#cbd5e1\"/><rect x=\"32\" y=\"132\" width=\"70\" height=\"3.5\" rx=\"1.75\" fill=\"#cbd5e1\"/><rect x=\"32\" y=\"146\" width=\"50\" height=\"18\" rx=\"9\" fill=\"#4f46e5\"/><text x=\"42\" y=\"158\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"700\" font-size=\"7\" fill=\"#ffffff\">Explore →</text><rect x=\"88\" y=\"146\" width=\"42\" height=\"18\" rx=\"9\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><rect x=\"158\" y=\"80\" width=\"112\" height=\"88\" rx=\"12\" fill=\"#f1f5f9\"/><circle cx=\"214\" cy=\"124\" r=\"30\" fill=\"url(#m-orb)\"/><rect x=\"178\" y=\"114\" width=\"58\" height=\"54\" rx=\"8\" fill=\"#ffffff\" opacity=\"0.95\"/><rect x=\"186\" y=\"122\" width=\"26\" height=\"4\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"186\" y=\"134\" width=\"38\" height=\"4\" rx=\"2\" fill=\"#38bdf8\"/><rect x=\"186\" y=\"143\" width=\"32\" height=\"4\" rx=\"2\" fill=\"#4f46e5\"/><rect x=\"186\" y=\"152\" width=\"22\" height=\"7\" rx=\"3.5\" fill=\"#0f172a\"/><rect x=\"32\" y=\"176\" width=\"44\" height=\"5\" rx=\"2.5\" fill=\"#0f172a\"/><rect x=\"32\" y=\"185\" width=\"64\" height=\"3\" rx=\"1.5\" fill=\"#cbd5e1\"/><rect x=\"120\" y=\"176\" width=\"44\" height=\"5\" rx=\"2.5\" fill=\"#0f172a\"/><rect x=\"120\" y=\"185\" width=\"64\" height=\"3\" rx=\"1.5\" fill=\"#cbd5e1\"/><g filter=\"url(#m-sh)\" transform=\"rotate(7 322 130)\"><rect x=\"292\" y=\"50\" width=\"72\" height=\"144\" rx=\"13\" fill=\"#0f172a\"/><rect x=\"295\" y=\"53\" width=\"66\" height=\"138\" rx=\"11\" fill=\"#ffffff\"/><rect x=\"318\" y=\"57\" width=\"20\" height=\"4\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"303\" y=\"72\" width=\"14\" height=\"14\" rx=\"4\" fill=\"#4f46e5\"/><text x=\"321\" y=\"82\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"8\" fill=\"#0f172a\">Hello.</text><text x=\"303\" y=\"102\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"13\" fill=\"#0f172a\">Think</text><text x=\"303\" y=\"117\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"13\" fill=\"#4f46e5\">bigger.</text><rect x=\"303\" y=\"126\" width=\"50\" height=\"30\" rx=\"6\" fill=\"url(#m-orb)\"/><rect x=\"303\" y=\"164\" width=\"46\" height=\"14\" rx=\"7\" fill=\"#0f172a\"/></g></svg>","<svg viewBox=\"0 0 380 210\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:100%;display:block\"><defs><filter id=\"b-sh\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"150%\"><feDropShadow dx=\"0\" dy=\"10\" stdDeviation=\"10\" flood-color=\"#3b0026\" flood-opacity=\"0.45\"/></filter><linearGradient id=\"b-hot\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ff2e93\"/><stop offset=\"1\" stop-color=\"#ff7a00\"/></linearGradient><linearGradient id=\"b-cy\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#00f0ff\"/><stop offset=\"1\" stop-color=\"#3b82f6\"/></linearGradient></defs><g transform=\"rotate(-8 190 110)\"><rect x=\"24\" y=\"32\" width=\"262\" height=\"164\" rx=\"14\" fill=\"#d4ff3f\" opacity=\"0.9\"/></g><g filter=\"url(#b-sh)\"><rect x=\"20\" y=\"26\" width=\"268\" height=\"168\" rx=\"12\" fill=\"#171022\"/><path d=\"M20 38a12 12 0 0 1 12-12h244a12 12 0 0 1 12 12v10H20z\" fill=\"#251735\"/></g><circle cx=\"33\" cy=\"36\" r=\"3\" fill=\"#ff2e93\"/><circle cx=\"43\" cy=\"36\" r=\"3\" fill=\"#d4ff3f\"/><circle cx=\"53\" cy=\"36\" r=\"3\" fill=\"#00f0ff\"/><rect x=\"84\" y=\"32\" width=\"110\" height=\"8\" rx=\"4\" fill=\"#3b2654\"/><path d=\"M37 54l3 6 6-3-3 6 6 3-6 3 3 6-6-3-3 6-3-6-6 3 3-6-6-3 6-3-3-6 6 3z\" fill=\"#d4ff3f\" transform=\"translate(0 -2) scale(0.8)\"/><text x=\"48\" y=\"64\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-style=\"italic\" font-size=\"11\" fill=\"#ffffff\">LOUD!</text><rect x=\"234\" y=\"53\" width=\"38\" height=\"13\" rx=\"6.5\" fill=\"url(#b-hot)\"/><text x=\"34\" y=\"104\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-style=\"italic\" font-size=\"30\" letter-spacing=\"-0.5\" fill=\"#ffffff\">MAKE</text><text x=\"34\" y=\"135\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-style=\"italic\" font-size=\"30\" letter-spacing=\"-0.5\" fill=\"#d4ff3f\">NOISE.</text><rect x=\"36\" y=\"146\" width=\"84\" height=\"4\" rx=\"2\" fill=\"#ff2e93\"/><rect x=\"34\" y=\"160\" width=\"62\" height=\"20\" rx=\"10\" fill=\"url(#b-hot)\"/><text x=\"44\" y=\"173\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"8\" fill=\"#ffffff\">LET'S GO</text><rect x=\"142\" y=\"76\" width=\"120\" height=\"98\" rx=\"14\" fill=\"url(#b-cy)\" transform=\"rotate(6 202 125)\"/><rect x=\"136\" y=\"70\" width=\"118\" height=\"98\" rx=\"14\" fill=\"#2b1844\" stroke=\"#ff2e93\" stroke-width=\"2\" transform=\"rotate(-4 195 120)\"/><g transform=\"translate(196 116) rotate(12)\"><path d=\"M0-38L9-25L24-32L23-16L38-12L27 0L38 12L23 16L24 32L9 25L0 38L-9 25L-24 32L-23 16L-38 12L-27 0L-38-12L-23-16L-24-32L-9-25Z\" fill=\"#d4ff3f\"/><text x=\"-22\" y=\"5\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-size=\"11\" fill=\"#171022\">WOW!</text></g><rect x=\"108\" y=\"176\" width=\"26\" height=\"6\" rx=\"3\" fill=\"#ff2e93\"/><rect x=\"140\" y=\"176\" width=\"26\" height=\"6\" rx=\"3\" fill=\"#00f0ff\"/><rect x=\"172\" y=\"176\" width=\"26\" height=\"6\" rx=\"3\" fill=\"#d4ff3f\"/><g filter=\"url(#b-sh)\" transform=\"rotate(-8 326 128)\"><rect x=\"290\" y=\"48\" width=\"74\" height=\"146\" rx=\"14\" fill=\"#000000\"/><rect x=\"294\" y=\"52\" width=\"66\" height=\"138\" rx=\"11\" fill=\"url(#b-hot)\"/><rect x=\"316\" y=\"55\" width=\"22\" height=\"4\" rx=\"2\" fill=\"#000000\"/><text x=\"300\" y=\"86\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-style=\"italic\" font-size=\"17\" fill=\"#171022\">GO</text><text x=\"300\" y=\"106\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"900\" font-style=\"italic\" font-size=\"17\" fill=\"#ffffff\">VIRAL</text><rect x=\"300\" y=\"118\" width=\"54\" height=\"40\" rx=\"8\" fill=\"#171022\"/><path d=\"M322 128l-8 12h8l-3 10 12-14h-8l5-8z\" fill=\"#d4ff3f\"/><rect x=\"300\" y=\"168\" width=\"54\" height=\"13\" rx=\"6.5\" fill=\"#d4ff3f\"/></g></svg>"];


function applyPscTags() {
  const $ = (s, r = document) => Array.from(r.querySelectorAll(s));

  function ensureEyebrow(hEl, label, center) {
    const wrap = hEl.parentElement;
    if (!wrap || wrap.querySelector(':scope > .psc-eyebrow')) return;
    const eb = document.createElement('div');
    eb.className = 'psc-eyebrow' + (center ? ' psc-center' : '');
    eb.textContent = label;
    wrap.insertBefore(eb, hEl);
  }

  document.body.classList.add('psc-jazz');
  const header = document.querySelector('header');
  if (header) {
    header.classList.add('psc-header');
    $('nav a', header).forEach((a) => {
      if (a.textContent.trim() === 'Contact Us') a.classList.add('psc-nav-cta');
      else a.classList.add('psc-navlink');
    });
    const themeBtn = header.querySelector('button');
    if (themeBtn) themeBtn.classList.add('psc-theme-btn');
  }

  const firstSec = document.querySelector('section');
  if (firstSec && (firstSec.querySelector('h1')?.textContent || '').includes('Big brand energy')) {
    firstSec.classList.add('psc-hero');
    firstSec.querySelector('h1')?.classList.add('psc-hero-title');
    $('a', firstSec).forEach((a) => {
      if (a.textContent.includes('create')) a.classList.add('psc-hero-btn-main');
      else if (a.textContent.includes('work')) a.classList.add('psc-hero-btn-ghost');
    });
  }

  const ebLabels = {
    services: '✦ What We Create', pricing: '✦ Creative Packages',
    'website-pricing': '✦ Web Design', portfolio: '✦ Selected Work'
  };
  ['services', 'pricing', 'website-pricing', 'portfolio', 'contact'].forEach((id) => {
    const sec = document.getElementById(id);
    if (!sec) return;
    sec.classList.add('psc-section', 'psc-sec-' + id);
    const h2 = sec.querySelector('h2');
    if (h2) {
      h2.classList.add('psc-h2');
      if (ebLabels[id]) ensureEyebrow(h2, ebLabels[id], false);
      if (id !== 'contact') h2.parentElement?.classList.add('psc-sec-head');
    }
  });

  const portSec = document.getElementById('portfolio');
  if (portSec) {
    const headWrap = portSec.querySelector('.psc-sec-head');
    if (headWrap && !headWrap.querySelector(':scope > .psc-port-titlecol')) {
      const col = document.createElement('div');
      col.className = 'psc-port-titlecol';
      col.style.textAlign = 'left';
      Array.from(headWrap.children).forEach((ch) => {
        if (ch.tagName === 'DIV' || ch.tagName === 'H2' || ch.tagName === 'P') col.appendChild(ch);
      });
      headWrap.prepend(col);
      headWrap.style.textAlign = 'left';
    }
  }

  const svcH3s = $('#services h3');
  if (svcH3s[0]) {
    const grid = svcH3s[0].parentElement?.parentElement;
    if (grid) Array.from(grid.children).forEach((card) => {
      card.classList.add('psc-card', 'psc-svc-card');
      card.querySelector('div')?.classList.add('psc-svc-icon');
    });
  }

  const prH3s = $('#pricing h3');
  if (prH3s[0]) {
    const grid = prH3s[0].parentElement?.parentElement;
    if (grid) Array.from(grid.children).forEach((c, i) => {
      c.classList.add('psc-card', 'psc-price-card');
      if (i === 1) {
        c.classList.add('psc-price-featured');
        if (!c.querySelector('.psc-feat-badge')) {
          const b = document.createElement('div'); b.className = 'psc-feat-badge';
          b.textContent = '✦ Studio Favourite'; c.prepend(b);
        }
      }
      c.querySelectorAll('a').forEach((a) => a.classList.add('psc-btn', i === 1 ? 'psc-btn-cyan' : 'psc-btn-purple'));
    });
  }

  const webSec = document.getElementById('website-pricing');
  if (webSec) {
    const card = $('div', webSec).find((d) => getComputedStyle(d).borderWidth === '2px' && getComputedStyle(d).borderRadius.startsWith('24px'));
    if (card) {
      card.classList.add('psc-web-card');
      card.querySelectorAll('a').forEach((a, i) => {
        a.classList.add('psc-btn');
        a.classList.add(i === 0 ? 'psc-btn-cyan' : 'psc-btn-glass-light');
      });
    }
  }

  const portH3 = $('#portfolio h3')[0];
  if (portH3) {
    const grid = portH3.parentElement?.parentElement?.parentElement;
    if (grid) Array.from(grid.children).forEach((c) => {
      if (!c.querySelector('h3')) return;
      c.classList.add('psc-card', 'psc-port-card');
      c.querySelector('img')?.parentElement?.classList.add('psc-port-media');
      const cat = c.querySelector('h3')?.parentElement?.querySelector('p');
      if (cat) cat.classList.add('psc-port-cat');
    });
  }

  const standOut = $('section').find((s) => s.textContent.includes('We Help Small Businesses Stand Out'));
  if (standOut) {
    standOut.classList.add('psc-standout');
    standOut.querySelector('h2')?.classList.add('psc-h2');
    $('div', standOut).forEach((d) => {
      const norm = (d.getAttribute('style') || '').replace(/\s+/g, '');
      if (d.children.length === 2 && d.querySelectorAll('p').length === 2 && norm.includes('text-align:center')) d.classList.add('psc-stat-card');
      if (norm.includes('aspect-ratio:4/3')) d.classList.add('psc-standout-img');
    });
  }

  const contact = document.getElementById('contact');
  if (contact) {
    const card = $('div', contact).find((d) => getComputedStyle(d).borderRadius === '32px');
    if (card) {
      card.classList.add('psc-contact-card');
      card.querySelectorAll('input, textarea').forEach((i) => { if (i.type !== 'hidden') i.classList.add('psc-input'); });
      card.querySelectorAll('button').forEach((b) => b.classList.add('psc-submit-btn'));
    }
  }

  // Get Started page
  const gsHero = $('section').find((s) => (s.querySelector('h1')?.textContent || '').includes('Start Your Website Journey'));
  if (gsHero) {
    gsHero.classList.add('psc-gs-hero');
    const h1 = gsHero.querySelector('h1');
    if (h1) ensureEyebrow(h1, '✦ Let’s Build Something Great', true);
  }
  const howH2 = $('h2').find((h) => h.textContent.trim() === 'How It Works');
  if (howH2) {
    howH2.classList.add('psc-h2');
    howH2.closest('section')?.classList.add('psc-gs-how');
    const grid = howH2.nextElementSibling;
    if (grid) {
      Array.from(grid.children).forEach((card) => {
        card.classList.add('psc-step-card');
        card.querySelector(':scope > div > div')?.classList.add('psc-step-num');
      });
      const nextEl = grid.nextElementSibling;
      if (nextEl && nextEl.tagName === 'P') nextEl.classList.add('psc-gs-note');
    }
  }
  const tmplH2 = $('h2').find((h) => h.textContent.includes('Choose Your Website Template'));
  if (tmplH2) {
    tmplH2.classList.add('psc-h2');
    tmplH2.closest('section')?.classList.add('psc-gs-templates');
    ensureEyebrow(tmplH2, '✦ Pick Your Style', true);
    const grid = tmplH2.nextElementSibling;
    if (grid) {
      Array.from(grid.children).forEach((card) => {
        const btn = card.querySelector('button');
        if (!btn) return;
        const isSel = btn.textContent.trim() === 'Selected' || parseFloat(getComputedStyle(card).borderTopWidth) >= 2.5;
        card.classList.toggle('psc-tmpl-selected', isSel);
        card.classList.add('psc-tmpl-card');
        btn.classList.add('psc-tmpl-btn');
        const banner = card.children[0];
        if (banner) {
          banner.classList.add('psc-tmpl-banner');
          if (!banner.querySelector('.psc-selected-pill')) {
            const pill = document.createElement('div');
            pill.className = 'psc-selected-pill';
            pill.textContent = '✓ Selected';
            banner.appendChild(pill);
          }
        }
      });
    }
  }
  const depH2 = $('h2').find((h) => h.textContent.includes('Ready to Get Started?'));
  if (depH2) {
    depH2.classList.add('psc-h2');
    depH2.closest('section')?.classList.add('psc-gs-deposit-sec');
    const card = depH2.parentElement;
    card?.classList.add('psc-gs-deposit-card');
    card?.querySelectorAll('a').forEach((a) => a.classList.add('psc-stripe-btn'));
  }
  document.querySelector('footer')?.classList.add('psc-footer');

  // Template preview graphics
  document.querySelectorAll('.psc-tmpl-banner').forEach((b, i) => {
    if (!b.querySelector('.psc-tmpl-art')) {
      const wrap = document.createElement('div');
      wrap.className = 'psc-tmpl-art';
      wrap.innerHTML = TEMPLATE_SVGS[i] || TEMPLATE_SVGS[0];
      b.prepend(wrap);
    }
  });
}

