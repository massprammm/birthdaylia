import { motion, AnimatePresence } from 'motion/react';

const INK = '#4A2E35';
const PINK = '#FFD6E5';
const PINK_DARK = '#FF8FBA';
const CREAM = '#FFF7F0';
const COFFEE = '#6B4A3A';
const MATCHA = '#B8D8A8';

/**
 * Motif identitas Kedai Lia: kanopi bergaris pink-cream
 */
export function CafeAwningSvg({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 390 46"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
        const x = i * 39;
        const fill = i % 2 === 0 ? PINK_DARK : CREAM;
        return (
          <g key={i}>
            <path
              d={`M${x} 0 H${x + 39} V26 C${x + 39} 36 ${x + 30} 42 ${x + 19.5} 42 C${x + 9} 42 ${x} 36 ${x} 26 Z`}
              fill={fill}
              stroke={INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </g>
        );
      })}
      <line x1="0" y1="2" x2="390" y2="2" stroke={INK} strokeWidth="2.5" />
    </svg>
  );
}

/**
 * Kado ulang tahun interaktif (Splash Screen)
 * Tutup bergoyang lembut saat diam dan terbuka ke atas saat `opening = true`.
 */
export function GiftBoxSvg({ opening = false, size = 156, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      role="img"
      aria-label="Kado ulang tahun pink untuk Lia"
    >
      {/* Bayangan lantai */}
      <motion.ellipse
        cx="80"
        cy="144"
        rx="50"
        ry="9"
        fill={INK}
        opacity="0.12"
        animate={opening ? { rx: 56, opacity: 0.08 } : { rx: [48, 52, 48] }}
        transition={{ duration: 2.2, repeat: opening ? 0 : Infinity, ease: 'easeInOut' }}
      />

      {/* Cahaya lembut yang keluar saat dibuka */}
      <AnimatePresence>
        {opening && (
          <motion.g
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1.15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            style={{ originX: 0.5, originY: 1 }}
          >
            <path d="M52 72 L30 22 H130 L108 72 Z" fill={CREAM} opacity="0.7" />
          </motion.g>
        )}
      </AnimatePresence>

      {/* Badan kotak kado */}
      <motion.g
        animate={
          opening
            ? { scaleY: [1, 0.92, 1.04, 1] }
            : { rotate: [0, -1.6, 1.6, -1.2, 0] }
        }
        transition={
          opening
            ? { duration: 0.45, ease: 'easeOut' }
            : { duration: 2.8, repeat: Infinity, repeatDelay: 1.4, ease: 'easeInOut' }
        }
        style={{ originX: 0.5, originY: 1 }}
      >
        <rect
          x="32"
          y="74"
          width="96"
          height="66"
          rx="10"
          fill={PINK}
          stroke={INK}
          strokeWidth="3.5"
        />
        {/* Highlight samping */}
        <rect x="40" y="84" width="10" height="46" rx="5" fill="#FFFFFF" opacity="0.45" />
        {/* Pita vertikal */}
        <rect
          x="70"
          y="74"
          width="20"
          height="66"
          fill={PINK_DARK}
          stroke={INK}
          strokeWidth="3"
        />
        {/* Tag kecil "Lia" */}
        <g transform="translate(96, 102) rotate(8)">
          <rect width="26" height="17" rx="4" fill={CREAM} stroke={INK} strokeWidth="2.2" />
          <circle cx="5.5" cy="8.5" r="2" fill={PINK_DARK} />
          <line x1="10" y1="6.5" x2="21" y2="6.5" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="10" y1="11" x2="18" y2="11" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      </motion.g>

      {/* Tutup kado + pita atas */}
      <motion.g
        animate={
          opening
            ? { y: -38, rotate: -18, opacity: 0.95 }
            : { y: [0, -5, 0, -2, 0], rotate: [0, -2, 2, 0, 0] }
        }
        transition={
          opening
            ? { type: 'spring', stiffness: 260, damping: 16 }
            : { duration: 2.8, repeat: Infinity, repeatDelay: 1.4, ease: 'easeInOut' }
        }
        style={{ originX: 0.5, originY: 1 }}
      >
        {/* Pita kiri */}
        <path
          d="M78 52 C64 26 36 28 42 46 C46 56 66 56 78 52 Z"
          fill={PINK_DARK}
          stroke={INK}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Pita kanan */}
        <path
          d="M82 52 C96 26 124 28 118 46 C114 56 94 56 82 52 Z"
          fill={PINK_DARK}
          stroke={INK}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Simpul tengah */}
        <circle cx="80" cy="52" r="8.5" fill={CREAM} stroke={INK} strokeWidth="3.2" />
        {/* Tutup kotak */}
        <rect
          x="24"
          y="54"
          width="112"
          height="24"
          rx="8"
          fill={PINK}
          stroke={INK}
          strokeWidth="3.5"
        />
        <rect
          x="70"
          y="54"
          width="20"
          height="24"
          fill={PINK_DARK}
          stroke={INK}
          strokeWidth="3"
        />
      </motion.g>
    </svg>
  );
}

/**
 * Interior Kedai Lia (flat vector background untuk MapScreen)
 */
export function CafeInteriorSvg({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 360 440"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* Dinding cream hangat */}
      <rect width="360" height="252" fill={CREAM} />

      {/* Wainscoting / panel bawah dinding */}
      <rect y="180" width="360" height="72" fill="#FBE8DF" />
      <line x1="0" y1="180" x2="360" y2="180" stroke={PINK_DARK} strokeWidth="2" opacity="0.55" />

      {/* Jendela kedai (kiri atas) */}
      <g transform="translate(22, 26)">
        <rect width="102" height="114" rx="14" fill="#FFFDFB" stroke={INK} strokeWidth="3" />
        <rect x="8" y="8" width="86" height="98" rx="8" fill="#FFEAF2" />
        {/* Sinar pagi */}
        <path d="M16 106 L58 8 H78 L36 106 Z" fill="#FFFFFF" opacity="0.55" />
        {/* Palang jendela */}
        <line x1="51" y1="8" x2="51" y2="106" stroke={INK} strokeWidth="2.5" />
        <line x1="8" y1="58" x2="94" y2="58" stroke={INK} strokeWidth="2.5" />
        {/* Pot tanaman matcha mungil di ambang jendela */}
        <rect x="64" y="86" width="20" height="16" rx="3" fill={COFFEE} stroke={INK} strokeWidth="2" />
        <circle cx="70" cy="80" r="7" fill={MATCHA} stroke={INK} strokeWidth="2" />
        <circle cx="79" cy="82" r="6" fill={MATCHA} stroke={INK} strokeWidth="2" />
      </g>

      {/* Papan menu di dinding (kanan atas) */}
      <g transform="translate(218, 28)">
        <rect width="118" height="82" rx="10" fill={INK} stroke={INK} strokeWidth="3" />
        <rect x="6" y="6" width="106" height="70" rx="6" fill="#5A3942" />
        <text
          x="59"
          y="25"
          textAnchor="middle"
          fill={PINK}
          fontSize="10"
          fontWeight="700"
          fontFamily="Quicksand, sans-serif"
          letterSpacing="1"
        >
          MENU HARI INI
        </text>
        <line x1="18" y1="32" x2="100" y2="32" stroke={PINK_DARK} strokeWidth="1.5" opacity="0.7" />
        <text x="16" y="47" fill={CREAM} fontSize="8.5" fontFamily="Quicksand, sans-serif">
          Matcha Latte
        </text>
        <text x="102" y="47" textAnchor="end" fill={MATCHA} fontSize="8.5" fontWeight="700" fontFamily="Quicksand, sans-serif">
          FAV
        </text>
        <text x="16" y="63" fill={CREAM} fontSize="8.5" fontFamily="Quicksand, sans-serif">
          Kopi Susu
        </text>
        <text x="102" y="63" textAnchor="end" fill={PINK} fontSize="8.5" fontWeight="700" fontFamily="Quicksand, sans-serif">
          19K
        </text>
      </g>

      {/* Lampu gantung tengah */}
      <g>
        <line x1="172" y1="0" x2="172" y2="32" stroke={INK} strokeWidth="2.5" />
        <path d="M150 48 C150 36 160 30 172 30 C184 30 194 36 194 48 Z" fill={PINK_DARK} stroke={INK} strokeWidth="2.8" />
        <ellipse cx="172" cy="48" rx="22" ry="5" fill={CREAM} stroke={INK} strokeWidth="2" />
      </g>

      {/* Garis lantai */}
      <rect y="252" width="360" height="188" fill="#FFF2E8" />
      {/* Ubin pastel halus */}
      {[0, 1, 2, 3, 4].map((row) =>
        [0, 1, 2, 3, 4, 5, 6, 7].map((col) =>
          (row + col) % 2 === 0 ? (
            <rect
              key={`${row}-${col}`}
              x={col * 45}
              y={252 + row * 40}
              width="45"
              height="40"
              fill={PINK}
              opacity="0.28"
            />
          ) : null
        )
      )}
      <line x1="0" y1="252" x2="360" y2="252" stroke={INK} strokeWidth="2.5" />

      {/* Meja counter kiri */}
      <g transform="translate(16, 206)">
        <rect width="128" height="58" rx="10" fill={COFFEE} stroke={INK} strokeWidth="3" />
        <rect x="-4" y="-6" width="136" height="16" rx="6" fill="#F7D6C4" stroke={INK} strokeWidth="3" />
        <line x1="16" y1="28" x2="112" y2="28" stroke="#855D4B" strokeWidth="3" strokeLinecap="round" />
        <line x1="16" y1="42" x2="88" y2="42" stroke="#855D4B" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Karpet pink bulat di tengah untuk Lia berdiri */}
      <ellipse cx="180" cy="316" rx="58" ry="20" fill={PINK} stroke={PINK_DARK} strokeWidth="2.5" />
      <ellipse cx="180" cy="316" rx="44" ry="13" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="5 4" />
    </svg>
  );
}

/**
 * Gelas racik interaktif (TaskRacikScreen)
 * `step` 0..6 menampilkan lapisan bahan satu per satu secara animatif:
 * 1: Kopi, 2: Susu, 3: Gula (Less), 4: Es batu, 5: Sayang, 6: Extra sayang
 */
export function BaristaCupSvg({ step = 0, shake = false, size = 186 }) {
  const fillPct = Math.min(step, 6) / 6;
  const clipId = 'barista-cup-clip';

  return (
    <motion.svg
      width={size}
      height={size * 1.08}
      viewBox="0 0 180 195"
      fill="none"
      role="img"
      aria-label={`Gelas racikan, terisi ${step} dari 6 bahan`}
      animate={
        shake
          ? { x: [0, -10, 10, -7, 7, 0] }
          : step > 0
            ? { scale: [1, 1.05, 1] }
            : {}
      }
      transition={{ duration: shake ? 0.35 : 0.3 }}
      key={`${step}-${shake ? 'err' : 'ok'}`}
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M40 48 H140 L128 164 C127 171 121 176 114 176 H66 C59 176 53 171 52 164 L40 48 Z" />
        </clipPath>
      </defs>

      {/* Bayangan meja */}
      <ellipse cx="90" cy="182" rx="46" ry="7" fill={INK} opacity="0.12" />

      {/* Sedotan pink muncul saat hampir selesai */}
      <AnimatePresence>
        {step >= 5 && (
          <motion.g
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
          >
            <path
              d="M114 54 L126 12 L144 8"
              stroke={PINK_DARK}
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M114 54 L126 12 L144 8"
              stroke={INK}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </motion.g>
        )}
      </AnimatePresence>

      {/* Isi gelas (di-clip) */}
      <g clipPath={`url(#${clipId})`}>
        {/* Latar kaca gelas */}
        <rect x="34" y="44" width="112" height="136" fill="#FFFFFF" opacity="0.72" />

        {/* Layer 1: Kopi espresso (step >= 1) */}
        <motion.rect
          x="34"
          width="112"
          fill={COFFEE}
          initial={{ y: 180, height: 0 }}
          animate={{ y: step >= 1 ? 132 : 180, height: step >= 1 ? 48 : 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        />

        {/* Layer 2: Susu creamy (step >= 2) */}
        <motion.rect
          x="34"
          width="112"
          fill="#F6E5D6"
          initial={{ y: 132, height: 0 }}
          animate={{ y: step >= 2 ? 84 : 132, height: step >= 2 ? 50 : 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        />
        {/* Gelombang campuran kopi + susu */}
        {step >= 2 && (
          <motion.path
            d="M36 132 Q60 124 90 132 T144 132 V142 H36 Z"
            fill="#9B725D"
            opacity="0.55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
          />
        )}

        {/* Layer 3: Gula less sugar, 2 kubus kecil larut */}
        <AnimatePresence>
          {step >= 3 && (
            <motion.g
              initial={{ y: -55, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            >
              <rect x="66" y="138" width="14" height="14" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2" transform="rotate(-10 73 145)" />
              <rect x="94" y="146" width="13" height="13" rx="3" fill="#FFF7F0" stroke={INK} strokeWidth="2" transform="rotate(14 100 152)" />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Layer 4: Es batu mengapung di atas */}
        <AnimatePresence>
          {step >= 4 && (
            <motion.g
              initial={{ y: -65, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 240, damping: 16 }}
            >
              <rect x="52" y="74" width="24" height="22" rx="5" fill="#D9F0F7" stroke={INK} strokeWidth="2.2" transform="rotate(-8 64 85)" />
              <rect x="82" y="70" width="24" height="22" rx="5" fill="#E6F6FB" stroke={INK} strokeWidth="2.2" transform="rotate(10 94 81)" />
              <rect x="106" y="78" width="21" height="20" rx="5" fill="#D9F0F7" stroke={INK} strokeWidth="2.2" transform="rotate(-14 116 88)" />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Layer 5: Busa pink "Sayang" */}
        <motion.path
          d="M34 62 Q62 52 90 62 T146 62 V86 H34 Z"
          fill={PINK}
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: step >= 5 ? 0 : -24, opacity: step >= 5 ? 0.92 : 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        />

        {/* Layer 6: Extra sayang, hati-hati pink melayang */}
        <AnimatePresence>
          {step >= 6 && (
            <motion.g
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 14 }}
              style={{ originX: 0.5, originY: 0.5 }}
            >
              <path
                d="M90 118 C90 118 75 108 75 98 C75 93 79 90 83 90 C86 90 89 92 90 95 C91 92 94 90 97 90 C101 90 105 93 105 98 C105 108 90 118 90 118 Z"
                fill={PINK_DARK}
                stroke={INK}
                strokeWidth="2.2"
              />
            </motion.g>
          )}
        </AnimatePresence>
      </g>

      {/* Garis luar gelas */}
      <path
        d="M40 48 H140 L128 164 C127 171 121 176 114 176 H66 C59 176 53 171 52 164 L40 48 Z"
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Bibir gelas */}
      <rect x="34" y="42" width="112" height="10" rx="5" fill={CREAM} stroke={INK} strokeWidth="3" />
      {/* Kilap kaca */}
      <path d="M51 64 L58 148" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.65" />

      {/* Hati kecil naik ke udara saat step 5 dan 6 */}
      <AnimatePresence>
        {step >= 5 && (
          <motion.path
            d="M66 30 C66 30 57 24 57 18 C57 15 59.5 13 62 13 C64 13 65.5 14.5 66 16 C66.5 14.5 68 13 70 13 C72.5 13 75 15 75 18 C75 24 66 30 66 30 Z"
            fill={PINK_DARK}
            stroke={INK}
            strokeWidth="2"
            initial={{ y: 12, opacity: 0, scale: 0.6 }}
            animate={{ y: [0, -6, 0], opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        )}
        {step >= 6 && (
          <motion.path
            d="M100 24 C100 24 91 18 91 12 C91 9 93.5 7 96 7 C98 7 99.5 8.5 100 10 C100.5 8.5 102 7 104 7 C106.5 7 109 9 109 12 C109 18 100 24 100 24 Z"
            fill={PINK}
            stroke={INK}
            strokeWidth="2"
            initial={{ y: 12, opacity: 0, scale: 0.6 }}
            animate={{ y: [0, -8, 0], opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.25, repeat: Infinity }}
          />
        )}
      </AnimatePresence>

      {/* Persentase mini tersembunyi untuk debug/aria */}
      <title>{`Terisi ${Math.round(fillPct * 100)}%`}</title>
    </motion.svg>
  );
}

/**
 * Gelas penangkap untuk TaskTangkapScreen
 */
export function CatchGlassSvg({ fillRatio = 0, catchPulse = 0, width = 104 }) {
  const height = Math.round(width * 0.72);
  const liquidH = Math.max(0, Math.min(1, fillRatio)) * 46;

  return (
    <motion.svg
      width={width}
      height={height}
      viewBox="0 0 110 80"
      fill="none"
      role="img"
      aria-label="Gelas penangkap bahan"
      animate={catchPulse > 0 ? { scale: [1, 1.12, 0.96, 1] } : {}}
      transition={{ duration: 0.24 }}
      key={catchPulse}
    >
      <defs>
        <clipPath id="catch-glass-clip">
          <path d="M12 12 H98 L88 68 C87 72 83 75 78 75 H32 C27 75 23 72 22 68 L12 12 Z" />
        </clipPath>
      </defs>

      <g clipPath="url(#catch-glass-clip)">
        <rect x="10" y="10" width="90" height="68" fill="#FFFFFF" opacity="0.88" />
        {/* Cairan campuran matcha-latte pink yang naik tiap tangkapan */}
        <motion.rect
          x="10"
          width="90"
          fill={PINK}
          animate={{ y: 76 - liquidH, height: liquidH }}
          transition={{ type: 'spring', stiffness: 240, damping: 20 }}
        />
        {liquidH > 16 && (
          <motion.rect
            x="10"
            width="90"
            fill={MATCHA}
            opacity="0.7"
            animate={{ y: 76 - liquidH * 0.45, height: liquidH * 0.45 }}
            transition={{ type: 'spring', stiffness: 240, damping: 20 }}
          />
        )}
      </g>

      <path
        d="M12 12 H98 L88 68 C87 72 83 75 78 75 H32 C27 75 23 72 22 68 L12 12 Z"
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
        fill="none"
      />
      <rect x="6" y="7" width="98" height="9" rx="4.5" fill={PINK_DARK} stroke={INK} strokeWidth="3" />
      {/* Wajah mungil di gelas */}
      <circle cx="43" cy="46" r="2.6" fill={INK} />
      <circle cx="67" cy="46" r="2.6" fill={INK} />
      <path d="M50 50 Q55 55 60 50" stroke={INK} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <ellipse cx="37" cy="51" rx="4" ry="2.2" fill={PINK_DARK} opacity="0.75" />
      <ellipse cx="73" cy="51" rx="4" ry="2.2" fill={PINK_DARK} opacity="0.75" />
    </motion.svg>
  );
}

/**
 * Kue ulang tahun ke-19 dengan lilin angka "1" dan "9" + api animatif & asap
 */
export function BirthdayCakeSvg({ lit = true, blowPower = 0, size = 236 }) {
  // blowPower 0..1 membuat api condong saat ditiup lewat mic
  const flameTilt = blowPower * 22;
  const flameScale = Math.max(0.45, 1 - blowPower * 0.5);

  const renderFlame = (cx, delay) => (
    <AnimatePresence>
      {lit ? (
        <motion.g
          key="flame"
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{
            scaleY: [flameScale, flameScale * 1.12, flameScale * 0.94, flameScale],
            scaleX: [flameScale, flameScale * 0.92, flameScale * 1.06, flameScale],
            rotate: [flameTilt - 3, flameTilt + 4, flameTilt - 2],
            opacity: 1,
          }}
          exit={{ scale: 0, opacity: 0, y: -12 }}
          transition={{
            duration: 0.75,
            delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ originX: 0.5, originY: 1 }}
        >
          {/* Halo hangat */}
          <circle cx={cx} cy="45" r="18" fill="#FFD180" opacity="0.32" />
          {/* Api luar */}
          <path
            d={`M${cx} 24 C${cx + 10} 36 ${cx + 11} 52 ${cx} 60 C${cx - 11} 52 ${cx - 10} 36 ${cx} 24 Z`}
            fill="#FF9E43"
            stroke={INK}
            strokeWidth="2.2"
          />
          {/* Inti api */}
          <path
            d={`M${cx} 36 C${cx + 5} 43 ${cx + 5} 52 ${cx} 57 C${cx - 5} 52 ${cx - 5} 43 ${cx} 36 Z`}
            fill="#FFF3B0"
          />
        </motion.g>
      ) : (
        <motion.g
          key="smoke"
          initial={{ y: 0, opacity: 0.85, scale: 0.7 }}
          animate={{ y: -28, opacity: 0, scale: 1.5 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          style={{ originX: 0.5, originY: 1 }}
        >
          <path
            d={`M${cx} 56 Q${cx - 6} 44 ${cx + 4} 34 T${cx - 2} 16`}
            stroke="#A8959B"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </motion.g>
      )}
    </AnimatePresence>
  );

  return (
    <svg
      width={size}
      height={size * 0.94}
      viewBox="0 0 240 225"
      fill="none"
      role="img"
      aria-label={lit ? 'Kue ulang tahun dengan lilin 1 dan 9 menyala' : 'Kue ulang tahun dengan lilin sudah padam'}
    >
      {/* Api lilin */}
      {renderFlame(95, 0)}
      {renderFlame(146, 0.2)}

      {/* Sumbu */}
      <line x1="95" y1="58" x2="95" y2="68" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <line x1="146" y1="58" x2="146" y2="68" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />

      {/* Lilin angka "1" */}
      <g>
        <path
          d="M84 76 L95 66 H103 V110 H87 V83 L81 86 Z"
          fill={PINK_DARK}
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <line x1="95" y1="74" x2="95" y2="103" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
      </g>

      {/* Lilin angka "9" */}
      <g>
        <path
          d="M146 66 C134 66 128 73 128 82 C128 91 135 96 144 96 C147 96 149 95 151 93 V96 C151 101 147 104 141 104 C137 104 134 103 132 101 L128 109 C132 111 137 112 142 112 C155 112 162 104 162 88 C162 73 156 66 146 66 Z"
          fill={PINK_DARK}
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="145" cy="81" r="6" fill={CREAM} stroke={INK} strokeWidth="2.6" />
      </g>

      {/* Piring kue */}
      <ellipse cx="120" cy="202" rx="96" ry="15" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
      <ellipse cx="120" cy="199" rx="78" ry="9" fill={PINK} opacity="0.5" />

      {/* Badan kue */}
      <rect
        x="42"
        y="112"
        width="156"
        height="84"
        rx="14"
        fill={CREAM}
        stroke={INK}
        strokeWidth="3.5"
      />
      {/* Lapisan selai matcha + stroberi di tengah */}
      <rect x="44" y="152" width="152" height="10" fill={MATCHA} />
      <rect x="44" y="162" width="152" height="8" fill={PINK} />
      <line x1="42" y1="152" x2="198" y2="152" stroke={INK} strokeWidth="2.2" />
      <line x1="42" y1="170" x2="198" y2="170" stroke={INK} strokeWidth="2.2" />

      {/* Frosting meleleh di atas kue */}
      <path
        d="M42 124 C42 114 49 108 58 108 H182 C191 108 198 114 198 124 V136 C192 136 188 144 180 144 C172 144 169 132 160 132 C151 132 149 147 139 147 C129 147 127 133 118 133 C109 133 107 146 97 146 C87 146 84 133 75 133 C66 133 63 143 55 143 C48 143 45 136 42 136 Z"
        fill={PINK}
        stroke={INK}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Hiasan stroberi kecil */}
      {[64, 120, 176].map((x) => (
        <g key={x}>
          <circle cx={x} cy="112" r="7" fill={PINK_DARK} stroke={INK} strokeWidth="2.4" />
          <path d={`M${x - 3} 105 L${x} 108 L${x + 3} 105`} stroke={MATCHA} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Buket bunga pastel untuk EndingScreen
 */
export function BouquetSvg({ size = 138 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      role="img"
      aria-label="Buket bunga untuk Lia"
    >
      {/* Kertas pembungkus belakang */}
      <path
        d="M36 62 L70 128 L104 62 L90 48 L70 54 L50 48 Z"
        fill={CREAM}
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Daun matcha */}
      <ellipse cx="46" cy="54" rx="14" ry="8" transform="rotate(-35 46 54)" fill={MATCHA} stroke={INK} strokeWidth="2.6" />
      <ellipse cx="94" cy="54" rx="14" ry="8" transform="rotate(35 94 54)" fill={MATCHA} stroke={INK} strokeWidth="2.6" />
      <ellipse cx="70" cy="36" rx="10" ry="14" fill={MATCHA} stroke={INK} strokeWidth="2.6" />

      {/* Bunga kiri */}
      <g transform="translate(50, 52)">
        <circle cx="0" cy="-7" r="7" fill={PINK} stroke={INK} strokeWidth="2.4" />
        <circle cx="7" cy="0" r="7" fill={PINK} stroke={INK} strokeWidth="2.4" />
        <circle cx="0" cy="7" r="7" fill={PINK} stroke={INK} strokeWidth="2.4" />
        <circle cx="-7" cy="0" r="7" fill={PINK} stroke={INK} strokeWidth="2.4" />
        <circle cx="0" cy="0" r="5" fill={CREAM} stroke={INK} strokeWidth="2.2" />
      </g>

      {/* Bunga kanan */}
      <g transform="translate(90, 52)">
        <circle cx="0" cy="-7" r="7" fill={PINK} stroke={INK} strokeWidth="2.4" />
        <circle cx="7" cy="0" r="7" fill={PINK} stroke={INK} strokeWidth="2.4" />
        <circle cx="0" cy="7" r="7" fill={PINK} stroke={INK} strokeWidth="2.4" />
        <circle cx="-7" cy="0" r="7" fill={PINK} stroke={INK} strokeWidth="2.4" />
        <circle cx="0" cy="0" r="5" fill={CREAM} stroke={INK} strokeWidth="2.2" />
      </g>

      {/* Bunga tengah (utama) */}
      <g transform="translate(70, 44)">
        <circle cx="0" cy="-9" r="8.5" fill={PINK_DARK} stroke={INK} strokeWidth="2.6" />
        <circle cx="9" cy="0" r="8.5" fill={PINK_DARK} stroke={INK} strokeWidth="2.6" />
        <circle cx="0" cy="9" r="8.5" fill={PINK_DARK} stroke={INK} strokeWidth="2.6" />
        <circle cx="-9" cy="0" r="8.5" fill={PINK_DARK} stroke={INK} strokeWidth="2.6" />
        <circle cx="0" cy="0" r="6" fill={CREAM} stroke={INK} strokeWidth="2.4" />
      </g>

      {/* Kertas pembungkus depan */}
      <path
        d="M42 68 L70 128 L98 68 L70 84 Z"
        fill={PINK}
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Pita ikat */}
      <path d="M58 96 Q70 104 82 96" stroke={PINK_DARK} strokeWidth="6" strokeLinecap="round" />
      <circle cx="70" cy="99" r="5" fill={PINK_DARK} stroke={INK} strokeWidth="2.4" />
    </svg>
  );
}

/* ---------- Ikon UI Kecil (flat vector, bukan emoji mentah) ---------- */

export function BackArrowSvg({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 5L8 12L15 19"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckBadgeSvg({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill={MATCHA} stroke={INK} strokeWidth="2.2" />
      <path
        d="M7.5 12.2L10.6 15.3L16.8 9"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MicSvg({ size = 24, active = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="8.5"
        y="3"
        width="7"
        height="11.5"
        rx="3.5"
        fill={active ? PINK_DARK : PINK}
        stroke={INK}
        strokeWidth="2.2"
      />
      <path
        d="M5.5 11.5C5.5 15.1 8.4 18 12 18C15.6 18 18.5 15.1 18.5 11.5"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <line x1="12" y1="18" x2="12" y2="21.5" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="8.5" y1="21.5" x2="15.5" y2="21.5" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function MusicNoteSvg({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 17V6L19 4V15"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="6.5" cy="17.5" r="2.8" fill="currentColor" />
      <circle cx="16.5" cy="15.5" r="2.8" fill="currentColor" />
    </svg>
  );
}

export function CameraSvg({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect x="4" y="11" width="32" height="23" rx="6" fill={PINK} stroke={INK} strokeWidth="2.5" />
      <path d="M13 11L16 6H24L27 11" fill={PINK_DARK} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="20" cy="22.5" r="6.5" fill={CREAM} stroke={INK} strokeWidth="2.5" />
      <circle cx="20" cy="22.5" r="3" fill={PINK_DARK} />
      <circle cx="30" cy="16" r="1.8" fill={INK} />
    </svg>
  );
}

export function SparkleDotSvg({ size = 18, color = '#FFFFFF' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
        fill={color}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
