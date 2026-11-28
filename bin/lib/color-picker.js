// Serves the colour picker page on localhost, opens it in the browser and
// resolves with the chosen theme once the page posts it back.
const fs = require('fs');
const http = require('http');
const path = require('path');
const { exec } = require('child_process');

const PALETTES = require('./tailwind-colors.json');
const SHADES = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];
const KEYS = ['primary', 'secondary', 'base'];

const isHex = (value) => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);

// A colour is a Tailwind palette name or a full 50–950 scale of hex values.
function validColor(value) {
  if (typeof value === 'string') return Object.prototype.hasOwnProperty.call(PALETTES, value);
  return value && typeof value === 'object' && SHADES.every((shade) => isHex(value[shade]));
}

function validTheme(theme) {
  return theme && KEYS.every((key) => validColor(theme[key]));
}

function scaleOf(color) {
  return typeof color === 'string' ? PALETTES[color] : color;
}

function openBrowser(url) {
  const command = process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'start ""' : 'xdg-open';
  exec(`${command} "${url}"`, () => {});
}

function pickColors({ appName, defaults }) {
  const initial = appName.trim().charAt(0).toUpperCase();
  const html = fs
    .readFileSync(path.join(__dirname, 'color-picker.html'), 'utf8')
    .replace(/__APP_NAME__/g, appName.replace(/[<>&"]/g, ''))
    .replace(/__INITIAL__/g, initial)
    .replace('__PALETTES__', JSON.stringify(PALETTES))
    .replace('__DEFAULTS__', JSON.stringify(defaults));

  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      if (req.method === 'GET' && (req.url === '/' || req.url.startsWith('/?'))) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end(html);
      }

      if (req.method === 'POST' && req.url === '/apply') {
        let body = '';
        req.on('data', (chunk) => { body += chunk; if (body.length > 100_000) req.destroy(); });
        req.on('end', () => {
          let theme;
          try { theme = JSON.parse(body); } catch { theme = null; }
          if (!validTheme(theme)) {
            res.writeHead(400, { 'Content-Type': 'text/plain' });
            return res.end('invalid theme');
          }
          res.writeHead(200, { 'Content-Type': 'text/plain' });
          res.end('ok');
          server.close();
          resolve(theme);
        });
        return;
      }

      res.writeHead(404);
      res.end();
    });

    server.on('error', reject);
    // Loopback only: nothing outside this machine can post a theme
    server.listen(0, '127.0.0.1', () => {
      const url = `http://127.0.0.1:${server.address().port}/`;
      console.log(`\nPick your colours in the browser: ${url}`);
      console.log('(Waiting for "Use these colours"… Ctrl+C aborts without creating anything.)');
      if (!process.env.CREATE_APP_NO_BROWSER) openBrowser(url);
    });
  });
}

// --colors=primary,secondary,base with Tailwind names or hex values
function parseColorsFlag(value, hexToScale) {
  const parts = (value || '').split(',').map((part) => part.trim());
  if (parts.length !== 3) return null;
  const theme = {};
  KEYS.forEach((key, i) => {
    const part = parts[i];
    theme[key] = /^#?[0-9a-f]{6}$/i.test(part) ? hexToScale(part.replace(/^#?/, '#')) : part;
  });
  return validTheme(theme) ? theme : null;
}

// Same algorithm as the page: the hex is the 500, lighter shades mix toward
// white and darker ones toward black.
function scaleFromHex(hex) {
  const n = parseInt(hex.slice(1), 16);
  const rgb = [n >> 16, (n >> 8) & 255, n & 255];
  const mix = (target, t) => '#' + rgb.map((v, i) => Math.round(v + (target[i] - v) * t).toString(16).padStart(2, '0')).join('');
  const toWhite = { 50: 0.95, 100: 0.89, 200: 0.77, 300: 0.6, 400: 0.33 };
  const toBlack = { 600: 0.14, 700: 0.3, 800: 0.45, 900: 0.58, 950: 0.74 };
  const scale = {};
  for (const shade of SHADES) {
    if (shade === '500') scale[shade] = hex.toLowerCase();
    else if (toWhite[shade]) scale[shade] = mix([255, 255, 255], toWhite[shade]);
    else scale[shade] = mix([0, 0, 0], toBlack[shade]);
  }
  return scale;
}

module.exports = { pickColors, parseColorsFlag, scaleFromHex, scaleOf };
