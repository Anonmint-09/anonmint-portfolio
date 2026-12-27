/**
 * Centralized configuration for ANONMINT personal links & integrations.
 * Public profile URLs are safe to expose in a frontend portfolio.
 */
export const siteConfig = {
  brand: 'ANONMINT',
  creator: 'Karim Shaikh',
  tagline: 'Building. Breaking. Securing. Innovating.',
  locationLabel: 'India · IST (UTC+5:30)',
  availabilityLabel: 'Open to Learning, Labs & Collaborations',

  // Used by GitHubShowcase to fetch your live public profile and repositories.
  githubUsername: 'Anonmint-09',

  links: {
    email: 'anonmint7@gmail.com',
    github: 'https://github.com/Anonmint-09',
    linkedin: 'https://www.linkedin.com/in/karim-shaikh-63ab203a0/',
    instagram: 'https://www.instagram.com/syp_karim/',
  },

  // Add your Formspree endpoint here when you create the form.
  // Keep this empty until a real endpoint is configured; the current form
  // will display its frontend-only demo message and will NOT deliver email.
  contactFormEndpoint: '',
} as const

export function isConfiguredLink(value: string): boolean {
  return value.trim().length > 0
}
