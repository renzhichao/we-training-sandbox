const assert = require('assert');

/**
 * Analyzes the first line of a text to identify the target text
 * for potential modification.
 *
 * @param {string} text - The full text to analyze.
 * @returns {{ firstLine: string, targetText: string | null }} The first line
 *   and the identified target text (the first non-empty token of the line,
 *   or null when the text is empty).
 */
function analyzeFirstLine(text) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }

  const firstLine = text.split(/\r?\n/, 1)[0] || '';
  const trimmed = firstLine.trim();

  if (trimmed.length === 0) {
    return { firstLine, targetText: null };
  }

  // The target text is the first whitespace-delimited token of the first line.
  const targetText = trimmed.split(/\s+/, 1)[0];
  return { firstLine, targetText };
}

describe('analyzeFirstLine', () => {
  it('identifies the first token of the first line as the target text', () => {
    const result = analyzeFirstLine('# WE Training Sandbox\n\nbody');
    assert.strictEqual(result.firstLine, '# WE Training Sandbox');
    assert.strictEqual(result.targetText, '#');
  });

  it('returns null for an empty string', () => {
    const result = analyzeFirstLine('');
    assert.strictEqual(result.firstLine, '');
    assert.strictEqual(result.targetText, null);
  });

  it('returns null for a blank first line', () => {
    const result = analyzeFirstLine('\nsecond line');
    assert.strictEqual(result.firstLine, '');
    assert.strictEqual(result.targetText, null);
  });

  it('handles a single-line input', () => {
    const result = analyzeFirstLine('hello world');
    assert.strictEqual(result.firstLine, 'hello world');
    assert.strictEqual(result.targetText, 'hello');
  });

  it('rejects non-string input', () => {
    assert.throws(() => analyzeFirstLine(42), TypeError);
  });
});
