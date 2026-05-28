const fs = require('fs');

// ─── CONSTANTS ──────────────────────────────────────────────────────────────
const SCREEN_W = 375;
const SCREEN_H = 812;
const GAP = 40;
const PAD_X = 40;
const PAD_Y_TITLE = 90;
const LABEL_H = 30;
const TOTAL_SCREENS = 10;
const CANVAS_W = PAD_X * 2 + TOTAL_SCREENS * SCREEN_W + (TOTAL_SCREENS - 1) * GAP;
const CANVAS_H = PAD_Y_TITLE + SCREEN_H + LABEL_H + 40;

const COLORS = {
  primaryBlack: '#111111',
  white: '#FFFFFF',
  beige: '#D9C6B0',
  softGray: '#F5F5F5',
  sandAccent: '#CBB89D',
  textGray: '#8E8E8E',
  lightGray: '#F0F0F0',
  red: '#E53E3E',
  gold: '#FBBF24',
  green: '#22C55E',
};

const screenX = (i) => PAD_X + i * (SCREEN_W + GAP);
const screenY = PAD_Y_TITLE;

// ─── HELPER: Phone Frame ───────────────────────────────────────────────────
function phoneFrame(id, label) {
  return `
  <g id="${id}" transform="translate(${screenX(screenIndex)}, ${screenY})">
    <!-- Phone Frame -->
    <rect x="0" y="0" width="${SCREEN_W}" height="${SCREEN_H}" rx="42" ry="42" fill="${COLORS.white}" stroke="${COLORS.primaryBlack}" stroke-width="2"/>
    <!-- Dynamic Island -->
    <rect x="${SCREEN_W/2 - 55}" y="10" width="110" height="28" rx="14" fill="${COLORS.primaryBlack}"/>
    <!-- Status Bar -->
    <text x="24" y="54" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="600" fill="${COLORS.primaryBlack}">9:41</text>
    <!-- Signal icons (simplified) -->
    <rect x="${SCREEN_W - 70}" y="44" width="14" height="8" rx="2" fill="none" stroke="${COLORS.primaryBlack}" stroke-width="1"/>
    <rect x="${SCREEN_W - 68}" y="46" width="8" height="4" rx="1" fill="${COLORS.primaryBlack}"/>
    <rect x="${SCREEN_W - 88}" y="46" width="3" height="6" rx="1" fill="${COLORS.primaryBlack}"/>
    <rect x="${SCREEN_W - 83}" y="44" width="3" height="8" rx="1" fill="${COLORS.primaryBlack}"/>
    <rect x="${SCREEN_W - 78}" y="42" width="3" height="10" rx="1" fill="${COLORS.primaryBlack}"/>
    <rect x="${SCREEN_W - 73}" y="40" width="3" height="12" rx="1" fill="${COLORS.primaryBlack}"/>
    <!-- Home Indicator -->
    <rect x="${SCREEN_W/2 - 60}" y="${SCREEN_H - 18}" width="120" height="4" rx="2" fill="${COLORS.primaryBlack}"/>
    <!-- Screen Label -->
    <text x="${SCREEN_W/2}" y="${SCREEN_H + 22}" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="13" font-weight="600" fill="${COLORS.primaryBlack}">${label}</text>`;
}

let screenIndex = 0;

// ─── SCREEN 1: SPLASH ──────────────────────────────────────────────────────
function splashScreen() {
  screenIndex = 0;
  return phoneFrame('screen-01-splash', 'Splash Screen') + `
    <!-- Content: Splash Screen -->
    <rect x="1" y="62" width="${SCREEN_W-2}" height="${SCREEN_H-63}" fill="${COLORS.white}"/>
    <!-- ZARA Logo -->
    <text x="${SCREEN_W/2}" y="370" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="48" font-weight="700" letter-spacing="12" fill="${COLORS.primaryBlack}">ZARA</text>
    <!-- Subtitle -->
    <text x="${SCREEN_W/2}" y="400" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="300" letter-spacing="4" fill="${COLORS.textGray}">FASHION REDEFINED</text>
    <!-- Loading Bar Background -->
    <rect x="${SCREEN_W/2 - 60}" y="440" width="120" height="2" rx="1" fill="${COLORS.lightGray}"/>
    <!-- Loading Bar Progress -->
    <rect x="${SCREEN_W/2 - 60}" y="440" width="72" height="2" rx="1" fill="${COLORS.primaryBlack}"/>
  </g>`;
}

// ─── SCREEN 2: HOME ────────────────────────────────────────────────────────
function homeScreen() {
  screenIndex = 1;
  return phoneFrame('screen-02-home', 'Home Screen') + `
    <!-- Content: Home Screen -->
    <g clip-path="url(#clip-home)">
    <rect x="1" y="62" width="${SCREEN_W-2}" height="${SCREEN_H-63}" fill="${COLORS.white}"/>
    <!-- Search Bar -->
    <rect x="16" y="68" width="${SCREEN_W-32}" height="40" rx="20" fill="${COLORS.softGray}"/>
    <circle cx="38" cy="88" r="8" fill="none" stroke="#999" stroke-width="1.5"/>
    <line x1="44" y1="94" x2="48" y2="98" stroke="#999" stroke-width="1.5"/>
    <text x="56" y="92" font-family="Poppins, Arial, sans-serif" font-size="13" fill="#999">Search for products...</text>
    <!-- Hero Banner -->
    <rect x="16" y="118" width="${SCREEN_W-32}" height="180" rx="16" fill="${COLORS.beige}"/>
    <rect x="16" y="118" width="${SCREEN_W-32}" height="180" rx="16" fill="url(#heroGrad)" opacity="0.5"/>
    <text x="40" y="190" font-family="Poppins, Arial, sans-serif" font-size="22" font-weight="600" fill="${COLORS.white}">Discover Modern</text>
    <text x="40" y="216" font-family="Poppins, Arial, sans-serif" font-size="22" font-weight="600" fill="${COLORS.white}">Fashion</text>
    <text x="40" y="238" font-family="Poppins, Arial, sans-serif" font-size="11" fill="rgba(255,255,255,0.8)">Curated styles for the season</text>
    <rect x="40" y="252" width="90" height="30" rx="15" fill="${COLORS.white}"/>
    <text x="85" y="272" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="600" fill="${COLORS.primaryBlack}">Shop Now</text>
    <!-- Categories -->
    <text x="16" y="326" font-family="Poppins, Arial, sans-serif" font-size="16" font-weight="600" fill="${COLORS.primaryBlack}">Categories</text>
    <circle cx="56" cy="370" r="32" fill="${COLORS.softGray}" stroke="${COLORS.lightGray}" stroke-width="2"/>
    <circle cx="140" cy="370" r="32" fill="${COLORS.softGray}" stroke="${COLORS.lightGray}" stroke-width="2"/>
    <circle cx="224" cy="370" r="32" fill="${COLORS.softGray}" stroke="${COLORS.lightGray}" stroke-width="2"/>
    <circle cx="308" cy="370" r="32" fill="${COLORS.softGray}" stroke="${COLORS.lightGray}" stroke-width="2"/>
    <text x="56" y="414" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Women</text>
    <text x="140" y="414" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Men</text>
    <text x="224" y="414" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Kids</text>
    <text x="308" y="414" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.red}">Sale</text>
    <!-- Trending Now -->
    <text x="16" y="452" font-family="Poppins, Arial, sans-serif" font-size="16" font-weight="600" fill="${COLORS.primaryBlack}">Trending Now</text>
    <rect x="16" y="466" width="130" height="170" rx="12" fill="${COLORS.softGray}"/>
    <rect x="156" y="466" width="130" height="170" rx="12" fill="${COLORS.softGray}"/>
    <rect x="296" y="466" width="65" height="170" rx="12" fill="${COLORS.softGray}"/>
    <rect x="16" y="466" width="130" height="110" rx="12" fill="${COLORS.beige}" opacity="0.5"/>
    <rect x="156" y="466" width="130" height="110" rx="12" fill="${COLORS.sandAccent}" opacity="0.4"/>
    <rect x="296" y="466" width="65" height="110" rx="12" fill="${COLORS.beige}" opacity="0.6"/>
    <rect x="24" y="474" width="40" height="16" rx="4" fill="${COLORS.primaryBlack}"/>
    <text x="44" y="486" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="8" font-weight="600" fill="${COLORS.white}">NEW</text>
    <text x="24" y="596" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Oversized Blazer</text>
    <text x="24" y="612" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="600" fill="${COLORS.primaryBlack}">₹4,990</text>
    <text x="164" y="596" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Silk Midi Dress</text>
    <text x="164" y="612" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="600" fill="${COLORS.primaryBlack}">₹5,990</text>
    <!-- Recommended -->
    <text x="16" y="656" font-family="Poppins, Arial, sans-serif" font-size="16" font-weight="600" fill="${COLORS.primaryBlack}">Recommended</text>
    <rect x="16" y="670" width="130" height="80" rx="12" fill="${COLORS.softGray}"/>
    <rect x="156" y="670" width="130" height="80" rx="12" fill="${COLORS.softGray}"/>
    </g>
    <!-- Bottom Nav -->
    <rect x="1" y="${SCREEN_H-73}" width="${SCREEN_W-2}" height="72" fill="${COLORS.white}" stroke="${COLORS.lightGray}" stroke-width="1"/>
    <line x1="1" y1="${SCREEN_H-73}" x2="${SCREEN_W-1}" y2="${SCREEN_H-73}" stroke="${COLORS.lightGray}" stroke-width="1"/>
    <!-- Home icon (active) -->
    <path d="M75 ${SCREEN_H-50} L82 ${SCREEN_H-57} L89 ${SCREEN_H-50} L89 ${SCREEN_H-40} L85 ${SCREEN_H-40} L85 ${SCREEN_H-46} L79 ${SCREEN_H-46} L79 ${SCREEN_H-40} L75 ${SCREEN_H-40} Z" fill="none" stroke="${COLORS.primaryBlack}" stroke-width="1.5"/>
    <text x="82" y="${SCREEN_H-30}" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="9" font-weight="600" fill="${COLORS.primaryBlack}">Home</text>
    <!-- Search icon -->
    <circle cx="160" cy="${SCREEN_H-49}" r="7" fill="none" stroke="#AAA" stroke-width="1.5"/>
    <line x1="165" y1="${SCREEN_H-44}" x2="169" y2="${SCREEN_H-40}" stroke="#AAA" stroke-width="1.5"/>
    <text x="160" y="${SCREEN_H-30}" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="9" fill="#AAA">Search</text>
    <!-- Bag icon -->
    <path d="M232 ${SCREEN_H-56} L228 ${SCREEN_H-52} L228 ${SCREEN_H-40} L248 ${SCREEN_H-40} L248 ${SCREEN_H-52} L244 ${SCREEN_H-56} Z" fill="none" stroke="#AAA" stroke-width="1.5"/>
    <path d="M234 ${SCREEN_H-56} Q238 ${SCREEN_H-64} 242 ${SCREEN_H-56}" fill="none" stroke="#AAA" stroke-width="1.5"/>
    <text x="238" y="${SCREEN_H-30}" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="9" fill="#AAA">Cart</text>
    <!-- User icon -->
    <circle cx="315" cy="${SCREEN_H-50}" r="6" fill="none" stroke="#AAA" stroke-width="1.5"/>
    <path d="M305 ${SCREEN_H-38} Q310 ${SCREEN_H-44} 315 ${SCREEN_H-44} Q320 ${SCREEN_H-44} 325 ${SCREEN_H-38}" fill="none" stroke="#AAA" stroke-width="1.5"/>
    <text x="315" y="${SCREEN_H-30}" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="9" fill="#AAA">Profile</text>
  </g>`;
}

// ─── SCREEN 3: SEARCH ──────────────────────────────────────────────────────
function searchScreen() {
  screenIndex = 2;
  return phoneFrame('screen-03-search', 'Search Screen') + `
    <!-- Content: Search Screen -->
    <rect x="1" y="62" width="${SCREEN_W-2}" height="${SCREEN_H-63}" fill="${COLORS.white}"/>
    <!-- Search Input -->
    <rect x="16" y="68" width="${SCREEN_W-32}" height="44" rx="12" fill="${COLORS.white}" stroke="${COLORS.primaryBlack}" stroke-width="1.5"/>
    <circle cx="38" cy="90" r="7" fill="none" stroke="${COLORS.primaryBlack}" stroke-width="1.5"/>
    <line x1="43" y1="95" x2="47" y2="99" stroke="${COLORS.primaryBlack}" stroke-width="1.5"/>
    <text x="56" y="94" font-family="Poppins, Arial, sans-serif" font-size="13" fill="#999">Search for products, brands...</text>
    <!-- Trending Searches -->
    <text x="16" y="140" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="600" fill="${COLORS.primaryBlack}">Trending Searches</text>
    <rect x="16" y="152" width="72" height="32" rx="16" fill="${COLORS.softGray}"/>
    <text x="52" y="173" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Dresses</text>
    <rect x="96" y="152" width="72" height="32" rx="16" fill="${COLORS.softGray}"/>
    <text x="132" y="173" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Blazers</text>
    <rect x="176" y="152" width="60" height="32" rx="16" fill="${COLORS.softGray}"/>
    <text x="206" y="173" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Coats</text>
    <rect x="244" y="152" width="60" height="32" rx="16" fill="${COLORS.softGray}"/>
    <text x="274" y="173" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Denim</text>
    <rect x="16" y="192" width="80" height="32" rx="16" fill="${COLORS.softGray}"/>
    <text x="56" y="213" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Knitwear</text>
    <rect x="104" y="192" width="60" height="32" rx="16" fill="${COLORS.softGray}"/>
    <text x="134" y="213" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Shoes</text>
    <!-- Recent Searches -->
    <text x="16" y="256" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="600" fill="${COLORS.primaryBlack}">Recent Searches</text>
    <circle cx="30" cy="282" r="6" fill="none" stroke="#999" stroke-width="1.2"/>
    <line x1="34" y1="286" x2="36" y2="288" stroke="#999" stroke-width="1.2"/>
    <text x="44" y="286" font-family="Poppins, Arial, sans-serif" font-size="13" fill="#555">Oversized Blazer</text>
    <line x1="16" y1="300" x2="${SCREEN_W-16}" y2="300" stroke="${COLORS.softGray}" stroke-width="1"/>
    <circle cx="30" cy="318" r="6" fill="none" stroke="#999" stroke-width="1.2"/>
    <line x1="34" y1="322" x2="36" y2="324" stroke="#999" stroke-width="1.2"/>
    <text x="44" y="322" font-family="Poppins, Arial, sans-serif" font-size="13" fill="#555">Silk Dress</text>
    <line x1="16" y1="336" x2="${SCREEN_W-16}" y2="336" stroke="${COLORS.softGray}" stroke-width="1"/>
    <circle cx="30" cy="354" r="6" fill="none" stroke="#999" stroke-width="1.2"/>
    <line x1="34" y1="358" x2="36" y2="360" stroke="#999" stroke-width="1.2"/>
    <text x="44" y="358" font-family="Poppins, Arial, sans-serif" font-size="13" fill="#555">Wool Coat</text>
    <!-- Quick Filters -->
    <text x="16" y="400" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="600" fill="${COLORS.primaryBlack}">Quick Filters</text>
    <rect x="16" y="412" width="64" height="32" rx="16" fill="${COLORS.primaryBlack}"/>
    <text x="48" y="433" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.white}">Women</text>
    <rect x="88" y="412" width="52" height="32" rx="16" fill="${COLORS.softGray}"/>
    <text x="114" y="433" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Men</text>
    <rect x="148" y="412" width="90" height="32" rx="16" fill="${COLORS.softGray}"/>
    <text x="193" y="433" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Under ₹5000</text>
    <rect x="246" y="412" width="90" height="32" rx="16" fill="${COLORS.softGray}"/>
    <text x="291" y="433" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">New Arrivals</text>
    <rect x="16" y="452" width="54" height="32" rx="16" fill="${COLORS.softGray}"/>
    <text x="43" y="473" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Sale</text>
  </g>`;
}

// ─── SCREEN 4: PRODUCT LISTING ─────────────────────────────────────────────
function listingScreen() {
  screenIndex = 3;
  return phoneFrame('screen-04-listing', 'Product Listing') + `
    <!-- Content: Product Listing -->
    <rect x="1" y="62" width="${SCREEN_W-2}" height="${SCREEN_H-63}" fill="${COLORS.white}"/>
    <!-- Header -->
    <path d="M24 82 L16 90 L24 98" fill="none" stroke="${COLORS.primaryBlack}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="16" y1="90" x2="34" y2="90" stroke="${COLORS.primaryBlack}" stroke-width="2" stroke-linecap="round"/>
    <text x="44" y="94" font-family="Poppins, Arial, sans-serif" font-size="16" font-weight="600" fill="${COLORS.primaryBlack}">Women's Collection</text>
    <line x1="1" y1="108" x2="${SCREEN_W-1}" y2="108" stroke="${COLORS.lightGray}" stroke-width="1"/>
    <!-- Filter/Sort Bar -->
    <rect x="16" y="116" width="80" height="30" rx="15" fill="${COLORS.white}" stroke="#E0E0E0" stroke-width="1"/>
    <polygon points="32,128 24,136 40,136" fill="none" stroke="${COLORS.primaryBlack}" stroke-width="1.2"/>
    <text x="48" y="135" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Filter</text>
    <rect x="104" y="116" width="68" height="30" rx="15" fill="${COLORS.white}" stroke="#E0E0E0" stroke-width="1"/>
    <text x="120" y="135" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Sort</text>
    <text x="${SCREEN_W-50}" y="135" font-family="Poppins, Arial, sans-serif" font-size="10" fill="#999">8 items</text>
    <line x1="1" y1="154" x2="${SCREEN_W-1}" y2="154" stroke="${COLORS.lightGray}" stroke-width="1"/>
    <!-- Product Grid (2 columns) -->
    <!-- Row 1 -->
    <rect x="16" y="166" width="170" height="220" rx="12" fill="${COLORS.beige}" opacity="0.4"/>
    <rect x="189" y="166" width="170" height="220" rx="12" fill="${COLORS.sandAccent}" opacity="0.3"/>
    <!-- Badge NEW -->
    <rect x="24" y="174" width="34" height="16" rx="4" fill="${COLORS.primaryBlack}"/>
    <text x="41" y="186" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="8" font-weight="600" fill="${COLORS.white}">NEW</text>
    <!-- Heart icon -->
    <path d="M336 184 C334 178 326 178 326 184 C326 190 336 196 336 196 C336 196 346 190 346 184 C346 178 338 178 336 184" fill="none" stroke="#999" stroke-width="1.2"/>
    <!-- Product names -->
    <text x="16" y="404" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Oversized Blazer</text>
    <text x="16" y="420" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="600" fill="${COLORS.primaryBlack}">₹4,990</text>
    <text x="75" y="420" font-family="Poppins, Arial, sans-serif" font-size="9" fill="#999" text-decoration="line-through">₹6,990</text>
    <text x="189" y="404" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Silk Midi Dress</text>
    <text x="189" y="420" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="600" fill="${COLORS.primaryBlack}">₹5,990</text>
    <!-- Row 2 -->
    <rect x="16" y="434" width="170" height="220" rx="12" fill="${COLORS.beige}" opacity="0.5"/>
    <rect x="189" y="434" width="170" height="220" rx="12" fill="${COLORS.softGray}"/>
    <rect x="24" y="442" width="30" height="16" rx="4" fill="${COLORS.red}"/>
    <text x="39" y="454" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="8" font-weight="600" fill="${COLORS.white}">-25%</text>
    <text x="16" y="672" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Wool Blend Coat</text>
    <text x="16" y="688" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="600" fill="${COLORS.primaryBlack}">₹8,990</text>
    <text x="72" y="688" font-family="Poppins, Arial, sans-serif" font-size="9" fill="#999" text-decoration="line-through">₹11,990</text>
    <text x="189" y="672" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="500" fill="${COLORS.primaryBlack}">Cashmere Knit</text>
    <text x="189" y="688" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="600" fill="${COLORS.primaryBlack}">₹3,490</text>
  </g>`;
}

// ─── SCREEN 5: PRODUCT DETAIL ──────────────────────────────────────────────
function productDetailScreen() {
  screenIndex = 4;
  return phoneFrame('screen-05-product-detail', 'Product Detail') + `
    <!-- Content: Product Detail -->
    <rect x="1" y="62" width="${SCREEN_W-2}" height="${SCREEN_H-63}" fill="${COLORS.white}"/>
    <!-- Back & Heart -->
    <circle cx="32" cy="82" r="18" fill="${COLORS.softGray}"/>
    <path d="M38 82 L28 82 M32 76 L24 82 L32 90" fill="none" stroke="${COLORS.primaryBlack}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${SCREEN_W-32}" cy="82" r="18" fill="${COLORS.softGray}"/>
    <path d="${SCREEN_W-32} 76 C${SCREEN_W-36} 72 ${SCREEN_W-40} 72 ${SCREEN_W-40} 78 C${SCREEN_W-40} 84 ${SCREEN_W-32} 90 ${SCREEN_W-32} 90 C${SCREEN_W-32} 90 ${SCREEN_W-24} 84 ${SCREEN_W-24} 78 C${SCREEN_W-24} 72 ${SCREEN_W-28} 72 ${SCREEN_W-32} 76" fill="none" stroke="${COLORS.primaryBlack}" stroke-width="1.2"/>
    <!-- Product Image -->
    <rect x="0" y="104" width="${SCREEN_W}" height="340" fill="${COLORS.beige}" opacity="0.4"/>
    <text x="${SCREEN_W/2}" y="270" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="40" font-weight="300" fill="#CCC">IMG</text>
    <!-- Dots -->
    <rect x="${SCREEN_W/2-10}" y="452" width="20" height="6" rx="3" fill="${COLORS.primaryBlack}"/>
    <circle cx="${SCREEN_W/2+16}" cy="455" r="3" fill="#DDD"/>
    <circle cx="${SCREEN_W/2+28}" cy="455" r="3" fill="#DDD"/>
    <!-- Title & Price -->
    <text x="16" y="490" font-family="Poppins, Arial, sans-serif" font-size="20" font-weight="600" fill="${COLORS.primaryBlack}">Oversized Blazer</text>
    <text x="16" y="516" font-family="Poppins, Arial, sans-serif" font-size="18" font-weight="700" fill="${COLORS.primaryBlack}">₹4,990</text>
    <text x="100" y="516" font-family="Poppins, Arial, sans-serif" font-size="13" fill="#999" text-decoration="line-through">₹6,990</text>
    <text x="162" y="516" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="600" fill="${COLORS.red}">29% OFF</text>
    <!-- Stars -->
    <text x="16" y="540" font-family="Poppins, Arial, sans-serif" font-size="12" fill="#999">★★★★☆ 4.5 (128 reviews)</text>
    <!-- Select Color -->
    <text x="16" y="572" font-family="Poppins, Arial, sans-serif" font-size="13" font-weight="600" fill="${COLORS.primaryBlack}">Select Color</text>
    <circle cx="32" cy="592" r="14" fill="${COLORS.primaryBlack}" stroke="${COLORS.primaryBlack}" stroke-width="2.5"/>
    <circle cx="62" cy="592" r="14" fill="#8B7355" stroke="#E0E0E0" stroke-width="2.5"/>
    <circle cx="92" cy="592" r="14" fill="${COLORS.softGray}" stroke="#E0E0E0" stroke-width="2.5"/>
    <!-- Select Size -->
    <text x="16" y="630" font-family="Poppins, Arial, sans-serif" font-size="13" font-weight="600" fill="${COLORS.primaryBlack}">Select Size</text>
    <rect x="16" y="642" width="44" height="44" rx="10" fill="${COLORS.softGray}" stroke="#E0E0E0" stroke-width="1"/>
    <text x="38" y="669" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="500" fill="${COLORS.primaryBlack}">XS</text>
    <rect x="68" y="642" width="44" height="44" rx="10" fill="${COLORS.primaryBlack}"/>
    <text x="90" y="669" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="500" fill="${COLORS.white}">S</text>
    <rect x="120" y="642" width="44" height="44" rx="10" fill="${COLORS.softGray}" stroke="#E0E0E0" stroke-width="1"/>
    <text x="142" y="669" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="500" fill="${COLORS.primaryBlack}">M</text>
    <rect x="172" y="642" width="44" height="44" rx="10" fill="${COLORS.softGray}" stroke="#E0E0E0" stroke-width="1"/>
    <text x="194" y="669" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="500" fill="${COLORS.primaryBlack}">L</text>
    <!-- ADD TO CART Button -->
    <rect x="16" y="720" width="${SCREEN_W-32}" height="48" rx="24" fill="${COLORS.primaryBlack}"/>
    <text x="${SCREEN_W/2}" y="749" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="600" fill="${COLORS.white}">ADD TO CART</text>
  </g>`;
}

// ─── SCREEN 6: CART ────────────────────────────────────────────────────────
function cartScreen() {
  screenIndex = 5;
  return phoneFrame('screen-06-cart', 'Cart Screen') + `
    <!-- Content: Cart Screen -->
    <rect x="1" y="62" width="${SCREEN_W-2}" height="${SCREEN_H-63}" fill="${COLORS.white}"/>
    <!-- Header -->
    <text x="${SCREEN_W/2}" y="90" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="18" font-weight="600" fill="${COLORS.primaryBlack}">My Cart</text>
    <text x="${SCREEN_W/2}" y="108" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="12" fill="#999">2 items</text>
    <!-- Cart Item 1 -->
    <rect x="16" y="120" width="343" height="120" rx="12" fill="${COLORS.white}" stroke="${COLORS.lightGray}" stroke-width="1"/>
    <rect x="24" y="128" width="80" height="104" rx="8" fill="${COLORS.beige}" opacity="0.5"/>
    <text x="64" y="184" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="16" fill="#CCC">IMG</text>
    <text x="116" y="148" font-family="Poppins, Arial, sans-serif" font-size="13" font-weight="500" fill="${COLORS.primaryBlack}">Oversized Blazer</text>
    <text x="116" y="166" font-family="Poppins, Arial, sans-serif" font-size="11" fill="#999">Black • S</text>
    <text x="116" y="186" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="600" fill="${COLORS.primaryBlack}">₹4,990</text>
    <!-- Qty controls -->
    <rect x="116" y="196" width="28" height="28" rx="8" fill="${COLORS.softGray}"/>
    <text x="130" y="215" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="14" fill="${COLORS.primaryBlack}">−</text>
    <text x="158" y="214" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="600" fill="${COLORS.primaryBlack}">1</text>
    <rect x="174" y="196" width="28" height="28" rx="8" fill="${COLORS.softGray}"/>
    <text x="188" y="215" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="14" fill="${COLORS.primaryBlack}">+</text>
    <!-- Cart Item 2 -->
    <rect x="16" y="252" width="343" height="120" rx="12" fill="${COLORS.white}" stroke="${COLORS.lightGray}" stroke-width="1"/>
    <rect x="24" y="260" width="80" height="104" rx="8" fill="${COLORS.sandAccent}" opacity="0.4"/>
    <text x="64" y="316" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="16" fill="#CCC">IMG</text>
    <text x="116" y="280" font-family="Poppins, Arial, sans-serif" font-size="13" font-weight="500" fill="${COLORS.primaryBlack}">Silk Midi Dress</text>
    <text x="116" y="298" font-family="Poppins, Arial, sans-serif" font-size="11" fill="#999">White • M</text>
    <text x="116" y="318" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="600" fill="${COLORS.primaryBlack}">₹5,990</text>
    <rect x="116" y="328" width="28" height="28" rx="8" fill="${COLORS.softGray}"/>
    <text x="130" y="347" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="14" fill="${COLORS.primaryBlack}">−</text>
    <text x="158" y="346" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="600" fill="${COLORS.primaryBlack}">1</text>
    <rect x="174" y="328" width="28" height="28" rx="8" fill="${COLORS.softGray}"/>
    <text x="188" y="347" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="14" fill="${COLORS.primaryBlack}">+</text>
    <!-- Coupon -->
    <rect x="16" y="392" width="${SCREEN_W-32}" height="44" rx="10" fill="${COLORS.softGray}"/>
    <text x="32" y="419" font-family="Poppins, Arial, sans-serif" font-size="12" fill="#999">Enter coupon code</text>
    <rect x="${SCREEN_W-96}" y="400" width="72" height="28" rx="14" fill="${COLORS.primaryBlack}"/>
    <text x="${SCREEN_W-60}" y="419" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="600" fill="${COLORS.white}">Apply</text>
    <!-- Price Breakdown -->
    <line x1="16" y1="456" x2="${SCREEN_W-16}" y2="456" stroke="${COLORS.lightGray}" stroke-width="1"/>
    <text x="16" y="480" font-family="Poppins, Arial, sans-serif" font-size="13" fill="#666">Subtotal</text>
    <text x="${SCREEN_W-16}" y="480" text-anchor="end" font-family="Poppins, Arial, sans-serif" font-size="13" fill="${COLORS.primaryBlack}">₹10,980</text>
    <text x="16" y="504" font-family="Poppins, Arial, sans-serif" font-size="13" fill="#666">Discount</text>
    <text x="${SCREEN_W-16}" y="504" text-anchor="end" font-family="Poppins, Arial, sans-serif" font-size="13" fill="${COLORS.green}">-₹500</text>
    <text x="16" y="528" font-family="Poppins, Arial, sans-serif" font-size="13" fill="#666">Delivery</text>
    <text x="${SCREEN_W-16}" y="528" text-anchor="end" font-family="Poppins, Arial, sans-serif" font-size="13" fill="${COLORS.green}">FREE</text>
    <line x1="16" y1="544" x2="${SCREEN_W-16}" y2="544" stroke="${COLORS.primaryBlack}" stroke-width="1.5"/>
    <text x="16" y="568" font-family="Poppins, Arial, sans-serif" font-size="16" font-weight="700" fill="${COLORS.primaryBlack}">Total</text>
    <text x="${SCREEN_W-16}" y="568" text-anchor="end" font-family="Poppins, Arial, sans-serif" font-size="16" font-weight="700" fill="${COLORS.primaryBlack}">₹10,480</text>
    <!-- CHECKOUT Button -->
    <rect x="16" y="600" width="${SCREEN_W-32}" height="52" rx="26" fill="${COLORS.primaryBlack}"/>
    <text x="${SCREEN_W/2}" y="631" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="600" fill="${COLORS.white}">CHECKOUT → ₹10,480</text>
  </g>`;
}

// ─── SCREEN 7: CHECKOUT ────────────────────────────────────────────────────
function checkoutScreen() {
  screenIndex = 6;
  return phoneFrame('screen-07-checkout', 'Checkout Screen') + `
    <!-- Content: Checkout Screen -->
    <rect x="1" y="62" width="${SCREEN_W-2}" height="${SCREEN_H-63}" fill="${COLORS.white}"/>
    <!-- Header -->
    <path d="M24 82 L16 90 L24 98" fill="none" stroke="${COLORS.primaryBlack}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="16" y1="90" x2="34" y2="90" stroke="${COLORS.primaryBlack}" stroke-width="2" stroke-linecap="round"/>
    <text x="44" y="94" font-family="Poppins, Arial, sans-serif" font-size="18" font-weight="600" fill="${COLORS.primaryBlack}">Checkout</text>
    <!-- Progress Stepper -->
    <circle cx="80" cy="130" r="14" fill="${COLORS.primaryBlack}"/>
    <text x="80" y="135" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="10" font-weight="600" fill="${COLORS.white}">1</text>
    <line x1="94" y1="130" x2="150" y2="130" stroke="${COLORS.primaryBlack}" stroke-width="2"/>
    <circle cx="165" cy="130" r="14" fill="${COLORS.softGray}" stroke="${COLORS.primaryBlack}" stroke-width="1.5"/>
    <text x="165" y="135" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="10" font-weight="500" fill="${COLORS.primaryBlack}">2</text>
    <line x1="179" y1="130" x2="235" y2="130" stroke="#E0E0E0" stroke-width="2"/>
    <circle cx="250" cy="130" r="14" fill="${COLORS.softGray}" stroke="#E0E0E0" stroke-width="1.5"/>
    <text x="250" y="135" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="10" fill="#999">3</text>
    <text x="80" y="156" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="9" font-weight="500" fill="${COLORS.primaryBlack}">Address</text>
    <text x="165" y="156" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="9" fill="#999">Delivery</text>
    <text x="250" y="156" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="9" fill="#999">Payment</text>
    <!-- Shipping Address Card -->
    <text x="16" y="184" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="600" fill="${COLORS.primaryBlack}">Shipping Address</text>
    <rect x="16" y="194" width="${SCREEN_W-32}" height="100" rx="12" fill="${COLORS.softGray}" stroke="${COLORS.sandAccent}" stroke-width="1.5"/>
    <circle cx="36" cy="218" r="10" fill="${COLORS.sandAccent}"/>
    <path d="M36 212 C36 210 34 208 32 210 L30 212 L30 216 Q30 220 36 224 Q42 220 42 216 L42 212 L40 210 C38 208 36 210 36 212" fill="none" stroke="${COLORS.white}" stroke-width="1.2"/>
    <text x="52" y="222" font-family="Poppins, Arial, sans-serif" font-size="13" font-weight="600" fill="${COLORS.primaryBlack}">Home</text>
    <text x="${SCREEN_W-32}" y="222" text-anchor="end" font-family="Poppins, Arial, sans-serif" font-size="10" fill="${COLORS.sandAccent}">Default</text>
    <text x="32" y="246" font-family="Poppins, Arial, sans-serif" font-size="11" fill="#666">123 Fashion Street, Bandra West</text>
    <text x="32" y="264" font-family="Poppins, Arial, sans-serif" font-size="11" fill="#666">Mumbai, Maharashtra 400050</text>
    <text x="32" y="282" font-family="Poppins, Arial, sans-serif" font-size="11" fill="#666">+91 98765 43210</text>
    <!-- Delivery Method -->
    <text x="16" y="320" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="600" fill="${COLORS.primaryBlack}">Delivery Method</text>
    <!-- Standard -->
    <rect x="16" y="332" width="${SCREEN_W-32}" height="56" rx="12" fill="${COLORS.white}" stroke="${COLORS.primaryBlack}" stroke-width="1.5"/>
    <circle cx="36" cy="360" r="10" fill="${COLORS.primaryBlack}"/>
    <path d="M32 360 L35 363 L40 357" fill="none" stroke="${COLORS.white}" stroke-width="1.5"/>
    <text x="54" y="354" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="500" fill="${COLORS.primaryBlack}">Standard Delivery</text>
    <text x="54" y="370" font-family="Poppins, Arial, sans-serif" font-size="10" fill="#999">5-7 business days</text>
    <text x="${SCREEN_W-24}" y="362" text-anchor="end" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="600" fill="${COLORS.green}">FREE</text>
    <!-- Express -->
    <rect x="16" y="398" width="${SCREEN_W-32}" height="56" rx="12" fill="${COLORS.white}" stroke="#E0E0E0" stroke-width="1"/>
    <circle cx="36" cy="426" r="10" fill="none" stroke="#E0E0E0" stroke-width="1.5"/>
    <text x="54" y="420" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="500" fill="${COLORS.primaryBlack}">Express Delivery</text>
    <text x="54" y="436" font-family="Poppins, Arial, sans-serif" font-size="10" fill="#999">2-3 business days</text>
    <text x="${SCREEN_W-24}" y="428" text-anchor="end" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="600" fill="${COLORS.primaryBlack}">₹199</text>
    <!-- Order Summary -->
    <text x="16" y="484" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="600" fill="${COLORS.primaryBlack}">Order Summary</text>
    <rect x="16" y="494" width="${SCREEN_W-32}" height="100" rx="12" fill="${COLORS.softGray}"/>
    <text x="32" y="518" font-family="Poppins, Arial, sans-serif" font-size="12" fill="#666">2 items</text>
    <text x="${SCREEN_W-32}" y="518" text-anchor="end" font-family="Poppins, Arial, sans-serif" font-size="12" fill="${COLORS.primaryBlack}">₹10,980</text>
    <text x="32" y="540" font-family="Poppins, Arial, sans-serif" font-size="12" fill="#666">Discount</text>
    <text x="${SCREEN_W-32}" y="540" text-anchor="end" font-family="Poppins, Arial, sans-serif" font-size="12" fill="${COLORS.green}">-₹500</text>
    <text x="32" y="562" font-family="Poppins, Arial, sans-serif" font-size="12" fill="#666">Delivery</text>
    <text x="${SCREEN_W-32}" y="562" text-anchor="end" font-family="Poppins, Arial, sans-serif" font-size="12" fill="${COLORS.green}">FREE</text>
    <line x1="32" y1="572" x2="${SCREEN_W-32}" y2="572" stroke="#DDD" stroke-width="1"/>
    <text x="32" y="588" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="700" fill="${COLORS.primaryBlack}">Total</text>
    <text x="${SCREEN_W-32}" y="588" text-anchor="end" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="700" fill="${COLORS.primaryBlack}">₹10,480</text>
    <!-- Continue Button -->
    <rect x="16" y="620" width="${SCREEN_W-32}" height="52" rx="26" fill="${COLORS.primaryBlack}"/>
    <text x="${SCREEN_W/2}" y="651" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="600" fill="${COLORS.white}">CONTINUE TO PAYMENT</text>
  </g>`;
}

// ─── SCREEN 8: PAYMENT ─────────────────────────────────────────────────────
function paymentScreen() {
  screenIndex = 7;
  return phoneFrame('screen-08-payment', 'Payment Screen') + `
    <!-- Content: Payment Screen -->
    <rect x="1" y="62" width="${SCREEN_W-2}" height="${SCREEN_H-63}" fill="${COLORS.white}"/>
    <!-- Header -->
    <path d="M24 82 L16 90 L24 98" fill="none" stroke="${COLORS.primaryBlack}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="16" y1="90" x2="34" y2="90" stroke="${COLORS.primaryBlack}" stroke-width="2" stroke-linecap="round"/>
    <text x="44" y="94" font-family="Poppins, Arial, sans-serif" font-size="18" font-weight="600" fill="${COLORS.primaryBlack}">Payment</text>
    <!-- UPI Option (selected) -->
    <rect x="16" y="118" width="${SCREEN_W-32}" height="64" rx="12" fill="${COLORS.white}" stroke="${COLORS.primaryBlack}" stroke-width="1.5"/>
    <circle cx="40" cy="150" r="12" fill="${COLORS.primaryBlack}"/>
    <path d="M36 150 L39 153 L45 147" fill="none" stroke="${COLORS.white}" stroke-width="1.5" stroke-linecap="round"/>
    <text x="62" y="144" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="600" fill="${COLORS.primaryBlack}">UPI</text>
    <text x="62" y="162" font-family="Poppins, Arial, sans-serif" font-size="11" fill="#999">Google Pay, PhonePe, Paytm</text>
    <!-- Card Option -->
    <rect x="16" y="192" width="${SCREEN_W-32}" height="64" rx="12" fill="${COLORS.white}" stroke="#E0E0E0" stroke-width="1"/>
    <circle cx="40" cy="224" r="12" fill="none" stroke="#E0E0E0" stroke-width="1.5"/>
    <text x="62" y="218" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="500" fill="${COLORS.primaryBlack}">Credit/Debit Card</text>
    <text x="62" y="236" font-family="Poppins, Arial, sans-serif" font-size="11" fill="#999">Visa, Mastercard, Rupay</text>
    <!-- Wallet Option -->
    <rect x="16" y="266" width="${SCREEN_W-32}" height="64" rx="12" fill="${COLORS.white}" stroke="#E0E0E0" stroke-width="1"/>
    <circle cx="40" cy="298" r="12" fill="none" stroke="#E0E0E0" stroke-width="1.5"/>
    <text x="62" y="292" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="500" fill="${COLORS.primaryBlack}">Wallet</text>
    <text x="62" y="310" font-family="Poppins, Arial, sans-serif" font-size="11" fill="#999">Amazon Pay, Mobikwik</text>
    <!-- COD Option -->
    <rect x="16" y="340" width="${SCREEN_W-32}" height="64" rx="12" fill="${COLORS.white}" stroke="#E0E0E0" stroke-width="1"/>
    <circle cx="40" cy="372" r="12" fill="none" stroke="#E0E0E0" stroke-width="1.5"/>
    <text x="62" y="366" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="500" fill="${COLORS.primaryBlack}">Cash on Delivery</text>
    <text x="62" y="384" font-family="Poppins, Arial, sans-serif" font-size="11" fill="#999">Pay when you receive</text>
    <!-- Security Badge -->
    <rect x="16" y="428" width="${SCREEN_W-32}" height="48" rx="12" fill="${COLORS.softGray}"/>
    <path d="M40 440 L40 460 Q40 468 52 472 Q64 468 64 460 L64 440 Q56 436 52 436 Q48 436 40 440 Z" fill="none" stroke="${COLORS.sandAccent}" stroke-width="1.5"/>
    <path d="M48 454 L52 458 L58 450" fill="none" stroke="${COLORS.sandAccent}" stroke-width="1.5"/>
    <text x="76" y="450" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="600" fill="${COLORS.primaryBlack}">100% Secure Payment</text>
    <text x="76" y="466" font-family="Poppins, Arial, sans-serif" font-size="10" fill="#999">Your payment info is encrypted</text>
    <!-- Total -->
    <line x1="16" y1="500" x2="${SCREEN_W-16}" y2="500" stroke="${COLORS.lightGray}" stroke-width="1"/>
    <text x="16" y="528" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="700" fill="${COLORS.primaryBlack}">Total: ₹10,480</text>
    <!-- PAY Button -->
    <rect x="16" y="552" width="${SCREEN_W-32}" height="52" rx="26" fill="${COLORS.primaryBlack}"/>
    <text x="${SCREEN_W/2}" y="583" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="600" fill="${COLORS.white}">PAY ₹10,480</text>
  </g>`;
}

// ─── SCREEN 9: ORDER SUCCESS ───────────────────────────────────────────────
function orderSuccessScreen() {
  screenIndex = 8;
  return phoneFrame('screen-09-order-success', 'Order Success') + `
    <!-- Content: Order Success -->
    <rect x="1" y="62" width="${SCREEN_W-2}" height="${SCREEN_H-63}" fill="${COLORS.white}"/>
    <!-- Success Check Circle -->
    <circle cx="${SCREEN_W/2}" cy="160" r="44" fill="${COLORS.green}" opacity="0.12"/>
    <circle cx="${SCREEN_W/2}" cy="160" r="32" fill="${COLORS.green}"/>
    <path d="M${SCREEN_W/2-12} 160 L${SCREEN_W/2-4} 168 L${SCREEN_W/2+12} 150" fill="none" stroke="${COLORS.white}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Success Text -->
    <text x="${SCREEN_W/2}" y="220" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="22" font-weight="700" fill="${COLORS.primaryBlack}">Order Placed!</text>
    <text x="${SCREEN_W/2}" y="246" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="13" fill="#999">Your order #ZR-2024-8847 has been</text>
    <text x="${SCREEN_W/2}" y="264" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="13" fill="#999">placed successfully</text>
    <!-- Order Tracking Timeline -->
    <rect x="40" y="290" width="${SCREEN_W-80}" height="200" rx="12" fill="${COLORS.softGray}"/>
    <line x1="64" y1="310" x2="64" y2="470" stroke="${COLORS.sandAccent}" stroke-width="2"/>
    <!-- Step 1: Ordered (active) -->
    <circle cx="64" cy="310" r="8" fill="${COLORS.green}"/>
    <path d="M60 310 L63 313 L69 307" fill="none" stroke="${COLORS.white}" stroke-width="1.5"/>
    <text x="82" y="314" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="600" fill="${COLORS.primaryBlack}">Order Confirmed</text>
    <text x="82" y="330" font-family="Poppins, Arial, sans-serif" font-size="10" fill="#999">Today, 2:30 PM</text>
    <!-- Step 2: Processing -->
    <circle cx="64" cy="362" r="6" fill="${COLORS.sandAccent}"/>
    <text x="82" y="366" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="500" fill="#666">Processing</text>
    <!-- Step 3: Shipped -->
    <circle cx="64" cy="402" r="6" fill="#DDD"/>
    <text x="82" y="406" font-family="Poppins, Arial, sans-serif" font-size="12" fill="#999">Shipped</text>
    <!-- Step 4: Delivered -->
    <circle cx="64" cy="442" r="6" fill="#DDD"/>
    <text x="82" y="446" font-family="Poppins, Arial, sans-serif" font-size="12" fill="#999">Delivered</text>
    <!-- Illustration -->
    <rect x="60" y="510" width="${SCREEN_W-120}" height="80" rx="12" fill="${COLORS.beige}" opacity="0.3"/>
    <text x="${SCREEN_W/2}" y="556" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="28" fill="#CCC">📦</text>
    <!-- Buttons -->
    <rect x="16" y="620" width="${SCREEN_W-32}" height="48" rx="24" fill="${COLORS.primaryBlack}"/>
    <text x="${SCREEN_W/2}" y="649" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="13" font-weight="600" fill="${COLORS.white}">Track Order</text>
    <rect x="16" y="680" width="${SCREEN_W-32}" height="48" rx="24" fill="${COLORS.white}" stroke="${COLORS.primaryBlack}" stroke-width="1.5"/>
    <text x="${SCREEN_W/2}" y="709" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="13" font-weight="600" fill="${COLORS.primaryBlack}">Continue Shopping</text>
  </g>`;
}

// ─── SCREEN 10: PROFILE ────────────────────────────────────────────────────
function profileScreen() {
  screenIndex = 9;
  return phoneFrame('screen-10-profile', 'Profile Screen') + `
    <!-- Content: Profile Screen -->
    <rect x="1" y="62" width="${SCREEN_W-2}" height="${SCREEN_H-63}" fill="${COLORS.white}"/>
    <!-- Header -->
    <text x="${SCREEN_W/2}" y="90" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="18" font-weight="600" fill="${COLORS.primaryBlack}">Profile</text>
    <!-- Avatar -->
    <circle cx="${SCREEN_W/2}" cy="146" r="40" fill="${COLORS.beige}"/>
    <circle cx="${SCREEN_W/2}" cy="146" r="40" fill="#DDD" opacity="0.5"/>
    <circle cx="${SCREEN_W/2}" cy="134" r="12" fill="#BBB"/>
    <path d="M${SCREEN_W/2-20} 160 Q${SCREEN_W/2} 172 ${SCREEN_W/2+20} 160" fill="#BBB"/>
    <!-- Camera icon on avatar -->
    <circle cx="${SCREEN_W/2+28}" cy="174" r="12" fill="${COLORS.primaryBlack}"/>
    <rect x="${SCREEN_W/2+22}" y="170" width="12" height="8" rx="2" fill="none" stroke="${COLORS.white}" stroke-width="1"/>
    <circle cx="${SCREEN_W/2+28}" cy="174" r="3" fill="none" stroke="${COLORS.white}" stroke-width="1"/>
    <!-- Name & Email -->
    <text x="${SCREEN_W/2}" y="210" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="18" font-weight="600" fill="${COLORS.primaryBlack}">Priya Sharma</text>
    <text x="${SCREEN_W/2}" y="230" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="12" fill="#999">priya.sharma@email.com</text>
    <!-- Menu Items -->
    <rect x="16" y="254" width="${SCREEN_W-32}" height="50" rx="12" fill="${COLORS.softGray}"/>
    <rect x="28" y="268" width="20" height="16" rx="2" fill="none" stroke="#666" stroke-width="1.2"/>
    <line x1="28" y1="274" x2="48" y2="274" stroke="#666" stroke-width="1"/>
    <text x="56" y="283" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="500" fill="${COLORS.primaryBlack}">My Orders</text>
    <path d="M${SCREEN_W-36} 277 L${SCREEN_W-30} 283 L${SCREEN_W-24} 277" fill="none" stroke="#CCC" stroke-width="1.5"/>

    <rect x="16" y="312" width="${SCREEN_W-32}" height="50" rx="12" fill="${COLORS.softGray}"/>
    <circle cx="38" cy="337" r="9" fill="none" stroke="#666" stroke-width="1.2"/>
    <path d="M34 337 L38 341 L44 333" fill="none" stroke="#666" stroke-width="1.2"/>
    <text x="56" y="341" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="500" fill="${COLORS.primaryBlack}">My Addresses</text>
    <path d="M${SCREEN_W-36} 337 L${SCREEN_W-30} 343 L${SCREEN_W-24} 337" fill="none" stroke="#CCC" stroke-width="1.5"/>

    <rect x="16" y="370" width="${SCREEN_W-32}" height="50" rx="12" fill="${COLORS.softGray}"/>
    <path d="M38 392 C36 386 30 386 30 392 C30 398 38 402 38 402 C38 402 46 398 46 392 C46 386 40 386 38 392" fill="none" stroke="#666" stroke-width="1.2"/>
    <text x="56" y="399" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="500" fill="${COLORS.primaryBlack}">Wishlist</text>
    <path d="M${SCREEN_W-36} 395 L${SCREEN_W-30} 401 L${SCREEN_W-24} 395" fill="none" stroke="#CCC" stroke-width="1.5"/>

    <rect x="16" y="428" width="${SCREEN_W-32}" height="50" rx="12" fill="${COLORS.softGray}"/>
    <circle cx="38" cy="453" r="9" fill="none" stroke="#666" stroke-width="1.2"/>
    <circle cx="38" cy="453" r="3" fill="#666"/>
    <text x="56" y="457" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="500" fill="${COLORS.primaryBlack}">Settings</text>
    <path d="M${SCREEN_W-36} 453 L${SCREEN_W-30} 459 L${SCREEN_W-24} 453" fill="none" stroke="#CCC" stroke-width="1.5"/>

    <rect x="16" y="486" width="${SCREEN_W-32}" height="50" rx="12" fill="${COLORS.softGray}"/>
    <circle cx="38" cy="511" r="9" fill="none" stroke="#666" stroke-width="1.2"/>
    <text x="38" y="515" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="10" font-weight="600" fill="#666">?</text>
    <text x="56" y="515" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="500" fill="${COLORS.primaryBlack}">Help & Support</text>
    <path d="M${SCREEN_W-36} 511 L${SCREEN_W-30} 517 L${SCREEN_W-24} 511" fill="none" stroke="#CCC" stroke-width="1.5"/>

    <!-- Logout Button -->
    <rect x="16" y="560" width="${SCREEN_W-32}" height="48" rx="24" fill="${COLORS.white}" stroke="${COLORS.red}" stroke-width="1.5"/>
    <text x="${SCREEN_W/2}" y="589" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="14" font-weight="600" fill="${COLORS.red}">Logout</text>
  </g>`;
}

// ─── ASSEMBLE SVG ──────────────────────────────────────────────────────────
const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${CANVAS_W}" height="${CANVAS_H}" viewBox="0 0 ${CANVAS_W} ${CANVAS_H}">
  <defs>
    <linearGradient id="heroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:rgba(0,0,0,0.5);stop-opacity:1" />
      <stop offset="100%" style="stop-color:rgba(0,0,0,0.1);stop-opacity:1" />
    </linearGradient>
    <clipPath id="clip-home">
      <rect x="1" y="62" width="${SCREEN_W-2}" height="${SCREEN_H-63}" rx="0"/>
    </clipPath>
    <!-- Design System Colors Reference -->
    <!-- Primary Black: #111111 | White: #FFFFFF | Beige: #D9C6B0 | Soft Gray: #F5F5F5 -->
    <!-- Sand Accent: #CBB89D | Text Gray: #8E8E8E | Light Gray: #F0F0F0 -->
    <!-- Font: Poppins (300-700) | Border Radius: 16px cards, 12px buttons, 20px chips -->
  </defs>

  <!-- Background -->
  <rect width="${CANVAS_W}" height="${CANVAS_H}" fill="#FAFAFA"/>

  <!-- Title -->
  <text x="${CANVAS_W/2}" y="40" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="28" font-weight="700" letter-spacing="4" fill="${COLORS.primaryBlack}">ZARA — High-Fidelity Screens</text>
  <text x="${CANVAS_W/2}" y="64" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="12" font-weight="300" letter-spacing="2" fill="${COLORS.textGray}">Design Handoff • 10 Screens • Mobile Prototype • 375×812</text>

  ${splashScreen()}

  ${homeScreen()}

  ${searchScreen()}

  ${listingScreen()}

  ${productDetailScreen()}

  ${cartScreen()}

  ${checkoutScreen()}

  ${paymentScreen()}

  ${orderSuccessScreen()}

  ${profileScreen()}

  <!-- Footer: Color Palette Reference -->
  <g transform="translate(${PAD_X}, ${CANVAS_H - 50})">
    <text x="0" y="0" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="600" fill="${COLORS.textGray}">Design System:</text>
    <rect x="100" y="-10" width="20" height="20" rx="4" fill="${COLORS.primaryBlack}"/>
    <text x="126" y="4" font-family="Poppins, Arial, sans-serif" font-size="10" fill="${COLORS.textGray}">#111111</text>
    <rect x="190" y="-10" width="20" height="20" rx="4" fill="${COLORS.white}" stroke="#DDD" stroke-width="0.5"/>
    <text x="216" y="4" font-family="Poppins, Arial, sans-serif" font-size="10" fill="${COLORS.textGray}">#FFFFFF</text>
    <rect x="280" y="-10" width="20" height="20" rx="4" fill="${COLORS.beige}"/>
    <text x="306" y="4" font-family="Poppins, Arial, sans-serif" font-size="10" fill="${COLORS.textGray}">#D9C6B0</text>
    <rect x="370" y="-10" width="20" height="20" rx="4" fill="${COLORS.softGray}" stroke="#DDD" stroke-width="0.5"/>
    <text x="396" y="4" font-family="Poppins, Arial, sans-serif" font-size="10" fill="${COLORS.textGray}">#F5F5F5</text>
    <rect x="460" y="-10" width="20" height="20" rx="4" fill="${COLORS.sandAccent}"/>
    <text x="486" y="4" font-family="Poppins, Arial, sans-serif" font-size="10" fill="${COLORS.textGray}">#CBB89D</text>
    <rect x="550" y="-10" width="20" height="20" rx="4" fill="${COLORS.textGray}"/>
    <text x="576" y="4" font-family="Poppins, Arial, sans-serif" font-size="10" fill="${COLORS.textGray}">#8E8E8E</text>
    <rect x="640" y="-10" width="20" height="20" rx="4" fill="${COLORS.lightGray}" stroke="#DDD" stroke-width="0.5"/>
    <text x="666" y="4" font-family="Poppins, Arial, sans-serif" font-size="10" fill="${COLORS.textGray}">#F0F0F0</text>
  </g>
</svg>`;

fs.writeFileSync('/home/z/my-project/figma/zara-high-fidelity-frames.svg', svg);
console.log(`Figma SVG handoff generated: ${CANVAS_W}x${CANVAS_H}px`);
console.log(`File: /home/z/my-project/figma/zara-high-fidelity-frames.svg`);
