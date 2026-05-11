const fs = require('fs');
const path = require('path');
const dir = 'c:/Users/radek/OneDrive/Plocha/Nexoria';
const files = ['index.html', 'souteze.html', 'registrace.html', 'vysledky.html', 'partneri.html', 'o-nas.html'];

for (const file of files) {
  const filepath = path.join(dir, file);
  if (fs.existsSync(filepath)) {
    let content = fs.readFileSync(filepath, 'utf8');
    content = content.replace(/2025/g, '2026');
    fs.writeFileSync(filepath, content);
  }
}
console.log('Year updated');
