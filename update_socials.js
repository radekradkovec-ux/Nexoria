const fs = require('fs');
const path = require('path');
const dir = 'c:/Users/radek/OneDrive/Plocha/Nexoria';
const files = ['index.html', 'souteze.html', 'registrace.html', 'vysledky.html', 'partneri.html', 'o-nas.html'];

const target = `          <div class="footer-social">
            <a href="#" class="social-link" aria-label="Facebook"><i data-lucide="facebook" width="20"></i></a>
            <a href="#" class="social-link" aria-label="Twitter"><i data-lucide="twitter" width="20"></i></a>
            <a href="#" class="social-link" aria-label="Instagram"><i data-lucide="instagram" width="20"></i></a>
          </div>`;

const replacement = `          <div class="footer-social">
            <a href="#" class="social-link" aria-label="Instagram"><i data-lucide="instagram" width="20"></i></a>
            <a href="#" class="social-link" aria-label="Facebook"><i data-lucide="facebook" width="20"></i></a>
            <a href="#" class="social-link" aria-label="LinkedIn"><i data-lucide="linkedin" width="20"></i></a>
          </div>`;

for (const file of files) {
  const filepath = path.join(dir, file);
  if (fs.existsSync(filepath)) {
    let content = fs.readFileSync(filepath, 'utf8');
    content = content.replace(target, replacement);
    fs.writeFileSync(filepath, content);
  }
}
console.log('Social icons updated');
