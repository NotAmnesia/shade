const paletteEl = document.getElementById('palette');
const generateBtn = document.getElementById('generate');
const exportBtn = document.getElementById('export');

function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = n => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

function generatePalette() {
  const baseHue = Math.floor(Math.random() * 360);
  const colors = [];

  // Create a harmonious set biased toward saturated, dark-friendly colors
  for (let i = 0; i < 5; i++) {
    const hue = (baseHue + i * 28) % 360;
    const sat = 65 + Math.random() * 25;
    const light = 45 + Math.random() * 25;
    colors.push(hslToHex(hue, sat, light));
  }

  render(colors);
  return colors;
}

let currentColors = [];

function render(colors) {
  currentColors = colors;
  paletteEl.innerHTML = '';
  colors.forEach(hex => {
    const div = document.createElement('div');
    div.className = 'swatch';
    div.style.background = hex;
    div.innerHTML = `<span>${hex}</span>`;
    div.title = 'Click to copy';
    div.addEventListener('click', () => {
      navigator.clipboard.writeText(hex);
      div.querySelector('span').textContent = 'Copied!';
      setTimeout(() => div.querySelector('span').textContent = hex, 900);
    });
    paletteEl.appendChild(div);
  });
}

generateBtn.addEventListener('click', generatePalette);

exportBtn.addEventListener('click', () => {
  const css = currentColors.map((c, i) => `  --color-${i + 1}: ${c};`).join('\n');
  const full = `:root {\n${css}\n}`;
  navigator.clipboard.writeText(full);
  exportBtn.textContent = 'Copied!';
  setTimeout(() => exportBtn.textContent = 'Copy CSS', 1200);
});

// Initial
generatePalette();