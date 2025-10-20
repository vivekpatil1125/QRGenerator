const textInput = document.getElementById('textInput');
const genBtn = document.getElementById('genBtn');
const clearBtn = document.getElementById('clearBtn');
const qrImg = document.getElementById('qrImg');
const sizeSelect = document.getElementById('sizeSelect');
const colorInput = document.getElementById('colorInput');
const downloadBtn = document.getElementById('downloadBtn');
const copyUrlBtn = document.getElementById('copyUrlBtn');
const generatedUrl = document.getElementById('generatedUrl');
const metaSize = document.getElementById('metaSize');
const metaColor = document.getElementById('metaColor');
const modeToggle = document.getElementById('modeToggle');
const body = document.body;

function buildQrUrl(text, size, color) {
  const base = 'https://api.qrserver.com/v1/create-qr-code/';
  const params = new URLSearchParams();
  params.set('data', text);
  params.set('size', size + 'x' + size);
  if (color) params.set('color', color.replace('#', ''));
  params.set('format', 'png');
  return base + '?' + params.toString();
}

function generate() {
  const text = textInput.value.trim();
  if (!text) {
    alert('Please enter text or URL');
    return;
  }
  const size = sizeSelect.value;
  const color = colorInput.value;
  const url = buildQrUrl(text, size, color);
  qrImg.src = url;
  generatedUrl.innerHTML = `<a href="${url}" target="_blank">${url}</a>`;
  metaSize.textContent = size + '×' + size;
  metaColor.textContent = color.toUpperCase();
}

async function downloadPNG() {
  const src = qrImg.src;
  if (!src) return alert('No QR to download');
  try {
    const resp = await fetch(src);
    const blob = await resp.blob();
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = 'qr-code.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(blobUrl);
  } catch (err) {
    alert('Download failed');
  }
}

async function copyImageUrl() {
  const src = qrImg.src;
  if (!src) return alert('No QR yet');
  await navigator.clipboard.writeText(src);
  copyUrlBtn.textContent = 'Copied!';
  setTimeout(() => (copyUrlBtn.textContent = 'Copy Image URL'), 1000);
}

clearBtn.addEventListener('click', () => {
  textInput.value = '';
  qrImg.src =
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg'><text x='10' y='20'>No QR yet</text></svg>";
  generatedUrl.innerHTML = '';
  metaSize.textContent = '—';
  metaColor.textContent = '—';
});

genBtn.addEventListener('click', generate);
downloadBtn.addEventListener('click', downloadPNG);
copyUrlBtn.addEventListener('click', copyImageUrl);
textInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') generate();
});

// Theme toggle
modeToggle.addEventListener('click', () => {
  const current = body.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';
  body.setAttribute('data-theme', next);
  modeToggle.textContent = next === 'dark' ? '🌙 Dark Mode' : '🌞 Light Mode';
});

generate();
