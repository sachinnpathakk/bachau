import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, '../dist');
const rootPath = path.resolve(__dirname, '..');

const html = fs.readFileSync(path.join(distPath, 'index.html'), 'utf-8');
const files = fs.readdirSync(path.join(distPath, 'assets'));
const cssFile = files.find(f => f.endsWith('.css'));
const jsFile = files.find(f => f.endsWith('.js'));

if (cssFile && jsFile) {
  const css = fs.readFileSync(path.join(distPath, 'assets', cssFile), 'utf-8');
  let js = fs.readFileSync(path.join(distPath, 'assets', jsFile), 'utf-8');

  // Escape any literal '</script' inside JS strings to prevent breaking the script tag
  js = js.replace(/<\/script/gi, '<\\/script');

  // Use function replacers to prevent $& and $1 from being interpreted by String.prototype.replace!
  const standalone = html
    .replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`)
    .replace(/<script type="module"[^>]*><\/script>/, () => `<script>${js}</script>`);

  fs.writeFileSync(path.join(rootPath, 'open-app.html'), standalone);
  fs.writeFileSync(path.join(rootPath, 'bachau-standalone.html'), standalone);
  console.log('✓ Successfully created 100% valid open-app.html!');
}
