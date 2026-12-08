import { getCollection, type CollectionEntry } from 'astro:content';

export type Industry = CollectionEntry<'industries'>;

export async function getIndustries(): Promise<Industry[]> {
  const all = await getCollection('industries');
  return all.sort((a, b) => a.data.order - b.data.order);
}
