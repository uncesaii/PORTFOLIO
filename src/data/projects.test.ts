import { describe, expect, it } from 'vitest';
import { getProject, getProjectSlugs, projects } from './projects';

describe('projects data', () => {
  it('includes the expected number of projects', () => {
    expect(projects.length).toBeGreaterThanOrEqual(5);
  });

  it('uses unique slugs', () => {
    const slugs = getProjectSlugs();
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('resolves every project by slug', () => {
    getProjectSlugs().forEach((slug) => {
      expect(getProject(slug)).toBeDefined();
    });
  });

  it('returns undefined for unknown slugs', () => {
    expect(getProject('does-not-exist')).toBeUndefined();
  });

  it('provides the required fields for each project', () => {
    projects.forEach((project) => {
      expect(project.title.length).toBeGreaterThan(0);
      expect(project.coverSubtitle.length).toBeGreaterThan(0);
      expect(project.image.startsWith('/images/')).toBe(true);
      expect(project.details.length).toBeGreaterThan(0);
      expect(project.paragraphs.length).toBe(2);
      expect(project.links.length).toBeGreaterThan(0);
    });
  });
});
