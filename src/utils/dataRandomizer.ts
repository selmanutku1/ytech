/**
 * Deterministic seeded randomization utilities for realistic numeric variation
 * across all dashboards, charts, tables, and data modules.
 */

export function hashString(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

/**
 * Deterministic uniform float in [0, 1) for a given (seed, key).
 */
export function seededFloat(seed: number, key: string): number {
  let state = (hashString(`${seed}::${key}`) + Math.imul(seed || 1, 2654435761)) >>> 0;
  state = (state + 0x6d2b79f5) >>> 0;
  let t = Math.imul(state ^ (state >>> 15), 1 | state);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export function jitterInt(
  base: number,
  seed: number,
  key: string,
  minRatio = 0.68,
  maxRatio = 1.38,
  minVal = 0
): number {
  if (!seed || base === 0) return base;
  const r = seededFloat(seed, key);
  const ratio = minRatio + r * (maxRatio - minRatio);
  let next = Math.max(minVal, Math.round(base * ratio));
  // Guarantee a visible change for non-trivial numbers when possible
  if (next === base && base >= 3) {
    next = r >= 0.5 ? base + 1 : Math.max(minVal, base - 1);
  }
  return next;
}

export function jitterFloat(
  base: number,
  seed: number,
  key: string,
  minRatio = 0.78,
  maxRatio = 1.24,
  decimals = 1,
  minVal = 0,
  maxVal?: number
): number {
  if (!seed) return base;
  const r = seededFloat(seed, key);
  const ratio = minRatio + r * (maxRatio - minRatio);
  let val = base * ratio;
  if (val < minVal) val = minVal;
  if (maxVal !== undefined && val > maxVal) val = maxVal;
  const factor = Math.pow(10, decimals);
  return Math.round(val * factor) / factor;
}

/**
 * Randomizes an array of percentage shares while preserving exact sum = 100.0%.
 */
export function jitterPercentages(
  basePercents: number[],
  seed: number,
  keyPrefix: string,
  decimals = 1
): number[] {
  if (!seed || basePercents.length === 0) return basePercents;
  const factor = Math.pow(10, decimals);
  const raw = basePercents.map((p, idx) => {
    const r = seededFloat(seed, `${keyPrefix}_${idx}`);
    const mult = 0.65 + r * 0.75; // 0.65x to 1.40x
    return Math.max(0.5, p * mult);
  });
  const sum = raw.reduce((a, b) => a + b, 0);
  const normalized = raw.map((v) => Math.max(1 / factor, Math.round((v / sum) * 100 * factor) / factor));
  const currentSum = normalized.reduce((a, b) => a + b, 0);
  const diff = Math.round((100 - currentSum) * factor) / factor;
  // Apply rounding residual to the largest bucket
  let maxIdx = 0;
  for (let i = 1; i < normalized.length; i++) {
    if (normalized[i] > normalized[maxIdx]) maxIdx = i;
  }
  normalized[maxIdx] = Math.round((normalized[maxIdx] + diff) * factor) / factor;
  return normalized;
}

// Years, hotline numbers, static structural constants that should NEVER be mutated
const PROTECTED_EXACT_NUMBERS = new Set([
  '1920', // Yeşilay kuruluş yılı / Cafe 1920
  '115',  // YEDAM 115 Danışma Hattı
  '360',  // YEDAM 360
  '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026', '2027', '2028', '2029', '2030',
  '27001', // ISO 27001
]);

// Context regexes around a numeric token where numbers represent dates, plates, codes, phones, versions, or static structural counts
const SKIP_WHOLE_TEXT_REGEX =
  /(?:https?:\/\/|@|TLS\s*\d|ISO\s*\d|KVKK|v\d+\.\d+\.\d+|\+90\s*\d|\b0[2-8]\d{2}\s+\d{3}|\b444\s+\d|\b\d{1,2}:\d{2}\b|\b\d{2}\.\d{2}\.\d{4}\b|\b\d{4}\/\d{2}\b)/i;

function formatTurkishInt(val: number, useGrouping: boolean): string {
  if (!useGrouping && Math.abs(val) < 10000) {
    return String(val);
  }
  return val.toLocaleString('tr-TR');
}

/**
 * Safely transforms numeric metric values inside an arbitrary UI text string while
 * protecting years, dates, plate numbers, versions, phone numbers, codes, and structural constants.
 */
export function transformTextNumbers(originalText: string, seed: number, nodeKey: string): string {
  if (!seed || !originalText || !/\d/.test(originalText)) {
    return originalText;
  }

  // Skip whole strings that are clearly URLs, emails, version strings, phone numbers, full dates, timestamps
  if (SKIP_WHOLE_TEXT_REGEX.test(originalText)) {
    return originalText;
  }

  let tokenIdx = 0;

  // Match structured metric tokens:
  // Examples: "%94.2", "+14.2%", "2.450.000", "2,45M", "412B", "48,2B", "₺148.5", "12.500+", "4.7", "848"
  const tokenRegex =
    /(?<![A-Za-zÇĞİÖŞÜçğıöşü0-9_/-])([+-]?%?₺?\$?€?)(\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:[.,]\d+)?)([BMK+%]?)(?![A-Za-zÇĞİÖŞÜçğıöşü0-9_/-])/g;

  return originalText.replace(
    tokenRegex,
    (fullMatch, prefix: string, numCore: string, suffix: string, offset: number, fullStr: string) => {
      tokenIdx += 1;
      const before = fullStr.slice(Math.max(0, offset - 22), offset);
      const after = fullStr.slice(offset + fullMatch.length, offset + fullMatch.length + 22);

      // Protect plate numbers ("Plaka: 81", "PLAKA 34")
      if (/plaka\s*[:\-]?\s*$/i.test(before)) {
        return fullMatch;
      }

      // Protect ordinal prefixes like "1. ", "2. " or "12. Uluslararası"
      if (suffix === '' && !prefix && /^\.\s+[A-ZÇĞİÖŞÜa-zçğıöşü]/.test(after) && /^\d{1,2}$/.test(numCore)) {
        return fullMatch;
      }

      // Protect age ranges ("12–15", "16-18", "19–24", "25+ Yaş") or "7/24", "4 Mevsim", "81 İl", "7 Bölge", "7 coğrafi"
      if (/^\s*[–—-]\s*\d/.test(after) || /\d\s*[–—-]\s*$/.test(before)) {
        return fullMatch;
      }
      if (/^\s*\/\s*24/.test(after) || /7\s*\/\s*$/.test(before)) {
        return fullMatch;
      }
      if (/^\s*(?:İl\b|ilde\b|Bölge|coğrafi|Mevsim|Sürüm|Yıl\b|Yaş\b|Ay\b|Gün\b)/i.test(after) && Number(numCore) <= 82) {
        return fullMatch;
      }
      if (/(?:Sürüm|Versiyon|Madde|Bölüm|Sayfa|Adım|Seviye|Faz|Aşama|Yılı?|Dönem|Çeyrek|Son)\s*$/i.test(before) && Number(numCore) <= 30) {
        return fullMatch;
      }

      // Protect exact known constants (years, 115 hotline, 1920, etc.) and zero-padded plate codes (01-09)
      if (!prefix.includes('%') && !suffix && (PROTECTED_EXACT_NUMBERS.has(numCore) || /^0[1-9]$/.test(numCore))) {
        return fullMatch;
      }

      // Protect date ranges like "18-24 Mayıs" or "12 Mayıs"
      if (
        !prefix &&
        !suffix &&
        /^\s*(?:Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)\b/i.test(after)
      ) {
        return fullMatch;
      }

      const tokenKey = `${nodeKey}::${tokenIdx}::${fullMatch}`;
      const isPercent = prefix.includes('%') || suffix === '%';
      const hasScaleSuffix = suffix === 'M' || suffix === 'B' || suffix === 'K';

      // Case 1: Turkish dot-grouped thousands integer (e.g., "1.420", "2.450.000", "45.000")
      if (/^\d{1,3}(?:\.\d{3})+$/.test(numCore)) {
        const numericVal = parseInt(numCore.replace(/\./g, ''), 10);
        if (Number.isNaN(numericVal) || numericVal <= 0) return fullMatch;
        const next = jitterInt(numericVal, seed, tokenKey, 0.7, 1.36, 1);
        return `${prefix}${next.toLocaleString('tr-TR')}${suffix}`;
      }

      // Case 2: Turkish dot-grouped with comma decimals (e.g., "1.420,5")
      if (/^\d{1,3}(?:\.\d{3})+,\d+$/.test(numCore)) {
        const [intPart, decPart] = numCore.split(',');
        const numericVal = parseFloat(`${intPart.replace(/\./g, '')}.${decPart}`);
        if (Number.isNaN(numericVal)) return fullMatch;
        const next = jitterFloat(numericVal, seed, tokenKey, 0.72, 1.32, decPart.length, 0.1);
        const formatted = next.toLocaleString('tr-TR', {
          minimumFractionDigits: decPart.length,
          maximumFractionDigits: decPart.length,
        });
        return `${prefix}${formatted}${suffix}`;
      }

      // Case 3: Decimal number (either dot or comma decimal separator)
      if (/^\d+[.,]\d+$/.test(numCore)) {
        const sep = numCore.includes(',') ? ',' : '.';
        const [, decPart] = numCore.split(sep);
        const numericVal = parseFloat(numCore.replace(',', '.'));
        if (Number.isNaN(numericVal) || numericVal === 0) return fullMatch;

        let next: number;
        if (isPercent) {
          if (numericVal >= 98) {
            // High SLA / satisfaction values stay realistically high (95.0 - 99.98)
            next = jitterFloat(numericVal, seed, tokenKey, 0.96, 1.004, decPart.length, 94, 99.98);
          } else if (numericVal >= 50) {
            next = jitterFloat(numericVal, seed, tokenKey, 0.84, 1.14, decPart.length, 35, 99.5);
          } else {
            next = jitterFloat(numericVal, seed, tokenKey, 0.68, 1.38, decPart.length, 1.1, 95);
          }
        } else if (!hasScaleSuffix && !prefix && numericVal >= 3.5 && numericVal <= 5.0 && decPart.length === 1) {
          // Star rating (e.g. 4.7)
          next = jitterFloat(numericVal, seed, tokenKey, 0.88, 1.06, 1, 4.1, 4.9);
        } else {
          next = jitterFloat(numericVal, seed, tokenKey, 0.7, 1.36, decPart.length, 0.1);
        }

        const formatted = next.toFixed(decPart.length).replace('.', sep);
        return `${prefix}${formatted}${suffix}`;
      }

      // Case 4: Plain integer (e.g. "412", "68", "94%", "148")
      const intVal = parseInt(numCore, 10);
      if (Number.isNaN(intVal)) return fullMatch;

      // Avoid mutating tiny structural digits 0, 1, 2 unless it's a percentage or has a scale suffix
      if (intVal <= 2 && !isPercent && !hasScaleSuffix) {
        return fullMatch;
      }

      if (isPercent) {
        if (intVal >= 95) {
          const next = jitterInt(intVal, seed, tokenKey, 0.9, 1.03, 82);
          return `${prefix}${Math.min(100, next)}${suffix}`;
        }
        const next = jitterInt(intVal, seed, tokenKey, 0.68, 1.35, 3);
        return `${prefix}${Math.min(99, next)}${suffix}`;
      }

      const next = jitterInt(intVal, seed, tokenKey, 0.68, 1.38, 1);
      return `${prefix}${formatTurkishInt(next, intVal >= 1000)}${suffix}`;
    }
  );
}
