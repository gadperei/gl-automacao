// Gera as imagens do site a partir de originais/ e dos sites no ar.
// Uso: node scripts/gerar-imagens.mjs   (precisa do Edge instalado para os prints)
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const FUNDO = { r: 3, g: 17, b: 43 }; // cor de fundo do logo na região da marca

// Recortes (em pixels do arquivo original). Ajuste aqui se trocar a foto ou o logo.
const RECORTE_LOGO = { left: 103, top: 92, width: 176, height: 176 }; // só a marca "GL" com o circuito (quadrado)
const RECORTE_FOTO = { left: 0, top: 60, width: 237, height: 300 }; // rosto inteiro, do cabelo ao queixo
const CINZA_FOTO = { r: 168, g: 164, b: 158 }; // fundo da foto, para completar as laterais

const PRINTS = [
  { arquivo: 'volt-certo.png', url: 'https://site-prestador.gl-automacao.workers.dev/' },
  { arquivo: 'painel-financeiro.png', url: 'https://painel-financeiro-m2fm.vercel.app/' },
];

mkdirSync('src/assets/marca', { recursive: true });
mkdirSync('src/assets/telas', { recursive: true });

await sharp('originais/logo-gl.jpg')
  .extract(RECORTE_LOGO)
  .resize(256, 256)
  .png()
  .toFile('src/assets/marca/logo.png');

await sharp('originais/foto-gabriel.jpg')
  .extract(RECORTE_FOTO)
  .resize(320, 320, { fit: 'contain', background: CINZA_FOTO })
  .jpeg({ quality: 88 })
  .toFile('src/assets/marca/foto.jpg');

const pasta = mkdtempSync(join(tmpdir(), 'gl-prints-'));
for (const p of PRINTS) {
  const bruto = join(pasta, p.arquivo);
  execFileSync(EDGE, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1280,800',
    '--virtual-time-budget=6000', `--screenshot=${bruto}`, p.url,
  ], { stdio: 'ignore' });
  await sharp(bruto).resize(1280, 800, { fit: 'cover', position: 'top' }).png().toFile(`src/assets/telas/${p.arquivo}`);
}
rmSync(pasta, { recursive: true, force: true });

// Prévia do link (WhatsApp, redes): 1200×630
const texto = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs><radialGradient id="g" cx="75%" cy="0%" r="90%"><stop offset="0" stop-color="#14306b"/><stop offset="1" stop-color="#050B1A"/></radialGradient>
  <linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#3FD0FF"/><stop offset=".55" stop-color="#2F7BFF"/><stop offset="1" stop-color="#7A5CFF"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <text x="430" y="250" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="72" fill="#EAF1FF">GL Automação</text>
  <text x="430" y="330" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="48" fill="url(#t)">Seu negócio no automático</text>
  <text x="430" y="400" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#8FA3C7">Sites, chatbots, planilhas e apps</text>
  <text x="430" y="445" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#8FA3C7">para pequenos negócios · Osasco e região</text>
</svg>`;
const logoOg = await sharp('src/assets/marca/logo.png').resize(300, 300).toBuffer();
await sharp(Buffer.from(texto))
  .composite([{ input: logoOg, left: 90, top: 165 }])
  .png()
  .toFile('public/og.png');

console.log('Imagens geradas.');
