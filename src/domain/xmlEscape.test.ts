import { describe, expect, it } from 'vitest';
import { escapeXml } from './xmlEscape';

describe('escapeXml', () => {
  it('escapes XML entities', () => {
    expect(escapeXml('a & b < c > " d \' e')).toBe(
      'a &amp; b &lt; c &gt; &quot; d &apos; e',
    );
  });

  it('strips characters that XML 1.0 forbids', () => {
    expect(escapeXml('a\u0000b\u0008c\u000Bd\u000Ce\u001Ff')).toBe('abcdef');
    expect(escapeXml('x\uFFFey\uFFFFz')).toBe('xyz');
  });

  it('keeps allowed whitespace control characters like tab and newline', () => {
    expect(escapeXml('a\tb\nc')).toBe('a\tb\nc');
  });
});
