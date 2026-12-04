import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';
import {
  buildMailtoHref,
  filterProjectsByCategory,
  validateContactForm,
} from './portfolioHelpers';

test('filterProjectsByCategory returns all or category-matched projects', () => {
  const all = filterProjectsByCategory(PORTFOLIO_CONFIG.projects, 'All');
  assert.equal(all.length, PORTFOLIO_CONFIG.projects.length);

  const interactive = filterProjectsByCategory(PORTFOLIO_CONFIG.projects, 'Interactive');
  assert.ok(interactive.length >= 1);
  assert.ok(interactive.every((p) => p.category === 'Interactive'));

  const visual = filterProjectsByCategory(PORTFOLIO_CONFIG.projects, 'Visual Systems');
  assert.equal(visual.length, 1);
  assert.equal(visual[0].id, 'chrome-motion-lab');
});

test('validateContactForm rejects empty or malformed submissions with clear errors', () => {
  const emptyResult = validateContactForm({
    name: '',
    email: '',
    projectType: 'Web Application',
    message: '',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.message);

  const badEmail = validateContactForm({
    name: 'Elena Vance',
    email: 'not-an-email',
    projectType: 'Creative Website',
    message: 'Looking to collaborate on a futuristic product showcase.',
  });
  assert.equal(badEmail.isValid, false);
  assert.ok(badEmail.errors.email);
  assert.equal(badEmail.errors.name, undefined);
});

test('validateContactForm passes valid input and buildMailtoHref encodes parameters', () => {
  const validValues = {
    name: 'Elena Vance',
    email: 'elena@example.com',
    projectType: 'Interactive Portfolio',
    message: 'We would love to collaborate on an upcoming digital launch.',
  };
  const result = validateContactForm(validValues);
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});

  const href = buildMailtoHref('hello@somir.dev', validValues);
  assert.ok(href.startsWith('mailto:hello@somir.dev?subject='));
  assert.ok(href.includes('Elena%20Vance'));
  assert.ok(href.includes('Interactive%20Portfolio'));
});
