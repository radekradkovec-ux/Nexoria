const fs = require('fs');
const path = require('path');
const dir = 'c:/Users/radek/OneDrive/Plocha/Nexoria';
const files = ['index.html', 'souteze.html', 'registrace.html', 'vysledky.html', 'partneri.html', 'o-nas.html'];

const instagramSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`;
const facebookSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`;
const linkedinSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`;

const replacement = `<div class="footer-social">
            <a href="#" class="social-link" aria-label="Instagram">${instagramSvg}</a>
            <a href="#" class="social-link" aria-label="Facebook">${facebookSvg}</a>
            <a href="#" class="social-link" aria-label="LinkedIn">${linkedinSvg}</a>
          </div>`;

for (const file of files) {
  const filepath = path.join(dir, file);
  if (fs.existsSync(filepath)) {
    let content = fs.readFileSync(filepath, 'utf8');
    
    // Replace the entire social footer block to avoid matching issues with <i> tags
    const socialRegex = /<div class="footer-social">[\s\S]*?<\/div>/;
    content = content.replace(socialRegex, replacement);
    
    fs.writeFileSync(filepath, content);
  }
}
console.log('Social icons replaced with direct SVGs.');
