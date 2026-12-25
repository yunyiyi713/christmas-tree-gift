import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const rootDir = process.cwd();
const htmlPath = path.join(rootDir, 'index.html');
const readmePath = path.join(rootDir, 'README.md');

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

assert(fs.existsSync(htmlPath), '缺少 index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
assert(html.length > 1000, 'index.html 内容异常过短');
assert(html.includes('window.CHRISTMAS_CONFIG'), 'index.html 缺少 window.CHRISTMAS_CONFIG 配置块');

// 校验所有内联 classic script 语法（跳过 importmap、module 和外部 src 脚本）
const scriptRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
let inlineChecked = 0;
let moduleFound = 0;
let match;

while ((match = scriptRegex.exec(html)) !== null) {
  const attrs = match[1] || '';
  const code = match[2] || '';
  if (/\bsrc\s*=/i.test(attrs)) continue;
  if (/type\s*=\s*["']importmap["']/i.test(attrs)) {
    JSON.parse(code);
    continue;
  }
  if (/type\s*=\s*["']module["']/i.test(attrs)) {
    moduleFound += 1;
    assert(code.trim().length > 0, '检测到空 ES Module 脚本块');
    continue;
  }
  new vm.Script(code, { filename: `index.html#inline-${inlineChecked + 1}` });
  inlineChecked += 1;
}

// 校验 README.md 引用的所有本地截图路径真实存在
assert(fs.existsSync(readmePath), '缺少 README.md');
const readme = fs.readFileSync(readmePath, 'utf8');
const imgMatches = [...readme.matchAll(/(?:!\[[^\]]*\]\(|src=["'])(screenshots\/[^)"']+)/g)];
assert(imgMatches.length > 0, 'README.md 未引用任何截图');

const missingImages = [];
for (const img of imgMatches) {
  const relPath = img[1];
  if (!fs.existsSync(path.join(rootDir, relPath))) {
    missingImages.push(relPath);
  }
}
assert(missingImages.length === 0, `README.md 引用了不存在的截图: ${missingImages.join(', ')}`);

console.log(
  `检查通过: inlineScripts=${inlineChecked}, moduleScripts=${moduleFound}, verifiedImages=${imgMatches.length}`
);
