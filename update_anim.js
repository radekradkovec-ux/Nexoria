const fs = require('fs');
const path = require('path');

const dir = 'c:/Users/radek/OneDrive/Plocha/Nexoria';

// 1. Append to style.css
const cssAppend = `
/* ==========================================================================
   Scroll Animations
   ========================================================================== */
.anim {
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.anim.visible {
  opacity: 1;
  transform: translateY(0);
}

.anim-stagger .anim:nth-child(1) { transition-delay: 0s; }
.anim-stagger .anim:nth-child(2) { transition-delay: 0.1s; }
.anim-stagger .anim:nth-child(3) { transition-delay: 0.2s; }
.anim-stagger .anim:nth-child(4) { transition-delay: 0.3s; }
.anim-stagger .anim:nth-child(5) { transition-delay: 0.4s; }
.anim-stagger .anim:nth-child(6) { transition-delay: 0.5s; }

.anim-heading {
  opacity: 0;
  transform: translateY(48px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.anim-heading.visible {
  opacity: 1;
  transform: translateY(0);
}

.anim-hero {
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.5s ease, transform 0.5s ease;
}

.anim-hero.visible {
  opacity: 1;
  transform: translateY(0);
}

@media (min-width: 768px) {
  .hero {
    background-attachment: fixed;
  }
}

@media (prefers-reduced-motion: reduce) {
  .anim, .anim-heading, .anim-hero {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
`;

const stylePath = path.join(dir, 'style.css');
let styleContent = fs.readFileSync(stylePath, 'utf8');
if (!styleContent.includes('.anim-hero')) {
  fs.writeFileSync(stylePath, styleContent + cssAppend);
}

// 2. Append to main.js
const jsAppend = `
  // 5. Scroll Animations (Intersection Observer)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        
        // Counter Animation
        if (entry.target.classList.contains('anim-heading') || entry.target.querySelector('.stat-number')) {
          const counters = entry.target.querySelectorAll('.stat-number[data-count]');
          counters.forEach(counter => {
            if (counter.dataset.animated) return;
            counter.dataset.animated = 'true';
            
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 1200;
            let start = null;
            
            const step = (timestamp) => {
              if (!start) start = timestamp;
              const progress = Math.min((timestamp - start) / duration, 1);
              // easeOutQuad
              const easeProgress = progress * (2 - progress);
              const current = Math.floor(easeProgress * target);
              
              let suffix = '';
              if (target === 50 || target === 200) suffix = '+';
              
              counter.innerText = current + suffix;
              
              if (progress < 1) {
                window.requestAnimationFrame(step);
              } else {
                counter.innerText = target + suffix;
              }
            };
            window.requestAnimationFrame(step);
          });
        }
        
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.anim, .anim-heading, .anim-hero').forEach(el => {
    observer.observe(el);
  });

  // 6. Disable Parallax on Mobile
  const hero = document.querySelector('.hero');
  const checkParallax = () => {
    if (hero) {
      if (window.innerWidth < 768) {
        hero.style.backgroundAttachment = 'scroll';
      } else {
        hero.style.backgroundAttachment = '';
      }
    }
  };
  
  checkParallax();
  window.addEventListener('resize', checkParallax);
`;

const jsPath = path.join(dir, 'main.js');
let jsContent = fs.readFileSync(jsPath, 'utf8');
if (!jsContent.includes('IntersectionObserver')) {
  jsContent = jsContent.replace(/}\);\s*$/, jsAppend + '\n});\n');
  fs.writeFileSync(jsPath, jsContent);
}

// Helper to replace in files
function replaceInFile(filename, replacements) {
  const filepath = path.join(dir, filename);
  let content = fs.readFileSync(filepath, 'utf8');
  for (const [search, replace] of replacements) {
    content = content.replace(search, replace);
  }
  fs.writeFileSync(filepath, content);
}

// 3. Update index.html
replaceInFile('index.html', [
  ['<h1 class="hero-title">', '<h1 class="hero-title anim-hero">'],
  ['<p class="hero-subtitle">', '<p class="hero-subtitle anim-hero">'],
  ['<div class="hero-actions">', '<div class="hero-actions anim-hero" style="transition-delay: 0.15s">'],
  ['<div class="stats-bar">', '<div class="stats-bar anim-heading">'],
  ['<span class="stat-number">50+</span>', '<span class="stat-number" data-count="50">0</span>'],
  ['<span class="stat-number">200+</span>', '<span class="stat-number" data-count="200">0</span>'],
  ['<span class="stat-number">10</span>', '<span class="stat-number" data-count="10">0</span>'],
  ['<h2 class="section-title text-center">Jak to funguje?</h2>', '<h2 class="section-title text-center anim-heading">Jak to funguje?</h2>'],
  ['<div class="steps-grid">', '<div class="steps-grid anim-stagger">'],
  [/(<div class="glass-card step-card">)/g, '<div class="glass-card step-card anim">'],
  ['<h2 class="section-title text-center">Aktuální soutěže</h2>', '<h2 class="section-title text-center anim-heading">Aktuální soutěže</h2>'],
  ['<div class="competitions-grid">', '<div class="competitions-grid anim-stagger">'],
  [/(<div class="glass-card comp-card">)/g, '<div class="glass-card comp-card anim">'],
  ['<div class="partners-strip">', '<div class="partners-strip anim">']
]);

// 4. Update souteze.html
replaceInFile('souteze.html', [
  ['<h1 class="page-title">Soutěže</h1>', '<h1 class="page-title anim-heading">Soutěže</h1>'],
  ['<p class="section-subtitle">Vyberte si', '<p class="section-subtitle anim-heading">Vyberte si'],
  ['<div class="filter-bar"', '<div class="filter-bar anim"'],
  ['<div class="competitions-grid"', '<div class="competitions-grid anim-stagger"'],
  [/(<div class="glass-card comp-card"[^>]*>)/g, (match) => match.replace('comp-card', 'comp-card anim')]
]);

// 5. Update registrace.html
replaceInFile('registrace.html', [
  ['<h1 class="page-title">Registrace</h1>', '<h1 class="page-title anim-heading">Registrace</h1>'],
  ['<p class="section-subtitle">Připojte se', '<p class="section-subtitle anim-heading">Připojte se'],
  ['<div class="registration-form-container glass-card">', '<div class="registration-form-container glass-card anim">']
]);

// 6. Update vysledky.html
replaceInFile('vysledky.html', [
  ['<h1 class="page-title">Výsledky a žebříčky</h1>', '<h1 class="page-title anim-heading">Výsledky a žebříčky</h1>'],
  ['<p class="section-subtitle">Přehled nejlepších', '<p class="section-subtitle anim-heading">Přehled nejlepších'],
  ['<div class="table-responsive glass-card"', '<div class="table-responsive glass-card anim"'],
  ['<div class="competitions-grid">', '<div class="competitions-grid anim-stagger">'],
  [/(<div class="glass-card comp-card">)/g, '<div class="glass-card comp-card anim">']
]);

// 7. Update partneri.html
replaceInFile('partneri.html', [
  ['<h1 class="page-title">Partneři a sponzoři</h1>', '<h1 class="page-title anim-heading">Partneři a sponzoři</h1>'],
  ['<p class="section-subtitle">Vzdělávání je investice', '<p class="section-subtitle anim-heading">Vzdělávání je investice'],
  [/(<div class="partner-tier[^>]*>)/g, (match) => match.replace('partner-tier', 'partner-tier anim')],
  ['<div class="glass-card" style="max-width: 800px; margin: 0 auto; padding: 48px 24px; border-color: var(--color-primary);">', '<div class="glass-card anim-heading" style="max-width: 800px; margin: 0 auto; padding: 48px 24px; border-color: var(--color-primary);">']
]);

console.log("Done");
