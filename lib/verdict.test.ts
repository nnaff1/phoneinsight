import { describe, it, expect } from 'vitest';
import { computeCompareVerdict } from './verdict';
import { resolveComparePair } from './compare';

describe('computeCompareVerdict', () => {
  it('weights every metric into a 0–100 score', () => {
    const [a, b] = resolveComparePair();
    const verdict = computeCompareVerdict(a, b);

    expect(verdict.totalWeight).toBe(100);
    expect(verdict.scoreA + verdict.scoreB).toBe(100);
    expect(verdict.groups.reduce((sum, group) => sum + group.weight, 0)).toBe(100);
    expect(verdict.winsA + verdict.winsB + verdict.ties).toBe(verdict.results.length);
    expect(verdict.leader).toBe(
      verdict.scoreA === verdict.scoreB ? 'tie' : verdict.scoreA > verdict.scoreB ? 'a' : 'b'
    );
  });

  it('keeps each category score inside its own weight', () => {
    const [a, b] = resolveComparePair();
    const verdict = computeCompareVerdict(a, b);

    for (const group of verdict.groups) {
      expect(group.scoreA + group.scoreB).toBeCloseTo(group.weight, 5);
      expect(group.scoreA).toBeGreaterThanOrEqual(0);
      expect(group.scoreB).toBeGreaterThanOrEqual(0);
      expect(group.winner).toBe(
        group.scoreA === group.scoreB ? 'tie' : group.scoreA > group.scoreB ? 'a' : 'b'
      );
      expect(group.highlights.length).toBeGreaterThan(0);
    }
  });

  it('mirrors the weighted result when the pair is swapped', () => {
    const [a, b] = resolveComparePair();
    const forward = computeCompareVerdict(a, b);
    const reverse = computeCompareVerdict(b, a);

    expect(reverse.scoreA).toBe(forward.scoreB);
    expect(reverse.scoreB).toBe(forward.scoreA);
    expect(reverse.winsA).toBe(forward.winsB);
    expect(reverse.winsB).toBe(forward.winsA);
    expect(reverse.leader).toBe(
      forward.leader === 'a' ? 'b' : forward.leader === 'b' ? 'a' : 'tie'
    );
  });

  it('splits every category evenly for identical devices', () => {
    const [phone] = resolveComparePair();
    const verdict = computeCompareVerdict(phone, { ...phone });

    expect(verdict.scoreA).toBe(50);
    expect(verdict.scoreB).toBe(50);
    expect(verdict.leader).toBe('tie');
    expect(verdict.ties).toBe(verdict.results.length);
    expect(verdict.groups.every((group) => group.winner === 'tie')).toBe(true);
  });

  it('exposes individual winners and group wins by key', () => {
    const [a, b] = resolveComparePair();
    const verdict = computeCompareVerdict(a, b);

    expect(['a', 'b', 'tie']).toContain(verdict.winnerFor('battery'));
    expect(verdict.winnerFor('unknown')).toBe('tie');
    expect(verdict.categoriesWonBy('a')).toEqual(
      verdict.groups.filter((group) => group.winner === 'a').map((group) => group.group)
    );
  });
});
