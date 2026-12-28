// 修改 src/ 之後執行：node build.mjs，會重新產生 index.html（不需要安裝任何套件）
import fs from 'node:fs';
const at = p => new URL(p, import.meta.url);
const read = p => fs.readFileSync(at(p), 'utf8');
const data = p => 'data:text/javascript;base64,' + fs.readFileSync(at(p)).toString('base64');
const parts = fs.readdirSync(at('src/')).sort().map(f => read('src/' + f));
const fx = data('vendor/postfx.js');
const imports = { three: data('vendor/three.module.min.js') };
for (const n of ['EffectComposer', 'RenderPass', 'UnrealBloomPass', 'OutputPass']) imports[`three/addons/postprocessing/${n}.js`] = fx;
const html = (parts.join('') + '</script>\n</body>\n</html>\n')
  .replace(/<script type="importmap">.*?<\/script>/s, () => `<script type="importmap">${JSON.stringify({ imports })}</script>`);
fs.writeFileSync(at('index.html'), html);
console.log('index.html', (html.length / 1e6).toFixed(2), 'MB');
