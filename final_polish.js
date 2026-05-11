const fs = require('fs');
const path = require('path');
const dir = 'c:/Users/radek/OneDrive/Plocha/Nexoria';
const files = ['index.html', 'souteze.html', 'registrace.html', 'vysledky.html', 'partneri.html', 'o-nas.html'];

for (const file of files) {
  const filepath = path.join(dir, file);
  if (fs.existsSync(filepath)) {
    let content = fs.readFileSync(filepath, 'utf8');
    
    // Ensure 2026
    content = content.replace(/2025/g, '2026');
    
    // Update socials block
    const socialRegex = /<div class="footer-social">[\s\S]*?<\/div>/;
    const newSocials = `<div class="footer-social">
            <a href="#" class="social-link" aria-label="Instagram"><i data-lucide="instagram" width="20"></i></a>
            <a href="#" class="social-link" aria-label="Facebook"><i data-lucide="facebook" width="20"></i></a>
            <a href="#" class="social-link" aria-label="LinkedIn"><i data-lucide="linkedin" width="20"></i></a>
          </div>`;
    
    content = content.replace(socialRegex, newSocials);
    
    fs.writeFileSync(filepath, content);
  }
}
console.log('Final polish: Year 2026 and Social Icons updated everywhere.');
