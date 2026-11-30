import {
  BEFORE_AFTER_PAIRS,
  DOME_GALLERY_PLATES,
  JOURNAL_ARTICLES,
  MATERIAL_SWATCHES,
  PROCESS_METRICS,
  PROCESS_STAGES,
  PROJECTS,
  SERVICES,
  STUDIO_METRICS,
  STUDIO_MOMENTS_TRAIL,
  STUDIO_PRINCIPLES,
  TESTIMONIALS,
  type JournalEntry,
  type ProjectCategory,
  type ProjectEntry
} from '../content/studioData';

/**
 * CMS-ready content abstraction layer.
 * Swap these getters with async Sanity/Contentful fetches without touching UI components.
 */
export function getProjects(category: ProjectCategory = 'All'): ProjectEntry[] {
  if (category === 'All') return PROJECTS;
  return PROJECTS.filter(project => project.category === category);
}

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return PROJECTS.find(project => project.slug === slug);
}

export function getRelatedProjects(slug: string, limit = 3): ProjectEntry[] {
  return PROJECTS.filter(project => project.slug !== slug).slice(0, limit);
}

export function getFeaturedMomentProject(): ProjectEntry {
  return PROJECTS.find(project => project.isFeaturedMoment) ?? PROJECTS[0];
}

export function getServices() {
  return SERVICES;
}

export function getBeforeAfterPairs() {
  return BEFORE_AFTER_PAIRS;
}

export function getProcessStages() {
  return PROCESS_STAGES;
}

export function getStudioPrinciples() {
  return STUDIO_PRINCIPLES;
}

export function getStudioMetrics() {
  return STUDIO_METRICS;
}

export function getProcessMetrics() {
  return PROCESS_METRICS;
}

export function getTestimonials() {
  return TESTIMONIALS;
}

export function getJournalArticles(): JournalEntry[] {
  return JOURNAL_ARTICLES;
}

export function getJournalBySlug(slug: string): JournalEntry | undefined {
  return JOURNAL_ARTICLES.find(article => article.slug === slug);
}

export function getMaterialSwatches() {
  return MATERIAL_SWATCHES;
}

export function getDomeGalleryPlates() {
  return DOME_GALLERY_PLATES;
}

export function getStudioMomentsTrail() {
  return STUDIO_MOMENTS_TRAIL;
}
