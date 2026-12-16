export const APP_CONFIG = {
  appName: 'PruefungsideenCreator',
  shortMark: 'PIC',
  tagline: 'Zeitgemäße Prüfungsideen lokal im Browser planen',
  liveUrl: 'https://pic.haak3.de',
  repositoryUrl: 'https://github.com/ChristianHaake/PruefungsideenCreator',
  /**
   * Set to true only after confirming during release review that the repository
   * is publicly visible on GitHub (haak3 standard: Repository link rule).
   * Visibility confirmed on 2026-12-16: the GitHub repository is public.
   */
  showPublicRepositoryLink: true,
  contactEmail: 'apps@haak3.de',
  haak3Url: 'https://haak3.de/',
  coffeeUrl: 'https://www.buymeacoffee.com/Haake',
  feedbackForms: {
    bugReport:
      'https://haak3.atlassian.net/jira/software/form/69a50efc-0474-445e-8f01-66eb6b747cc1',
    featureRequest:
      'https://haak3.atlassian.net/jira/software/form/50d4fc51-bff4-4e21-b46e-8fd987b90d24',
  },
  socialProfiles: [
    {
      platform: 'LinkedIn',
      handle: 'Christian Haake',
      url: 'https://www.linkedin.com/in/christianhaake/',
    },
    {
      platform: 'Instagram',
      handle: '@_haake',
      url: 'https://www.instagram.com/_haake/',
    },
    {
      platform: 'Threads',
      handle: '@_haake',
      url: 'https://www.threads.com/@_haake',
    },
  ],
} as const;
