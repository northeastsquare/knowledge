// 把页面里的 \( \) 和 \[ \] 公式用本地 KaTeX 预渲染成 HTML+MathML，离线也能显示。
// 用法：node scripts/render-katex.cjs 页面.html
// 只处理工具栏（kb-tools）之前的正文；已渲染的公式不含分隔符，可重复运行。
const fs = require('fs');
const path = require('path');
const katex = require(path.join(__dirname, '..', 'assets', 'katex', 'katex.min.js'));
const file = process.argv[2];
let html = fs.readFileSync(file, 'utf8');
let cut = html.indexOf('<div class="kb-tools"');
if (cut < 0) cut = html.indexOf('<script');
let head = html.slice(0, cut), tail = html.slice(cut);
const dec = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const opts = d => ({ displayMode: d, output: 'htmlAndMathml', throwOnError: true, strict: 'error' });
let n = 0;
head = head.replace(/\\\[([\s\S]+?)\\\]/g, (_, t) => { n++; return katex.renderToString(dec(t.trim()), opts(true)); });
head = head.replace(/\\\(([\s\S]+?)\\\)/g, (_, t) => { n++; return '<span class="tex">' + katex.renderToString(dec(t.trim()), opts(false)) + '</span>'; });
fs.writeFileSync(file, head + tail);
console.log('rendered', n);
