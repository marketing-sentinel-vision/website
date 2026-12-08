import { getCollection, type CollectionEntry } from 'astro:content';
import type { CategoryKey } from '@/data/solutions';

export type Solution = CollectionEntry<'solutions'>;

export const solutionUrl = (slug: string) => `/project/${slug}/`;

export async function getSolutions(category?: CategoryKey | 'software'): Promise<Solution[]> {
  const all = await getCollection('solutions', (e) => !category || e.data.category === category);
  return all.sort((a, b) => a.data.order - b.data.order);
}
