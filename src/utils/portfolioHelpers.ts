import type { ProjectItem } from '../data/portfolioData';

export type ProjectCategoryFilter = 'All' | ProjectItem['category'];

export interface ContactFormValues {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function filterProjectsByCategory(
  projects: readonly ProjectItem[],
  category: ProjectCategoryFilter,
): ProjectItem[] {
  if (category === 'All') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter an email address so SOMIR can reply.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 12) {
    errors.message = 'Please share a brief note about your idea (at least 12 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(recipientEmail: string, values: ContactFormValues): string {
  const subject = encodeURIComponent(
    `Portfolio Inquiry${values.projectType ? ` — ${values.projectType}` : ''} from ${values.name.trim()}`,
  );
  const body = encodeURIComponent(
    `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\nFocus: ${values.projectType || 'General Inquiry'}\n\n${values.message.trim()}`,
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}
