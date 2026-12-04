import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';
import {
  buildMailtoHref,
  findProjectById,
  validateContactForm,
} from './portfolioHelpers';

test('portfolio ships strictly the two verified live projects (FlexaFit and Morning Miles)', () => {
  assert.equal(PORTFOLIO_CONFIG.projects.length, 2);

  const flexafit = findProjectById(PORTFOLIO_CONFIG.projects, 'flexafit');
  assert.ok(flexafit);
  assert.equal(flexafit.liveUrl, 'https://flexafit.in');

  const morningMiles = findProjectById(PORTFOLIO_CONFIG.projects, 'morning-miles');
  assert.ok(morningMiles);
  assert.equal(morningMiles.liveUrl, 'https://morning-miles.vercel.app/');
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
