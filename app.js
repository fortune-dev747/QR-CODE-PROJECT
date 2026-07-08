// Modal Popup for QR CODE GENERATOR App
const popup = document.getElementById("myModal");

window.addEventListener('load', showPopup);

function showPopup() {
    popup.style.display = "block";
}

function closePopup() {
    popup.style.display = "none";
}

// DOM elements
const dataInput = document.getElementById('data-input');
const charCount = document.getElementById('char-count');
const sizeRange = document.getElementById('size-range');
const sizeValue = document.getElementById('size-value');
const ecLevel = document.getElementById('ec-level');
const fgColor = document.getElementById('fg-color');
const bgColor = document.getElementById('bg-color');
const fgHex = document.getElementById('fg-hex');
const bgHex = document.getElementById('bg-hex');
const generateBtn = document.getElementById('generate-btn');
const downloadBtn = document.getElementById('download-btn');
const canvas = document.getElementById('qr-canvas');
const emptyState = document.getElementById('empty-state');
const scanline = document.getElementById('scanline');

function updateCharCount() {
  charCount.textContent = dataInput.value.length;
}

function updateSizeLabel() {
  sizeValue.textContent = `${sizeRange.value}px`;
}

function updateHexLabels() {
  fgHex.textContent = fgColor.value.toUpperCase();
  bgHex.textContent = bgColor.value.toUpperCase();
}

function playScanline() {
  scanline.classList.remove('active');
  // force reflow so the animation restarts
  void scanline.offsetWidth;
  scanline.classList.add('active');
}

async function generateQR() {
  const text = dataInput.value.trim();
  if (!text) {
    dataInput.focus();
    dataInput.style.borderColor = '#ff4b12';
    setTimeout(() => { dataInput.style.borderColor = ''; }, 600);
    return;
  }

  const size = parseInt(sizeRange.value, 10);

  try {
    await QRCode.toCanvas(canvas, text, {
      width: size,
      margin: 1,
      errorCorrectionLevel: ecLevel.value,
      color: {
        dark: fgColor.value,
        light: bgColor.value
      }
    });

    canvas.hidden = false;
    emptyState.style.display = 'none';
    downloadBtn.disabled = false;
    playScanline();
  } catch (err) {
    console.error('QR generation failed:', err);
  }
}

function downloadQR() {
  const link = document.createElement('a');
  link.download = 'qr-code.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

dataInput.addEventListener('input', updateCharCount);
sizeRange.addEventListener('input', updateSizeLabel);
fgColor.addEventListener('input', updateHexLabels);
bgColor.addEventListener('input', updateHexLabels);
generateBtn.addEventListener('click', generateQR);
downloadBtn.addEventListener('click', downloadQR);

dataInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
    generateQR();
  }
});

updateCharCount();
updateSizeLabel();
updateHexLabels();