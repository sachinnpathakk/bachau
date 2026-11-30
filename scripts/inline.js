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

  // 1. Remove the file:// redirect script so bachau.html does not loop
  let cleanHtml = html.replace(/<script>[\s\S]*?window\.location\.replace[\s\S]*?<\/script>/, '');

  // 2. Remove the module script tag from head
  cleanHtml = cleanHtml.replace(/<script type="module"[^>]*><\/script>/, '');

  // 3. Inline the CSS into head
  cleanHtml = cleanHtml.replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`);

  // 4. Place the bundled JS right before </body> so #root element is guaranteed to exist
  cleanHtml = cleanHtml.replace('</body>', () => `<script>${js}</script>\n  </body>`);

  fs.writeFileSync(path.join(rootPath, 'bachau.html'), cleanHtml);
  console.log('✓ Successfully created 100% standalone bachau.html!');
}
