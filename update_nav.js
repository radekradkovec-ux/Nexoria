const fs = require('fs');
const path = require('path');

const dir = 'c:/Users/radek/OneDrive/Plocha/Nexoria';
const files = ['index.html', 'souteze.html', 'registrace.html', 'vysledky.html', 'partneri.html'];

for (const file of files) {
  const filepath = path.join(dir, file);
  let content = fs.readFileSync(filepath, 'utf8');
  
  // Update Navbar
  if (!content.includes('<a href="o-nas.html" class="nav-link">O nás</a>')) {
    content = content.replace(
      '<li><a href="souteze.html" class="nav-link">Soutěže</a></li>',
      '<li><a href="o-nas.html" class="nav-link">O nás</a></li>\n        <li><a href="souteze.html" class="nav-link">Soutěže</a></li>'
    );
  }
  
  // Update Navbar Active state (just in case) - not needed since we only want active on o-nas.html
  // But wait, what if souteze.html has active state? It already does.
  if (file === 'souteze.html') {
    content = content.replace(
      '<li><a href="o-nas.html" class="nav-link">O nás</a></li>\n        <li><a href="souteze.html" class="nav-link active">Soutěže</a></li>',
      '<li><a href="o-nas.html" class="nav-link">O nás</a></li>\n        <li><a href="souteze.html" class="nav-link active">Soutěže</a></li>'
    );
  }

  // Update Footer
  if (!content.includes('<li><a href="o-nas.html" class="footer-link">O nás</a></li>')) {
    content = content.replace(
      '<li><a href="souteze.html" class="footer-link">Soutěže</a></li>',
      '<li><a href="o-nas.html" class="footer-link">O nás</a></li>\n            <li><a href="souteze.html" class="footer-link">Soutěže</a></li>'
    );
  }
  
  fs.writeFileSync(filepath, content);
}
console.log('Nav and Footer updated');
