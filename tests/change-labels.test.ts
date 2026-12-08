import { render } from 'svelte/server';
import { describe, expect, it, vi } from 'vitest';
import Strip from '#lib/components/Strip.svelte';
import { data } from '#lib/server/data.ts';
import { GET } from '../src/routes/llms.txt/+server.ts';
import type { Entry } from '#lib/data/types.ts';

vi.mock('#lib/server/data.ts', () => ({
  data: vi.fn(),
  stats: () => ({
    changes: 3,
    services: 2,
    first: 2020,
    last: 2026,
    sources: 3,
    updated: '2026-01-01'
  })
}));

const change = (index: number) =>
  ({
    key: `change-${index}`,
    path: `/tubely/change-${index}`,
    date: '2024-01-01',
    severity: 1,
    status: 'in-force',
    category: 'ads',
    title: `Change ${index}`
  }) as Entry;

describe('change counts', () => {
  it.each([
    [0, '0 changes'],
    [1, '1 change'],
    [2, '2 changes']
  ])('labels a strip with %s entries', (count, label) => {
    const { body } = render(Strip, {
      props: {
        changes: Array.from({ length: count }, (_, index) => change(index)),
        from: 2020,
        to: 2026,
        today: '2026-01-01',
        name: 'Tubely'
      }
    });
    expect(body).toContain(`aria-label="Tubely, ${label} on a year line"`);
  });

  it('uses singular and plural service counts in llms.txt', async () => {
    vi.mocked(data).mockReturnValue({
      services: [
        { name: 'One', service: 'one', changes: [change(0)] },
        { name: 'Two', service: 'two', changes: [change(1), change(2)] }
      ]
    } as ReturnType<typeof data>);

    const text = await GET().text();
    expect(text).toContain('/one): 1 change, newest first');
    expect(text).toContain('/two): 2 changes, newest first');
  });
});
