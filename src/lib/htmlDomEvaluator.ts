import type { DomCheckSpec, TestCase, TestCaseResult } from '../types/codelab';

/**
 * Builds a strict, script-disabled HTML document for HTML/CSS previews.
 * Note: <iframe sandbox=""> further blocks scripts, forms, popups, and same-origin access.
 */
export function buildSafeHtmlPreviewDocument(code: string, language: 'html' | 'css'): string {
  const cspMeta =
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data: https:; font-src \'none\'; script-src \'none\'; connect-src \'none\'; frame-src \'none\';">';
  const baseReset =
    '<style>*,*::before,*::after{box-sizing:border-box;}body{font-family:system-ui,-apple-system,sans-serif;padding:16px;color:#172033;margin:0;line-height:1.5;}</style>';

  if (language === 'css') {
    const safeCss = code.replace(/<\/style/gi, '<\\/style');
    return `<!doctype html><html><head><meta charset="utf-8">${cspMeta}${baseReset}<style>${safeCss}</style></head><body><main><div class="card"><h3>Preview Surface</h3><p>Styled using your CSS rules.</p><button type="button">Action</button></div></main></body></html>`;
  }

  // Strip inline <script> tags and inline on* event handlers for HTML/CSS-only preview safety
  const withoutScripts = code
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '');

  return `<!doctype html><html><head><meta charset="utf-8">${cspMeta}${baseReset}</head><body>${withoutScripts}</body></html>`;
}

interface ParsedStyleRule {
  selector: string;
  declarations: Record<string, string>;
}

function parseStyleBlocks(html: string): ParsedStyleRule[] {
  const rules: ParsedStyleRule[] = [];
  const styleBlocks = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]);
  const combined = styleBlocks.length > 0 ? styleBlocks.join('\n') : html;
  const cleaned = combined.replace(/\/\*[\s\S]*?\*\//g, '');

  const ruleMatches = cleaned.matchAll(/([^{}@]+)\{([^{}]+)\}/g);
  for (const m of ruleMatches) {
    const selector = m[1].trim();
    const body = m[2].trim();
    const declarations: Record<string, string> = {};
    for (const part of body.split(';')) {
      const colonIdx = part.indexOf(':');
      if (colonIdx === -1) continue;
      const prop = part.slice(0, colonIdx).trim().toLowerCase();
      const val = part.slice(colonIdx + 1).trim().toLowerCase();
      if (prop) declarations[prop] = val;
    }
    rules.push({ selector, declarations });
  }
  return rules;
}

function checkSelectorInMarkup(
  rawHtml: string,
  selector: string,
  check: DomCheckSpec
): { ok: boolean; detail: string } {
  const normalizedSelector = selector.trim().toLowerCase();

  // Check CSS property assertions inside parsed CSS rules or @media blocks
  if (check.cssProperty) {
    const targetProp = check.cssProperty.toLowerCase();
    const targetVal = (check.cssValueIncludes ?? '').toLowerCase();

    if (normalizedSelector.startsWith('@media')) {
      const mediaMatch = rawHtml.toLowerCase().includes('@media') && rawHtml.toLowerCase().includes(targetProp);
      const valOk = !targetVal || rawHtml.toLowerCase().includes(targetVal);
      return {
        ok: mediaMatch && valOk,
        detail: mediaMatch && valOk ? `@media rule includes ${targetProp}` : `Missing responsive @media ${targetProp}`,
      };
    }

    const rules = parseStyleBlocks(rawHtml);
    const matchingRules = rules.filter((r) => {
      if (normalizedSelector === '*' || normalizedSelector === 'any') return true;
      return r.selector
        .toLowerCase()
        .split(',')
        .some((s) => s.trim() === normalizedSelector || s.trim().includes(normalizedSelector));
    });

    const matchedRule = matchingRules.find((r) => {
      const propVal = r.declarations[targetProp];
      if (!propVal) return false;
      return !targetVal || propVal.includes(targetVal);
    });

    if (matchedRule) {
      return {
        ok: true,
        detail: `${selector} { ${targetProp}: ${matchedRule.declarations[targetProp]} }`,
      };
    }
    return {
      ok: false,
      detail: `Expected ${selector} to define ${targetProp}${targetVal ? `: ${targetVal}` : ''}`,
    };
  }

  // Use native DOMParser when running in browser
  if (typeof DOMParser !== 'undefined') {
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawHtml, 'text/html');
    const elements = Array.from(doc.querySelectorAll(selector));
    const minCount = check.minCount ?? 1;

    if (elements.length < minCount) {
      return {
        ok: false,
        detail: `Found ${elements.length} <${selector}> element(s), expected at least ${minCount}`,
      };
    }

    if (check.attribute) {
      const withAttr = elements.filter((el) => el.hasAttribute(check.attribute!));
      if (withAttr.length === 0) {
        return {
          ok: false,
          detail: `Element matching "${selector}" is missing attribute "${check.attribute}"`,
        };
      }
      if (check.expectedAttrIncludes) {
        const attrMatch = withAttr.some((el) =>
          (el.getAttribute(check.attribute!) ?? '')
            .toLowerCase()
            .includes(check.expectedAttrIncludes!.toLowerCase())
        );
        if (!attrMatch) {
          return {
            ok: false,
            detail: `Attribute "${check.attribute}" does not include "${check.expectedAttrIncludes}"`,
          };
        }
      }
    }

    if (check.textIncludes) {
      const textMatch = elements.some((el) =>
        (el.textContent ?? '').toLowerCase().includes(check.textIncludes!.toLowerCase())
      );
      if (!textMatch) {
        return {
          ok: false,
          detail: `Text inside "${selector}" does not include "${check.textIncludes}"`,
        };
      }
    }

    return { ok: true, detail: `Matched ${elements.length} element(s) for ${selector}` };
  }

  // Fallback structural matcher for Node test environments without DOMParser
  const segments = normalizedSelector.split(/\s+/).filter(Boolean);
  const targetSegment = segments[segments.length - 1] ?? normalizedSelector;
  const ancestorSegments = segments.slice(0, -1);

  for (const anc of ancestorSegments) {
    const ancName = anc.replace(/^[.#]/, '').split(/[:[\]>+~]/)[0];
    if (!ancName) continue;
    const ancRegex = anc.startsWith('.')
      ? new RegExp(`class\\s*=\\s*["'][^"']*\\b${ancName}\\b[^"']*["']`, 'i')
      : anc.startsWith('#')
        ? new RegExp(`id\\s*=\\s*["']${ancName}["']`, 'i')
        : new RegExp(`<${ancName}(\\s|>)`, 'i');
    if (!ancRegex.test(rawHtml)) {
      return {
        ok: false,
        detail: `Missing ancestor "${anc}" for selector "${selector}"`,
      };
    }
  }

  const tagName = targetSegment.replace(/^[.#]/, '').split(/[:[\]>+~]/)[0];
  const isClass = targetSegment.startsWith('.');
  const isId = targetSegment.startsWith('#');
  let count = 0;

  if (isClass) {
    const regex = new RegExp(`class\\s*=\\s*["'][^"']*\\b${tagName}\\b[^"']*["']`, 'gi');
    count = [...rawHtml.matchAll(regex)].length;
  } else if (isId) {
    const regex = new RegExp(`id\\s*=\\s*["']${tagName}["']`, 'gi');
    count = [...rawHtml.matchAll(regex)].length;
  } else {
    const tagRegex = new RegExp(`<${tagName}(\\s|>)`, 'gi');
    count = [...rawHtml.matchAll(tagRegex)].length;
  }

  const minCount = check.minCount ?? 1;
  if (count < minCount) {
    return {
      ok: false,
      detail: `Found ${count} match(es) for "${selector}", expected at least ${minCount}`,
    };
  }

  if (check.attribute) {
    const attrRegex = new RegExp(`${check.attribute}\\s*=\\s*["']([^"']*)["']`, 'gi');
    const matches = [...rawHtml.matchAll(attrRegex)];
    if (matches.length === 0) {
      return { ok: false, detail: `Missing attribute "${check.attribute}"` };
    }
    if (
      check.expectedAttrIncludes &&
      !matches.some((m) => m[1].toLowerCase().includes(check.expectedAttrIncludes!.toLowerCase()))
    ) {
      return {
        ok: false,
        detail: `Attribute "${check.attribute}" missing "${check.expectedAttrIncludes}"`,
      };
    }
  }

  return { ok: true, detail: `Matched ${count} element(s) for ${selector}` };
}

export function evaluateHtmlCssTests(
  code: string,
  language: 'html' | 'css',
  testCases: TestCase[]
): TestCaseResult[] {
  const source = language === 'css' ? `<style>${code}</style><div class="card"></div>` : code;

  return testCases.map((tc) => {
    if (tc.validationType === 'dom_query' && tc.domCheck) {
      const outcome = checkSelectorInMarkup(source, tc.domCheck.selector, tc.domCheck);
      return {
        id: tc.id,
        label: tc.label,
        passed: outcome.ok,
        expected: tc.expectedOutput,
        actual: outcome.detail,
      };
    }

    const passed = code.toLowerCase().includes(tc.expectedValue.toLowerCase());
    return {
      id: tc.id,
      label: tc.label,
      passed,
      expected: tc.expectedOutput,
      actual: passed ? 'Criteria satisfied' : `Expected '${tc.expectedValue}'`,
    };
  });
}
