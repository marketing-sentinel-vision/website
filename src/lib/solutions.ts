import { getCollection, type CollectionEntry } from 'astro:content';
import type { CategoryKey } from '@/data/solutions';

export type Solution = CollectionEntry<'solutions'>;

/** Humanoid configurations are nested under their landing page; everything else is /project/<slug>/. */
export const solutionUrl = (entry: Pick<Solution, 'id' | 'data'>) =>
  entry.data.category === 'humanoids' ? `/solutions/humanoids/${entry.id}/` : `/project/${entry.id}/`;

export async function getSolutions(category?: CategoryKey | 'software'): Promise<Solution[]> {
  const all = await getCollection('solutions', (e) => !category || e.data.category === category);
  return all.sort((a, b) => a.data.order - b.data.order);
}
