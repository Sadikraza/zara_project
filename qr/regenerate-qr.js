const QRCode = require('qrcode');
const fs = require('fs');

const url = process.argv[2] || 'http://localhost:3000';
const outputPath = process.argv[3] || './local-preview.svg';

QRCode.toString(url, {
  type: 'svg',
  width: 300,
  margin: 2,
  color: {
    dark: '#111111',
    light: '#FFFFFF',
  },
  errorCorrectionLevel: 'M',
}, (err, svg) => {
  if (err) throw err;

  // Inject ZARA logo text in the center of the QR code
  const logoOverlay = `
  <g transform="translate(150, 150)">
    <rect x="-32" y="-14" width="64" height="28" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="0.5"/>
    <text x="0" y="5" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="3" fill="#111111">ZARA</text>
  </g>`;

  // Insert the logo overlay just before the closing </svg> tag
  const enhancedSvg = svg.replace('</svg>', logoOverlay + '\n</svg>');

  fs.writeFileSync(outputPath, enhancedSvg);
  console.log(`QR code generated: ${outputPath} → ${url}`);
});
