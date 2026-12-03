// Studio identity. Fields marked TODO_LEGAL block the release check (tools/check-release.mjs).
export const TODO_LEGAL = 'À COMPLÉTER';

export const site = {
  name: 'Tikawa Studio',
  /** Shows the design-system switcher and the /design-system/ page while a proposal is being chosen. */
  showProposals: true,
  url: 'https://tikawa-studio.fr',
  contactEmail: TODO_LEGAL, // e-mail de contact public du studio
  publisher: {
    name: TODO_LEGAL, // nom ou raison sociale
    status: TODO_LEGAL, // ex. entreprise individuelle, SIRET 000 000 000 00000
    address: TODO_LEGAL, // adresse postale ou ville (voir obligations LCEN)
    director: TODO_LEGAL, // directeur ou directrice de la publication
  },
  host: {
    name: 'GitHub, Inc.',
    address: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis',
    url: 'https://pages.github.com/',
  },
};

export const hasEmail = site.contactEmail.includes('@');
