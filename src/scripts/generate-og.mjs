import { createRequire } from 'node:module';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '../..');
const parentDir = path.resolve(ROOT_DIR, '..');
const candidateBlogDirs = [
  path.join(parentDir, 'blogs.mahinraza.com'),
  ...fs
    .readdirSync(parentDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name.startsWith('blog'))
    .map((d) => path.join(parentDir, d.name)),
];
const BLOG_DIR =
  candidateBlogDirs.find((dir) => fs.existsSync(path.join(dir, 'package.json'))) ??
  candidateBlogDirs[0];

const requireFromBlog = createRequire(path.join(BLOG_DIR, 'package.json'));
const { createCanvas, GlobalFonts } = requireFromBlog('@napi-rs/canvas');

const fontsDir = path.join(BLOG_DIR, 'src', 'fonts');
if (fs.existsSync(fontsDir)) {
  GlobalFonts.loadFontsFromDir(fontsDir);
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

const canvas = createCanvas(1280, 720);
const ctx = canvas.getContext('2d');

// Outer slate backdrop matching blogs.mahinraza.com
ctx.fillStyle = '#0b1120';
ctx.fillRect(0, 0, 1280, 720);

// Subtle dot-grid texture
ctx.fillStyle = '#1e293b';
for (let gx = 24; gx < 1280; gx += 28) {
  for (let gy = 24; gy < 720; gy += 28) {
    ctx.fillRect(gx, gy, 2, 2);
  }
}

// Main elevated dark card
drawRoundedRect(ctx, 44, 44, 1192, 632, 24);
ctx.fillStyle = '#0f172a';
ctx.fill();
ctx.lineWidth = 2;
ctx.strokeStyle = '#1e293b';
ctx.stroke();

// Top teal accent strip clipped to card top
ctx.save();
drawRoundedRect(ctx, 44, 44, 1192, 632, 24);
ctx.clip();
const grad = ctx.createLinearGradient(44, 44, 1236, 44);
grad.addColorStop(0, '#0f766e');
grad.addColorStop(0.5, '#14b8a6');
grad.addColorStop(1, '#06b6d4');
ctx.fillStyle = grad;
ctx.fillRect(44, 44, 1192, 10);
ctx.restore();

// Terminal prompt icon badge (>_ matching favicon.svg)
drawRoundedRect(ctx, 96, 96, 68, 68, 16);
ctx.fillStyle = 'rgba(20, 184, 166, 0.14)';
ctx.fill();
ctx.lineWidth = 2;
ctx.strokeStyle = 'rgba(45, 212, 191, 0.35)';
ctx.stroke();

ctx.strokeStyle = '#2dd4bf';
ctx.lineWidth = 6;
ctx.lineCap = 'round';
ctx.lineJoin = 'round';
ctx.beginPath();
ctx.moveTo(114, 118);
ctx.lineTo(128, 130);
ctx.lineTo(114, 142);
ctx.stroke();

ctx.strokeStyle = '#f8fafc';
ctx.beginPath();
ctx.moveTo(134, 142);
ctx.lineTo(147, 142);
ctx.stroke();

// Identity
ctx.fillStyle = '#f8fafc';
ctx.font = '700 30px "Poppins", sans-serif';
ctx.textBaseline = 'top';
ctx.fillText('Mahin Raza', 184, 98);

ctx.fillStyle = '#2dd4bf';
ctx.font = '700 20px "Poppins", sans-serif';
ctx.fillText('DEVOPS & CLOUD ENGINEER  ·  ~/PORTFOLIO', 184, 136);

// Hero Title
ctx.fillStyle = '#f8fafc';
ctx.font = '700 54px "Poppins", sans-serif';
ctx.fillText('Cloud Infrastructure, Kubernetes,', 96, 240);
ctx.fillStyle = '#2dd4bf';
ctx.fillText('Automation & Site Reliability', 96, 316);

ctx.fillStyle = '#94a3b8';
ctx.font = '700 24px "Poppins", sans-serif';
ctx.fillText('AWS · GCP · Kubernetes · Terraform · OpenTelemetry · Prometheus · Linux', 96, 412);

// Bottom divider inside card
ctx.strokeStyle = '#1e293b';
ctx.lineWidth = 2;
ctx.beginPath();
ctx.moveTo(96, 578);
ctx.lineTo(1184, 578);
ctx.stroke();

// Footer metadata
ctx.fillStyle = '#cbd5e1';
ctx.font = '700 22px "Poppins", sans-serif';
ctx.fillText('mahinraza.com', 96, 604);

ctx.fillStyle = '#2dd4bf';
ctx.font = '700 22px "Poppins", sans-serif';
const handle = 'blogs.mahinraza.com  ·  @Mahin556';
const handleWidth = ctx.measureText(handle).width;
ctx.fillText(handle, 1184 - handleWidth, 604);

const outPath = path.join(ROOT_DIR, 'public', 'og-default.png');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, canvas.toBuffer('image/png'));
console.log(`Generated ${outPath}`);
