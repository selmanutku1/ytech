import React, { createContext, useContext, useEffect, useRef } from 'react';
import { jitterInt, transformTextNumbers } from '../utils/dataRandomizer';

interface RandomizerContextValue {
  randomSeed: number;
  randomVersion: number;
  triggerRandomize: () => void;
}

const RandomizerContext = createContext<RandomizerContextValue>({
  randomSeed: 0,
  randomVersion: 0,
  triggerRandomize: () => {},
});

export const RandomizerProvider: React.FC<{
  value: RandomizerContextValue;
  children: React.ReactNode;
}> = ({ value, children }) => {
  return <RandomizerContext.Provider value={value}>{children}</RandomizerContext.Provider>;
};

export function useDataRandomizer(): RandomizerContextValue {
  return useContext(RandomizerContext);
}

// WeakMaps store pristine baseline values so repeated clicks never drift away from realistic ranges
const ORIGINAL_TEXT_CACHE = new WeakMap<Text, string>();
const LAST_WRITTEN_TEXT = new WeakMap<Text, string>();
const LAST_APPLIED_SEED_TEXT = new WeakMap<Text, number>();
const ORIGINAL_STYLE_CACHE = new WeakMap<HTMLElement, { width?: string; height?: string }>();
const LAST_APPLIED_SEED_EL = new WeakMap<HTMLElement, number>();
const NODE_STABLE_ID = new WeakMap<Node, number>();
let nextStableId = 1;

function getStableNodeId(node: Node): number {
  let id = NODE_STABLE_ID.get(node);
  if (!id) {
    id = nextStableId++;
    NODE_STABLE_ID.set(node, id);
  }
  return id;
}

const SKIP_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'NOSCRIPT',
  'INPUT',
  'TEXTAREA',
  'SELECT',
  'OPTION',
  'HEADER',
  'ASIDE',
  'NAV',
  'CODE',
  'PRE',
]);

function shouldSkipElement(el: Element | null): boolean {
  let cur: Element | null = el;
  while (cur) {
    if (SKIP_TAGS.has(cur.tagName)) return true;
    if (
      cur.getAttribute('data-native-randomized') === 'true' ||
      cur.getAttribute('data-no-randomize') === 'true'
    ) {
      return true;
    }
    // Never touch Google Maps canvas, attribution, or overlays
    if (cur.classList && (cur.classList.contains('gm-style') || cur.classList.contains('gm-style-cc'))) {
      return true;
    }
    cur = cur.parentElement;
  }
  return false;
}

function applyRandomizationToSubtree(root: HTMLElement, seed: number) {
  if (!seed) return;

  // 1. Transform text nodes safely from their pristine original text
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Node | null = walker.nextNode();
  while (node) {
    const textNode = node as Text;
    const parent = textNode.parentElement;
    if (parent && !shouldSkipElement(parent)) {
      const currentVal = textNode.nodeValue || '';
      const prevSiblingText = textNode.previousSibling?.textContent || '';
      if (/\d/.test(currentVal) && !/plaka\s*[:\-]?\s*$/i.test(prevSiblingText)) {
        const appliedSeed = LAST_APPLIED_SEED_TEXT.get(textNode);
        const lastWritten = LAST_WRITTEN_TEXT.get(textNode);
        const reactUpdatedNode = lastWritten !== undefined && currentVal !== lastWritten;

        if (appliedSeed !== seed || reactUpdatedNode) {
          let original = ORIGINAL_TEXT_CACHE.get(textNode);
          if (original === undefined || reactUpdatedNode) {
            original = currentVal;
            ORIGINAL_TEXT_CACHE.set(textNode, original);
          }
          const stableKey = `txt_${getStableNodeId(textNode)}_${original.slice(0, 24)}`;
          const transformed = transformTextNumbers(original, seed, stableKey);
          LAST_APPLIED_SEED_TEXT.set(textNode, seed);
          LAST_WRITTEN_TEXT.set(textNode, transformed);
          if (transformed !== currentVal) {
            textNode.nodeValue = transformed;
          }
        }
      }
    }
    node = walker.nextNode();
  }

  // 2. Vary inline percentage bar widths/heights on non-native chart bars & progress tracks
  const styledBars = root.querySelectorAll<HTMLElement>('[style*="width:"], [style*="height:"]');
  styledBars.forEach((el) => {
    if (shouldSkipElement(el)) return;
    if (LAST_APPLIED_SEED_EL.get(el) === seed) return;

    const w = el.style.width;
    const h = el.style.height;
    const isPctWidth = /^\d+(?:\.\d+)?%$/.test(w) && w !== '100%' && w !== '0%';
    const isPctHeight = /^\d+(?:\.\d+)?%$/.test(h) && h !== '100%' && h !== '0%';
    if (!isPctWidth && !isPctHeight) return;

    let orig = ORIGINAL_STYLE_CACHE.get(el);
    if (!orig) {
      orig = {
        width: isPctWidth ? w : undefined,
        height: isPctHeight ? h : undefined,
      };
      ORIGINAL_STYLE_CACHE.set(el, orig);
    }

    const stableKey = `bar_${getStableNodeId(el)}`;
    if (orig.width) {
      const baseNum = parseFloat(orig.width);
      if (!Number.isNaN(baseNum) && baseNum > 0 && baseNum < 100) {
        const nextPct = Math.min(98, Math.max(10, jitterInt(Math.round(baseNum), seed, `${stableKey}_w`, 0.72, 1.32, 10)));
        el.style.width = `${nextPct}%`;
      }
    }
    if (orig.height) {
      const baseNum = parseFloat(orig.height);
      if (!Number.isNaN(baseNum) && baseNum > 0 && baseNum < 100) {
        const nextPct = Math.min(98, Math.max(14, jitterInt(Math.round(baseNum), seed, `${stableKey}_h`, 0.72, 1.32, 14)));
        el.style.height = `${nextPct}%`;
      }
    }

    LAST_APPLIED_SEED_EL.set(el, seed);
  });
}

/**
 * Wraps the main application content and ensures EVERY non-native-randomized subview
 * also updates its numeric KPIs, tables, percentages, and CSS bar charts automatically
 * whenever the user clicks "Rastgele Veri" — including views opened later during navigation.
 */
export const GlobalNumericRandomizerBoundary: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  const { randomSeed, randomVersion } = useDataRandomizer();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root || !randomSeed) return;

    let isApplying = false;
    let rafId: number | null = null;

    const runTransform = () => {
      if (!containerRef.current || isApplying) return;
      isApplying = true;
      try {
        applyRandomizationToSubtree(containerRef.current, randomSeed);
      } finally {
        isApplying = false;
      }
    };

    // Immediate pass on seed change
    runTransform();

    // Observe dynamic tab switches, modal openings, and newly mounted subviews
    const observer = new MutationObserver(() => {
      if (isApplying) return;
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = null;
        runTransform();
      });
    });

    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [randomSeed, randomVersion]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
};
