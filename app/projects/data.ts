// Shared by the navigation, project index, and sitemap.
export const projects = [
  { slug: 'dental', title: 'Dental Anatomy XR' },
  { slug: 'borrowed-remembrances', title: 'Borrowed Remembrances' },
  { slug: 'bouldering-xr', title: 'VHard - Bouldering XR' },
  { slug: 'foveated-geometry', title: 'Foveated Geometry' },
  { slug: 'library-of-living-traces', title: 'Library of Living Traces' },
  { slug: 'proximity-to-possibility', title: 'Proximity to Possibility' },
  { slug: 'porous-afterlifes', title: 'Porous Afterlifes' },
] as const

export const readingPaths = [
  { slug: 'critical-matter', title: 'Critical Matter' },
  { slug: 'future-sketches', title: 'Future Sketches' },
  { slug: 'tangible-media', title: 'Tangible Media' },
] as const

// Provisional selections from the concept preview; edit slugs to change lit faces.
export const featuredProjects: Record<string, readonly string[]> = {
  'critical-matter': ['borrowed-remembrances', 'library-of-living-traces', 'proximity-to-possibility'],
  'future-sketches': ['dental', 'bouldering-xr', 'foveated-geometry'],
  'tangible-media': ['dental', 'borrowed-remembrances', 'library-of-living-traces'],
}
