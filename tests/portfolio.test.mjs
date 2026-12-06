import test from 'node:test';
import assert from 'node:assert/strict';
import { createSessionToken, verifyPassword, verifySessionToken } from '../lib/auth.js';
import { DEFAULT_PORTFOLIO, getPublicPortfolio, sanitizePortfolio, sanitizeUrl } from '../lib/portfolio.js';
import { isRateLimited } from '../lib/rateLimit.js';

test('auth: verifyPassword and session tokens fail closed and validate correctly', () => {
  process.env.ADMIN_PASSWORD = 'test-secret-password';
  assert.equal(verifyPassword('test-secret-password'), true);
  assert.equal(verifyPassword('wrong'), false);
  assert.equal(verifyPassword(''), false);

  const token = createSessionToken();
  assert.ok(token);
  assert.equal(verifySessionToken(token), true);
  assert.equal(verifySessionToken(token + 'tamper'), false);
  assert.equal(verifySessionToken('0.deadbeef'), false);
});

test('sanitizeUrl: blocks javascript: and normalizes bare domains', () => {
  assert.equal(sanitizeUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeUrl('data:text/html,hi'), '');
  assert.equal(sanitizeUrl('github.com/user'), 'https://github.com/user');
  assert.equal(sanitizeUrl('/uploads/pic.png'), '/uploads/pic.png');
  assert.equal(sanitizeUrl('https://example.com'), 'https://example.com');
});

test('sanitizePortfolio: generates non-empty unique slugs and array defaults', () => {
  const res = sanitizePortfolio({
    profile: { name: 'Test', githubUrl: 'github.com/test', photoUrl: 'javascript:alert(1)' },
    skillCategories: [{ category: 'Web' }],
    projects: [
      { title: '🚀' },
      { title: 'My App' },
      { title: 'My App' },
    ],
    timeline: [{ role: 'Dev' }],
  });

  assert.equal(res.profile.githubUrl, 'https://github.com/test');
  assert.equal(res.profile.photoUrl, '');
  assert.deepEqual(res.skillCategories[0].items, []);
  assert.deepEqual(res.projects.map((p) => p.slug), ['project-1', 'my-app', 'my-app-3']);
  assert.deepEqual(res.projects[0].techStack, []);
  assert.deepEqual(res.timeline[0].highlights, []);
});

test('getPublicPortfolio: strips hidden sections, categories, skills, projects, stats, and timeline', () => {
  const input = structuredClone(DEFAULT_PORTFOLIO);
  input.hiddenSections = { skills: true };
  input.profile.stats[0].hidden = true;
  input.profile.resumeUrl = '/api/uploads/resume-123.pdf';
  input.projects[0].hidden = true;
  input.timeline[0].hidden = true;

  const pub = getPublicPortfolio(input);
  assert.equal(pub.hiddenSections.skills, true);
  assert.equal(pub.profile.resumeUrl, '/api/uploads/resume-123.pdf');
  assert.equal(pub.profile.stats.length, DEFAULT_PORTFOLIO.profile.stats.length - 1);
  assert.equal(pub.projects.some((p) => p.slug === DEFAULT_PORTFOLIO.projects[0].slug), false);
  assert.equal(pub.timeline.some((t) => t.id === DEFAULT_PORTFOLIO.timeline[0].id), false);
});

test('rateLimit: blocks requests above maxHits within window', () => {
  const key = `test:${Date.now()}`;
  assert.equal(isRateLimited(key, 2, 10_000), false);
  assert.equal(isRateLimited(key, 2, 10_000), false);
  assert.equal(isRateLimited(key, 2, 10_000), true);
});
