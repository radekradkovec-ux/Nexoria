const fs = require('fs');
const path = require('path');
const dir = 'c:/Users/radek/OneDrive/Plocha/Nexoria';
const files = ['index.html', 'souteze.html', 'registrace.html', 'vysledky.html', 'partneri.html', 'o-nas.html'];

for (const file of files) {
  const filepath = path.join(dir, file);
  if (fs.existsSync(filepath)) {
    let content = fs.readFileSync(filepath, 'utf8');
    
    // Update Lucide CDN to the UMD bundle which includes all icons
    content = content.replace(
      'https://unpkg.com/lucide@latest',
      'https://unpkg.com/lucide@latest/dist/umd/lucide.js'
    );
    
    fs.writeFileSync(filepath, content);
  }
}
console.log('CDN links updated to UMD bundle.');
